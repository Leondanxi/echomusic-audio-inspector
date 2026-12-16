/**
 * 核验核心：解码 → 流式 FFT → 分频段/筛查 → 渲染。
 *
 * 只接受**显式文件路径**。本插件不猜测音源、不取流，
 * 在线流的核验仍由「下载管理」负责（取流发生在那里）。
 *
 * 宿主约束：
 * - `process.launch` 的 stdio 固定 ignore，读不到 ffmpeg 输出 → 用 `-progress` 判断结束；
 * - 单次读取上限 4MiB → PCM 按块流式读取；
 * - 读接口按主进程 cwd 解析相对路径 → 读一律用绝对路径（见 pluginfs.js）。
 */

import { bandLevel, createSpectrogramAccumulator, summarize } from "./dsp.js";
import { canDecodeBuiltin, decodeBuiltin } from "./decode.js";
import { decodeToPcm, privateTarget, spectrogramOf } from "./pcm.js";
import { fileSize, readBytes, toBytes } from "./pluginfs.js";
import { describeDeclared, parseAudioHeader } from "./audioheader.js";
import { screenSpectrum } from "./screening.js";
import { renderSpectrum } from "./render.js";
import { formatBytes } from "./util.js";

const FFT_SIZE = 4096;
const COLUMNS = 640;
/** 单曲安全上限（秒）：只为挡住异常文件 */
const MAX_SECONDS = 900;
const DECODE_TIMEOUT_MS = 300000;
/** 缓存条数：每条含 640×2048 的 dB 表（约 5MB） */
const CACHE_LIMIT = 4;
const HEADER_BYTES = 8192;

/** 分析频段：覆盖人耳可辨范围与 Hi-Res 边界 */
const BANDS = [
  { f: 1000, w: 640, label: "1k" },
  { f: 2000, w: 1200, label: "2k" },
  { f: 4000, w: 2400, label: "4k" },
  { f: 8000, w: 4000, label: "8k" },
  { f: 12000, w: 3000, label: "12k" },
  { f: 14000, w: 3000, label: "14k" },
  { f: 16000, w: 3000, label: "16k" },
  { f: 18000, w: 3000, label: "18k" },
  { f: 20000, w: 3000, label: "20k" },
];

export class Analyzer {
  constructor({ ctx, ffmpeg, canvasFactory, maxSeconds, timeoutMs, columns } = {}) {
    this.ctx = ctx;
    this.ffmpeg = ffmpeg;
    this.canvasFactory = canvasFactory || null;
    this.columns = Number(columns) > 0 ? Number(columns) : COLUMNS;
    this.maxSeconds = Number(maxSeconds) > 0 ? Number(maxSeconds) : MAX_SECONDS;
    this.decodeTimeoutMs = Number(timeoutMs) > 0 ? Number(timeoutMs) : DECODE_TIMEOUT_MS;
    this.running = false;
    this.cache = new Map();
  }

  cacheGet(key) {
    const hit = this.cache.get(key);
    if (!hit) return null;
    this.cache.delete(key); // 触达刷新 LRU 顺序
    this.cache.set(key, hit);
    return hit;
  }

  cachePut(key, value) {
    this.cache.set(key, value);
    while (this.cache.size > CACHE_LIMIT) {
      this.cache.delete(this.cache.keys().next().value);
    }
  }

  /** 需要 ffmpeg 时才报错；flac/wav/mp3 走内置解码，不依赖它 */
  requireFfmpeg() {
    if (this.ffmpeg.relPath) return this.ffmpeg.relPath;
    const error = new Error(
      "这个格式需要 ffmpeg 解码。flac / wav / mp3 已内置解码，无需安装。",
    );
    error.code = "FFMPEG_MISSING";
    throw error;
  }

  /** 内置解码：不经过 ffmpeg，也不落 PCM 中间文件 */
  async streamBuiltin(file, onProgress, signal = null) {
    const size = await fileSize(this.ctx, file.path);
    return decodeBuiltin({
      signal,
      ext: file.ext,
      size,
      expectedSeconds: Number(file.duration || 0),
      onProgress,
      readChunk: async (offset, length) => {
        const res = await readBytes(this.ctx, file.path, { offset, length, maxBytes: length });
        if (!res.ok) throw new Error(`读取文件失败：${res.reason}`);
        return toBytes(res.data);
      },
      createAccumulator: (totalSamples, sampleRate) =>
        createSpectrogramAccumulator({
          columns: this.columns,
          fftSize: FFT_SIZE,
          sampleRate,
          totalSamples,
        }),
    });
  }

