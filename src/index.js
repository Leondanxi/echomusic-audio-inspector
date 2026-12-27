/**
 * 音质核验（独立插件）入口。
 *
 * 只做本地文件核验：读目录、解码、算 FFT、画图。
 * 不取流、不下载、不写文件，全部只读。
 */

import { Analyzer } from "./analyzer.js";
import { Library } from "./library.js";
import { LocalPlayer } from "./player.js";
import { FfmpegLocator } from "./ffmpeg.js";
import { isMatchFresh, matchOnline } from "./match.js";
import { VERDICT_LABEL } from "./screening.js";
import { safeName, saveCsv, saveDataUrl } from "./exporter.js";
import { formatBytes } from "./util.js";
import { getVue, setVue } from "./ui/runtime.js";
import { createInspectorPage } from "./ui/InspectorPage.jsx";
import { createLibraryPage } from "./ui/LibraryPage.jsx";
import { createFfmpegDialog, FFMPEG_DOWNLOAD_URL } from "./ui/FfmpegDialog.jsx";
import { createSpectrumDialog } from "./ui/SpectrumDialog.jsx";

let runtime = null;

/** 失败时至少给出可读提示，而不是白屏 */
function withErrorBoundary(component, name) {
  const vue = getVue();
  return vue.defineComponent({
    name: `Guarded${name}`,
    setup() {
      return () =>
        vue.h(component, {
          onErrorCaptured: (error) => {
            console.warn(`[echo-inspector] ${name} 渲染失败`, error?.message || error);
            return false;
          },
        });
    },
  });
}

/** 进度回调：把百分比与说明塞进同一行 */
function progressTo(state) {
  return (message) => {
    if (typeof message === "string") state.progress = message;
  };
}