  async decode(path, onProgress, expectedSeconds = 0, slot = 0, signal = null) {
    this.requireFfmpeg();
    const { privateAbs } = await privateTarget(this.ctx, {
      absolutePathOf: (dir, rel) => this.absoluteOf(dir, rel),
    });
    if (!privateAbs) throw new Error("无法解析私有目录路径");
    return decodeToPcm({
      ctx: this.ctx,
      ffmpegPath: this.ffmpeg.relPath,
      privateAbs,
      inputPath: path,
      expectedSeconds,
      maxSeconds: this.maxSeconds,
      timeoutMs: this.decodeTimeoutMs,
      slot,
      onProgress,
      signal,
    });
  }

  absoluteOf(dir, rel) {
    const base = String(dir?.displayPath || "").replace(/[\\/]+$/, "");
    if (!base) return "";
    return rel ? `${base}\\${String(rel).replace(/\//g, "\\")}` : base;
  }

  async stream(pcm, onProgress, signal = null) {
    return spectrogramOf({
      ctx: this.ctx,
      pcm,
      columns: this.columns,
      fftSize: FFT_SIZE,
      onProgress,
      signal,
    });
  }

  /** 读文件头拿声明规格 */
  async header(path) {
    const res = await readBytes(this.ctx, path, { maxBytes: HEADER_BYTES });
    if (!res.ok) return null;
    const bytes = toBytes(res.data);
    return bytes ? parseAudioHeader(bytes) : null;
  }

  /** 解码 + 计算；命中缓存时连解码都跳过（键 = 路径 + 源文件字节数） */
  /** 兜底：调用方可能只给 path，扩展名从路径推 */
  extOf(file) {
    const direct = String(file?.ext || "").toLowerCase();
    if (direct) return direct;
    const m = String(file?.path || "").match(/\.[^.\\/]+$/);
    return m ? m[0].toLowerCase() : "";
  }

  async measure(file, onProgress, options = {}) {
    const signal = options.signal || null;
    if (signal?.aborted) {
      const error = new Error("分析已取消");
      error.code = "ABORTED";
      throw error;
    }
    const ext = this.extOf(file);
    const size = await fileSize(this.ctx, file.path);
    if (!size) throw new Error(`文件不可读：${file.label || file.path}`);
    const key = `${file.path}|${size}`;
    const hit = this.cacheGet(key);
    if (hit) return { ...hit, cacheHit: true };

    const spec = canDecodeBuiltin(ext)
      ? await this.streamBuiltin({ ...file, ext }, onProgress, signal)
      : await this.stream(await this.decode(file.path, onProgress, 0, 0, signal), onProgress, signal);
    if (signal?.aborted) {
      const error = new Error("分析已取消");
      error.code = "ABORTED";
      throw error;
    }
    const declared = await this.header(file.path);
    const entry = {
      spec,
      size,
      summary: summarize(spec),
      bands: BANDS.map((b) => ({ ...b, db: bandLevel(spec, b.f, b.w) })),
      declared,
      declaredText: describeDeclared(declared),
      screening: screenSpectrum(spec, declared),
    };
    this.cachePut(key, entry);
    return { ...entry, cacheHit: false };
  }

  /** 单文件核验：返回数据 + 图 */
  async analyze(file, onProgress, options = {}) {
    if (this.running) throw new Error("上一个分析还没结束");
    this.running = true;
    try {
      const data = await this.measure(file, onProgress, options);
      const label = file.label || "本地文件";
      const imageUrl = renderSpectrum(
        [
          {
            spec: data.spec,
            label,
            sub: `${formatBytes(data.size)}${data.declaredText ? ` · ${data.declaredText}` : ""} · 带宽 ${(
              data.summary.bandwidth / 1000
            ).toFixed(1)}kHz`,
          },
        ],
        {
          title: "频谱",
          subtitle: `0–${Math.round(Math.min(48000, data.spec.sampleRate / 2) / 1000)}kHz · ${Math.round(
            data.spec.seconds,
          )}s · 相对峰值 dB`,
          canvasFactory: this.canvasFactory,
        },
      );
      return {
        file,
        imageUrl,
        bands: data.bands,
        summary: data.summary,
        declared: data.declared,
        declaredText: data.declaredText,
        screening: data.screening,
        spectro: data.spec,
        seconds: data.spec.seconds,
        cacheHit: data.cacheHit,
      };
    } finally {
      this.running = false;
    }
  }