export async function activate(ctx) {
  setVue(ctx.vue);
  const vue = getVue();

  const ui = vue.reactive({
    library: {
      tab: "library",
      folder: "",
      tracks: [],
      view: [],
      keyword: "",
      sort: "default",
      playingKey: "",
      busy: false,
      progress: "",
      error: "",
      /** 正在匹配在线信息的曲目 key → true */
      matching: {},
    },
    inspector: {
      directory: null,
      files: [],
      truncated: false,
      selected: [],
      busy: false,
      progress: "",
      error: "",
    },
    ffmpegPrompt: {
      open: false,
      ext: "",
    },
    spectrum: {
      open: false,
      // 最小化：窗口藏起来，分析继续；分析结束自动重新弹出；已完成时最小化则保留结果
      minimized: false,
      // 正在/最近分析的对象名（最小化条上显示）
      targetLabel: "",
      // 上次分析的本地对象：没有播放曲目时「重新分析」沿用它
      lastTarget: null,
      mode: "single",
      loading: false,
      progress: "",
      error: "",
      result: null,
      compare: { ready: false, imageUrl: "", versions: [], alignLoudness: true },
    },
  });

  const ffmpeg = new FfmpegLocator(ctx);
  const canvasFactory = (w, h) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    return canvas;
  };
  const analyzer = new Analyzer({ ctx, ffmpeg, canvasFactory });
  const library = new Library(ctx);
  const player = new LocalPlayer(ctx, library);
  const sourceRegistered = player.registerSource();

  // ---------- 在线匹配（歌手 / 专辑 / 封面 / 歌词）----------
  const matchInFlight = new Map();
  const matchTrackOnline = async (track, { manual = false, force = false, timeoutMs = 0 } = {}) => {
    const item = (track?.key && library.get(track.key)) || track;
    if (!item?.key) return null;
    // 旧版本可能只存了歌手/专辑没有歌词：缺歌词时自动重新匹配
    const cached = item.matched;
    if (!force && isMatchFresh(cached) && cached.lyric) return cached;
    if (matchInFlight.has(item.key)) {
      try {
        return await matchInFlight.get(item.key);
      } catch (error) {
        if (manual) throw error;
        return null;
      }
    }
    const task = (async () => {
      const match = await matchOnline(
        ctx,
        { title: item.title, artist: item.artist, album: item.album, duration: item.duration },
        { withLyric: true, timeoutMs: manual ? timeoutMs : timeoutMs || 3000 },
      );
      if (!match) return null;
      const saved = { ...match, matchedAt: Date.now() };
      library.setMatched(item.key, saved);
      if (track && typeof track === "object" && track !== item) track.matched = saved;
      await library.save();
      return saved;
    })();
    matchInFlight.set(item.key, task);
    try {
      return await task;
    } catch (error) {
      if (manual) throw error;
      console.warn("[echo-inspector] 在线匹配失败", error?.message || error);
      return null;
    } finally {
      matchInFlight.delete(item.key);
    }
  };

  const registerLyricResolver = () => {
    if (typeof ctx.lyrics?.registerResolver !== "function") return;
    try {
      ctx.lyrics.registerResolver({
        id: "echo-inspector-local-match",
        order: 60,
        match({ track }) {
          const key = String(track?.hash || track?.id || "");
          if (!key) return false;
          return Boolean(library.get(key) || track?.localTrack || track?.source === "local-media");
        },
        async resolve({ track }) {
          const key = String(track?.hash || track?.id || "");
          let item = key ? library.get(key) : null;
          if (!item && track?.filePath) item = library.tracks.find((t) => t.path === track.filePath) || null;
          if (!item) return null;
          let m = item.matched;
          if (!m?.lyric) {
            try {
              m = await matchTrackOnline(item, { timeoutMs: 4000 });
            } catch {
              m = null;
            }
          }
          return m?.lyric ? { source: "酷狗", lyric: m.lyric } : null;
        },
      });
    } catch (error) {
      console.warn("[echo-inspector] 注册歌词解析器失败", error?.message || error);
    }
  };
  registerLyricResolver();

  // 分析运行管理：每次分析一个 run（带 AbortController）。
  // 关闭/重新分析都要能立刻打断；run 序号用来丢弃过期结果。
  let runSeq = 0;
  let activeRun = null;

  const abortError = () => {
    const error = new Error("分析已取消");
    error.code = "ABORTED";
    return error;
  };
  const isCurrentRun = (run) => Boolean(run) && run.id === runSeq && !run.ctrl.signal.aborted;

  /**
   * 统一的核验启动：状态切换、取消信号、过期结果丢弃、最小化后自动回来。
   */
  const launchSpectrum = async ({ mode, label, task, apply, extFallback = "" }) => {
    const previous = activeRun;
    activeRun = null;
    try {
      previous?.ctrl?.abort();
    } catch {
      /* 忽略 */
    }
    const ctrl = new AbortController();
    const run = { id: ++runSeq, ctrl };
    activeRun = run;

    ui.spectrum.open = true;
    ui.spectrum.minimized = false;
    ui.spectrum.mode = mode;
    ui.spectrum.loading = true;
    ui.spectrum.error = "";
    ui.spectrum.progress = "准备中…";
    ui.spectrum.targetLabel = label || "";
    if (mode === "compare") {
      ui.spectrum.compare = { ready: false, imageUrl: "", versions: [], alignLoudness: true };
    } else {
      ui.spectrum.result = null;
    }

    try {
      await ffmpeg.detect(); // 内置解码不依赖它，只在需要时才由 analyzer 报错
      if (ctrl.signal.aborted) throw abortError();
      const value = await task(ctrl.signal);
      if (!isCurrentRun(run)) return;
      apply(value);
    } catch (error) {
      if (!isCurrentRun(run) || error?.code === "ABORTED") return;
      if (error?.code === "FFMPEG_MISSING") {
        ui.ffmpegPrompt.ext = error.ext || extFallback || "";
        ui.ffmpegPrompt.open = true;
        ui.spectrum.open = false;
      } else {
        ui.spectrum.error = error?.message || String(error);
      }
    } finally {
      if (activeRun === run) activeRun = null;
      if (isCurrentRun(run)) {
        ui.spectrum.loading = false;
        ui.spectrum.progress = "";
        // 最小化只是把窗口藏起来：分析结束自动重新弹出结果
        if (ui.spectrum.minimized) {
          ui.spectrum.minimized = false;
          ui.spectrum.open = true;
        }
      }
    }
  };

  const absoluteOf = (dir, rel) => {
    const base = String(dir?.displayPath || "").replace(/[\\/]+$/, "");
    if (!base) return "";
    return rel ? `${base}\\${String(rel).replace(/\//g, "\\")}` : base;
  };

  const listAudio = async (dir) => {
    const res = await ctx.fs.listFiles({
      directory: dir,
      options: { recursive: true, maxDepth: 3, limit: 2000, kinds: ["audio"] },
    });
    const entries = res?.files ?? res?.entries ?? [];
    return {
      truncated: Boolean(res?.limitReached),
      files: entries.map((e) => ({
        name: e.name,
        relPath: e.relativePath,
        path: absoluteOf(dir, e.relativePath),
        size: Number(e.size || 0),
      })),
    };
  };

  const refreshView = () => {
    ui.library.view = library.query({ keyword: ui.library.keyword, sort: ui.library.sort });
  };

  const actions = {
    // ---------- 曲库 ----------
    async pickFolder() {
      try {
        const res = await ctx.dialog.selectDirectory({ purpose: "选择本地音乐目录" });
        if (!res || res.canceled) return;
        const folder = (res.paths && res.paths[0]) || res.path || "";
        if (!folder) return;
        await actions.scanFolder(folder);
      } catch (error) {
        ui.library.error = error?.message || String(error);
      }
    },

    async scanFolder(folder) {
      ui.library.busy = true;
      ui.library.error = "";
      ui.library.progress = "扫描中…";
      try {
        const result = await library.scanFolder(folder, (msg) => {
          ui.library.progress = msg;
        });
        ui.library.folder = folder;
        ui.library.tracks = library.tracks;
        refreshView();
        ctx.toast?.success?.(`扫描完成：${result.total} 首`);
      } catch (error) {
        ui.library.error = error?.message || String(error);
      } finally {
        ui.library.busy = false;
        ui.library.progress = "";
      }
    },

    rescan() {
      if (ui.library.folder) return actions.scanFolder(ui.library.folder);
      return actions.pickFolder();
    },

    setKeyword(value) {
      ui.library.keyword = String(value || "");
      refreshView();
    },

    setSort(value) {
      ui.library.sort = String(value || "default");
      refreshView();
    },

    async redetectFfmpeg() {
      const path = await ffmpeg.detect(true);
      if (path) {
        ui.ffmpegPrompt.open = false;
        ctx.toast?.success?.("已找到 ffmpeg");
      } else {
        ctx.toast?.warning?.(ffmpeg.detectReason || "仍未找到 ffmpeg.exe");
      }
    },

    async copyFfmpegUrl() {
      try {
        await navigator.clipboard.writeText(FFMPEG_DOWNLOAD_URL);
        ctx.toast?.success?.("下载地址已复制");
      } catch {
        ctx.toast?.warning?.(FFMPEG_DOWNLOAD_URL);
      }
    },

    openPluginDir() {
      const dir = String(ctx.descriptor?.directory || "");
      const shell = ctx.shell || ctx.electron?.shell;
      if (shell?.openPath && dir) {
        Promise.resolve(shell.openPath(dir)).catch(() => {});
        return;
      }
      actions.copyPluginDir();
      ctx.toast?.info?.("已复制插件目录路径，请手动粘贴到资源管理器");
    },

    async copyPluginDir() {
      const dir = String(ctx.descriptor?.directory || "");
      try {
        await navigator.clipboard.writeText(dir);
        ctx.toast?.success?.("插件目录路径已复制");
      } catch {
        ctx.toast?.warning?.(dir || "拿不到插件目录");
      }
    },

    async playAt(index) {
      const list = ui.library.view;
      if (!list.length) return;
      try {
        const start = Math.min(Math.max(0, index), list.length - 1);
        // 播放前先在线匹配当前这首（带超时，失败静默降级为本地标签）
        try {
          await matchTrackOnline(list[start], { timeoutMs: 3500 });
        } catch {
          /* 忽略，继续播放本地文件 */
        }
        ui.library.tracks = library.tracks;
        refreshView();
        const song = await player.play(ui.library.view, start);
        ui.library.playingKey = song.id;
        // 诊断：宿主可能拒播，把真实状态告诉用户，而不是假装成功
        const snap = player.snapshot();
        if (snap.state === "error") ctx.toast?.warning?.("宿主播放失败，请查看控制台日志");
        else ctx.toast?.info?.(`播放：${song.title}`);
      } catch (error) {
        ui.library.error = error?.message || String(error);
        ctx.toast?.warning?.(error?.message || "播放失败");
      }
    },

    /** 手动在线匹配一首：强制刷新歌手 / 专辑 / 封面 / 歌词并落盘到插件索引 */
    async matchTrack(track) {
      const item = track?.key ? library.get(track.key) : track;
      if (!item?.key) return null;
      const key = item.key;
      ui.library.matching = { ...ui.library.matching, [key]: true };
      try {
        const m = await matchTrackOnline(item, { manual: true, force: true });
        ui.library.tracks = library.tracks;
        refreshView();
        if (!m) {
          ctx.toast?.warning?.(`没有找到《${item.title || item.name || "这首歌"}》的在线匹配，已保留本地信息`);
          return null;
        }
        const extra = [m.artist, m.album].filter(Boolean).join(" · ");
        ctx.toast?.success?.(`已匹配：${m.title || item.title}${extra ? `（${extra}）` : ""}`);
        return m;
      } catch (error) {
        ctx.toast?.warning?.(`在线匹配失败：${error?.message || "未知原因"}`);
        return null;
      } finally {
        const next = { ...ui.library.matching };
        delete next[key];
        ui.library.matching = next;
      }
    },

    async inspectTrack(track) {
      if (!track?.path) return;
      const label = track.title || track.name || "本地文件";
      ui.spectrum.lastTarget = { path: track.path, label, ext: track.ext || "" };
      await launchSpectrum({
        mode: "single",
        label,
        extFallback: track.ext || "",
        task: (signal) => analyzer.analyze({ path: track.path, label }, progressTo(ui.spectrum), { signal }),
        apply: (result) => {
          ui.spectrum.result = result;
        },
      });
    },

    // ---------- 核验（独立目录） ----------
    async pickFolderLegacy() {
      ui.inspector.busy = true;
      ui.inspector.error = "";
      try {
        const res = await ctx.fs.requestDirectory({
          access: "read",
          purpose: "选择要核验的音乐目录",
          persist: true,
        });
        if (!res?.ok) throw new Error(res?.error?.message || "打开目录选择器失败");
        if (res.canceled) return;
        const dir = res.directory;
        ui.inspector.directory = dir;
        ui.inspector.selected = [];
        await actions.refreshFiles();
      } catch (error) {
        ui.inspector.error = error?.message || String(error);
      } finally {
        ui.inspector.busy = false;
      }
    },

    async refreshFiles() {
      const dir = ui.inspector.directory;
      if (!dir) return;
      ui.inspector.busy = true;
      ui.inspector.error = "";
      try {
        const { files, truncated } = await listAudio(dir);
        ui.inspector.files = files;
        ui.inspector.truncated = truncated;
        ui.inspector.selected = ui.inspector.selected.filter((s) => files.some((f) => f.path === s.path));
      } catch (error) {
        ui.inspector.error = error?.message || String(error);
      } finally {
        ui.inspector.busy = false;
      }
    },

    clearSelection() {
      ui.inspector.selected = [];
    },

    /** 核验选中的第一个文件（多选时提示口径） */
    async analyzeSelected() {
      const files = ui.inspector.selected;
      if (!files.length) return;
      const target = files[0];
      const label = target.name || "本地文件";
      ui.spectrum.lastTarget = { path: target.path, label, ext: target.ext || "" };
      await launchSpectrum({
        mode: "single",
        label,
        extFallback: target.ext || "",
        task: (signal) => analyzer.analyze({ path: target.path, label }, progressTo(ui.spectrum), { signal }),
        apply: (result) => {
          ui.spectrum.result = result;
        },
      });
    },

    async compareSelected() {
      const files = ui.inspector.selected;
      if (files.length < 2) return;
      await launchSpectrum({
        mode: "compare",
        label: `${files.length} 个文件对比`,
        extFallback: files.find((f) => f.ext && ![".flac", ".wav", ".mp3"].includes(String(f.ext).toLowerCase()))?.ext || "",
        task: (signal) =>
          analyzer.compare(
            files.map((f) => ({ path: f.path, label: f.name })),
            progressTo(ui.spectrum),
            { signal },
          ),
        apply: (result) => {
          ui.spectrum.compare = {
            ready: true,
            imageUrl: result.imageUrl,
            versions: result.versions,
            alignLoudness: result.alignLoudness,
          };
        },
      });
    },

    /** 关闭：分析中则打断并退出；已完成则只收起窗口 */
    closeSpectrum() {
      if (ui.spectrum.loading) return actions.cancelSpectrum();
      ui.spectrum.minimized = false;
      ui.spectrum.open = false;
      return undefined;
    },

    /** 强制打断：立即丢弃在途结果并关闭（不等待分析线程跑完） */
    cancelSpectrum() {
      runSeq += 1;
      const run = activeRun;
      activeRun = null;
      try {
        run?.ctrl?.abort();
      } catch {
        /* 忽略 */
      }
      const s = ui.spectrum;
      s.loading = false;
      s.progress = "";
      s.error = "";
      s.minimized = false;
      s.open = false;
      s.result = null;
      s.compare = { ready: false, imageUrl: "", versions: [], alignLoudness: true };
    },

    /** 最小化：隐藏窗口，分析继续；已完成时保留结果 */
    minimizeSpectrum() {
      const s = ui.spectrum;
      if (!s.loading && !s.result && !s.compare?.ready) return;
      s.minimized = true;
      s.open = false;
    },

    expandSpectrum() {
      ui.spectrum.minimized = false;
      ui.spectrum.open = true;
    },

    /** 重新分析：以当前播放曲目为对象（上一首播完后下一首直接可核验） */
    reanalyzeSpectrum() {
      const playing = library.tracks.find((t) => t.key === ui.library.playingKey);
      if (playing) return actions.inspectTrack(playing);
      const last = ui.spectrum.lastTarget;
      if (last?.path) {
        ctx.toast?.info?.("当前没有正在播放的歌曲，重新分析上一次的对象");
        return actions.inspectTrack({ path: last.path, label: last.label, ext: last.ext });
      }
      ctx.toast?.info?.("当前没有正在播放的歌曲");
      return undefined;
    },

    exportImage(result) {
      try {
        const name = result?.file?.label || "频谱";
        saveDataUrl(`${safeName(name)}-频谱.png`, result?.imageUrl);
        ctx.toast?.success?.("图片已保存");
      } catch (error) {
        ctx.toast?.warning?.(error?.message || "导出失败");
      }
    },

    exportCompare(compare) {
      const versions = compare?.versions || [];
      if (!versions.length) return;
      saveCsv(
        "多文件对比.csv",
        ["文件", "体积(MB)", "声明规格", "筛查结论", "有效带宽(kHz)", "高频落差(dB)", "响度补偿(dB)", "路径"],
        versions.map((v) => [
          v.label,
          (v.bytes / 1048576).toFixed(1),
          v.declaredText || "未知",
          VERDICT_LABEL[v.screening?.verdict] || "—",
          (v.bandwidth / 1000).toFixed(1),
          v.tilt === null || v.tilt === undefined ? "" : v.tilt.toFixed(1),
          (v.loudnessShift || 0).toFixed(1),
          v.path,
        ]),
      );
    },
  };

  const deps = { ctx, ui, actions, analyzer, ffmpeg };

  ctx.ui.addPage({
    id: "audio-inspector",
    title: "本地音乐",
    icon: "tabler:wave-sine",
    order: 61,
    component: withErrorBoundary(createLibraryPage(deps), "本地音乐页"),
    sidebar: { section: "plugins", sectionTitle: "插件", order: 61 },
  });

  ctx.ui.teleport(createSpectrumDialog(deps), { id: "echo-inspector-dialog" });
  ctx.ui.teleport(createFfmpegDialog(deps), { id: "echo-ffmpeg-dialog" });

  await ffmpeg.detect();
  await library.load();
  ui.library.tracks = library.tracks;
  if (library.folders.length) ui.library.folder = library.folders[library.folders.length - 1];
  refreshView();

  // 播放状态跟随宿主：切歌/停止时更新高亮
  const syncPlaying = () => {
    const snap = player.snapshot();
    ui.library.playingKey = snap.trackId ? String(snap.trackId) : "";
  };
  if (typeof ctx.events?.onTrackChange === "function") {
    ctx.events.onTrackChange(syncPlaying);
  }
  if (typeof ctx.events?.onPlaybackStateChange === "function") {
    ctx.events.onPlaybackStateChange(syncPlaying);
  }
  syncPlaying();

  runtime = { ctx, ui, analyzer, ffmpeg, actions, library, player, refreshView, matchTrackOnline };
  return runtime;
}

export async function deactivate() {
  runtime = null;
}

export function getRuntime() {
  return runtime;
}