  /**
   * 多文件对比：同一频率轴、同一 dB 基准，默认按整段 RMS 对齐响度。
   * 解码并行（各自独立 PCM 槽位），FFT 串行（CPU 密集）。
   */
  async compare(files, onProgress, options = {}) {
    if (this.running) throw new Error("上一个分析还没结束");
    const list = (files || []).filter((f) => f && f.path);
    if (list.length < 2) throw new Error("至少选择两个文件才能对比");
    this.running = true;
    try {
      const missing = [];
      const items = [];
      for (const file of list.slice(0, 6)) {
        const size = await fileSize(this.ctx, file.path);
        if (!size) throw new Error(`文件不可读：${file.label || file.path}`);
        const hit = this.cacheGet(`${file.path}|${size}`);
        if (hit) items.push({ file, size, data: hit });
        else {
          missing.push({ file, size });
          items.push({ file, size, data: null });
        }
      }

      if (missing.length) {
        onProgress?.(`解码 ${missing.length} 个文件…`);
        // 内置解码的走内存流，其余才落 PCM 文件；两条路都并行起跑
        for (const m of missing) m.ext = this.extOf(m.file);
        const builtin = missing.filter((m) => canDecodeBuiltin(m.ext));
        const viaFfmpeg = missing.filter((m) => !canDecodeBuiltin(m.ext));
        if (viaFfmpeg.length) this.requireFfmpeg();
        const signal = options.signal || null;
        const pcms = await Promise.all(
          viaFfmpeg.map((m, i) => this.decode(m.file.path, null, 0, i, signal)),
        );
        const builtinSpecs = await Promise.all(
          builtin.map((m) => this.streamBuiltin(m.file, null, signal)),
        );
        for (let i = 0; i < missing.length; i += 1) {
          onProgress?.(`分析 ${i + 1}/${missing.length}：${missing[i].file.label || ""}`);
          if (options.signal?.aborted) {
            const error = new Error("分析已取消");
            error.code = "ABORTED";
            throw error;
          }
          const spec = canDecodeBuiltin(missing[i].ext)
            ? builtinSpecs[builtin.indexOf(missing[i])]
            : await this.stream(pcms[viaFfmpeg.indexOf(missing[i])], null, options.signal || null);
          const declared = await this.header(missing[i].file.path);
          this.cachePut(`${missing[i].file.path}|${missing[i].size}`, {
            spec,
            size: missing[i].size,
            summary: summarize(spec),
            bands: BANDS.map((b) => ({ ...b, db: bandLevel(spec, b.f, b.w) })),
            declared,
            declaredText: describeDeclared(declared),
            screening: screenSpectrum(spec, declared),
          });
          const slot = items.find((it) => it.file === missing[i].file);
          if (slot) slot.data = this.cacheGet(`${missing[i].file.path}|${missing[i].size}`);
        }
      }

      const ready = items.map((it) => it.data);
      if (ready.some((d) => !d)) throw new Error("有文件未能完成分析");
      const sharedPeak = Math.max(...ready.map((d) => d.spec.peak));
      const maxRms = Math.max(...ready.map((d) => d.spec.rmsDb));
      const align = options.alignLoudness !== false;

      const panels = ready.map((data, i) => {
        // 浅拷贝：applyReference 会改 refDb，不能污染缓存
        const spec = { ...data.spec };
        const shift = align ? Math.max(0, maxRms - spec.rmsDb) : 0;
        spec.refDb = sharedPeak - shift;
        const summaryAligned = summarize(spec);
        const file = list[i];
        return {
          spec,
          label: file.label || `文件 ${i + 1}`,
          sub: `${formatBytes(data.size)}${data.declaredText ? ` · ${data.declaredText}` : ""} · 带宽 ${(
            summaryAligned.bandwidth / 1000
          ).toFixed(1)}kHz`,
          summary: summaryAligned,
          data,
          file,
          shift,
        };
      });

      const imageUrl = renderSpectrum(panels, {
        title: "多文件对比",
        freqMax: Math.min(48000, Math.max(...panels.map((p) => p.spec.sampleRate / 2))),
        subtitle: align
          ? "同一频率轴、同一 dB 基准；已按响度对齐（RMS 差已补偿）"
          : "同一频率轴、同一 dB 基准；未做响度对齐",
        panelHeight: 190,
        canvasFactory: this.canvasFactory,
        refDb: sharedPeak,
      });

      return {
        imageUrl,
        sharedPeak,
        alignLoudness: align,
        versions: panels.map((p) => ({
          label: p.label,
          path: p.file?.path || "",
          bytes: p.data.size,
          declaredText: p.data.declaredText,
          screening: p.data.screening,
          rmsDb: p.data.spec.rmsDb,
          loudnessShift: p.shift,
          bandwidth: p.summary.bandwidth,
          tilt: p.summary.tilt,
          bands: p.summary.bands,
        })),
      };
    } finally {
      this.running = false;
    }
  }
}

export { BANDS };
