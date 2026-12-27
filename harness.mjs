/**
 * 模拟宿主的集成验证。
 *
 * 不是纯单测：假文件系统按宿主的真实路径语义实现（读用绝对路径、写用相对路径、
 * stat 只收授权引用），假 ffmpeg 按参数产出合成 PCM 与 -progress 文件，
 * 再用 jsdom 真渲染页面与对话框。
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { JSDOM } from "jsdom";
import { createCanvas } from "@napi-rs/canvas";

// ---------- 断言 ----------
let pass = 0;
const failures = [];
function check(title, ok, actual = "") {
  if (ok) {
    pass += 1;
    console.log(`PASS  ${title}${actual ? `  — ${actual}` : ""}`);
  } else {
    failures.push(title);
    console.log(`FAIL  ${title}${actual ? `  — ${actual}` : ""}`);
  }
}

// ---------- DOM ----------
const dom = new JSDOM("<!doctype html><html><body><div id='app'></div></body></html>", {
  url: "http://localhost/",
  pretendToBeVisual: true,
});
global.window = dom.window;
global.document = dom.window.document;
// Node 22 的 global.navigator 是只读访问器，用 defineProperty 覆盖
Object.defineProperty(global, "navigator", { value: dom.window.navigator, configurable: true });
global.HTMLElement = dom.window.HTMLElement;
global.Element = dom.window.Element;
global.Node = dom.window.Node;
global.SVGElement = dom.window.SVGElement;

// jsdom 没有 canvas 实现：把 <canvas> 替换成 @napi-rs/canvas 的对象
const nativeCreate = document.createElement.bind(document);
document.createElement = (tag, ...rest) => {
  if (String(tag).toLowerCase() === "canvas") {
    const canvas = createCanvas(300, 150);
    canvas.style = {};
    return canvas;
  }
  return nativeCreate(tag, ...rest);
};
global.Blob = dom.window.Blob;
global.URL = dom.window.URL;

// Vue 的 runtime-dom 在模块求值时捕获 document，必须在设置全局之后动态导入
// @eshaz/web-worker 的浏览器构建在模块求值时就 require Worker；Node 没有，给个桩
global.Worker = class WorkerStub {
  constructor() {}
  postMessage() {}
  terminate() {}
  addEventListener() {}
  removeEventListener() {}
};

const vue = await import("vue");

// ---------- 假文件系统 ----------
const PLUGIN = path.join(os.tmpdir(), "echo-inspector-plugin");
const PRIV = path.join(PLUGIN, ".private");
const LIB = path.join(os.tmpdir(), "echo-inspector-lib");
for (const dir of [PLUGIN, PRIV, LIB]) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

/** 插件目录内文件（绝对路径） */
const pluginFiles = new Map();
const libFiles = new Map(); // relativePath → Buffer

function putPlugin(rel, buf) {
  const abs = path.join(PLUGIN, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, buf);
  pluginFiles.set(abs, buf);
}
function putLib(rel, buf) {
  const abs = path.join(LIB, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, buf);
  libFiles.set(rel, buf);
}

// 2 秒静音 flac 占位（只用于列目录，不参与解码）
putLib("专辑A/甲 - 一号曲.m4a", Buffer.alloc(2048, 1));
putLib("专辑A/甲 - 一号曲 (1).m4a", Buffer.alloc(4096, 2));
putLib("专辑B/乙 - 二号曲.m4a", Buffer.alloc(1024, 3));
putLib("专辑C/丙 - 三号曲.wav", makeWav());
putLib("专辑B/封面.jpg", Buffer.alloc(256, 4));

/** 4 秒 44.1kHz 立体声 16bit，1kHz 正弦 —— 内置解码的验证样本 */
function makeWav() {
  const rate = 44100;
  const seconds = 4;
  const channels = 2;
  const frames = rate * seconds;
  const dataSize = frames * channels * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write("RIFF", 0, "ascii");
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8, "ascii");
  buf.write("fmt ", 12, "ascii");
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(channels, 22);
  buf.writeUInt32LE(rate, 24);
  buf.writeUInt32LE(rate * channels * 2, 28);
  buf.writeUInt16LE(channels * 2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36, "ascii");
  buf.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < frames; i += 1) {
    const v = Math.round(0.5 * Math.sin((2 * Math.PI * 1000 * i) / rate) * 32767);
    buf.writeInt16LE(v, 44 + i * 4);
    buf.writeInt16LE(v, 46 + i * 4);
  }
  return buf;
}

const libDir = { id: "lib", name: "音乐", displayPath: LIB, access: "read", available: true };
const privDir = { id: "priv", name: "cache", displayPath: PRIV };

// ffmpeg：真实 PE 头 + 足够长度，让探测通过
const ffmpegBytes = Buffer.alloc(8 * 1024 * 1024);
ffmpegBytes[0] = 0x4d;
ffmpegBytes[1] = 0x5a;
putPlugin("bin/ffmpeg.exe", ffmpegBytes);

const launches = [];
const fsApi = {
  async requestDirectory({ access } = {}) {
    return { ok: true, canceled: false, directory: { ...libDir, access: access || "read" } };
  },
  async listDirectoryGrants() {
    return [libDir];
  },
  async listFiles(target, maybeOptions = {}) {
    if (typeof target === "string") {
      const options = maybeOptions || {};
      const entries = [];
      for (const [rel, buf] of libFiles) {
        const isAudio = /\.(flac|mp3|wav|m4a|ogg|aac|opus|ape|wma)$/i.test(rel);
        if (options.kinds?.length && !options.kinds.includes(isAudio ? "audio" : "other")) continue;
        entries.push({ path: path.join(LIB, rel), size: buf.length, kind: isAudio ? "audio" : "other" });
      }
      return { ok: true, files: entries };
    }
    const directory = target.directory || target;
    const options = target.options || maybeOptions || {};
    const entries = [];
    for (const [rel, buf] of libFiles) {
      const isAudio = /\.(flac|mp3|wav|m4a|ogg|aac|opus)$/i.test(rel);
      const isImage = /\.(png|jpe?g|webp|gif)$/i.test(rel);
      const kind = isAudio ? "audio" : isImage ? "image" : "other";
      if (options.kinds?.length && !options.kinds.includes(kind)) continue;
      entries.push({
        name: path.basename(rel),
        relativePath: rel.replace(/\//g, "\\"),
        file: { kind: "directory-file", directoryId: directory.id, relativePath: rel },
        size: buf.length,
        kind,
      });
    }
    return { files: entries, limitReached: false };
  },
  async readFileBytes(target, opts = {}) {
    const abs = typeof target === "string" ? target : path.join(PLUGIN, target.relativePath ?? "");
    if (!fs.existsSync(abs)) {
      const err = new Error("ENOENT");
      err.code = "FILE_MISSING";
      throw err;
    }
    const size = fs.statSync(abs).size;
    const offset = Number(opts.offset ?? 0);
    // 宿主 readFileBytes 有 maxBytes 上限：这里强制每次最多 256KB，
    // 用来验证解码器按"实际读到的长度"推进偏移，而不是按请求长度
    const HOST_CAP = 256 * 1024;
    const length = Math.min(Number(opts.length ?? 1 << 20), HOST_CAP, Math.max(0, size - offset));
    const buf = Buffer.alloc(length);
    const fd = fs.openSync(abs, "r");
    fs.readSync(fd, buf, 0, length, offset);
    fs.closeSync(fd);
    return { ok: true, size, data: new Uint8Array(buf), bytesRead: length };
  },
  async readTextFile(target) {
    const abs = typeof target === "string" ? target : path.join(PLUGIN, target.relativePath ?? "");
    if (!fs.existsSync(abs)) {
      const err = new Error("ENOENT");
      err.code = "FILE_MISSING";
      throw err;
    }
    return { ok: true, content: fs.readFileSync(abs, "utf8"), size: 0 };
  },
  async writeFile(rel, data) {
    putPlugin(rel, Buffer.from(data));
    return { ok: true };
  },
  async stat(ref) {
    const abs = ref.directoryId === "priv" ? path.join(PRIV, ref.relativePath) : path.join(LIB, ref.relativePath ?? "");
    if (!fs.existsSync(abs)) {
      const err = new Error("ENOENT");
      err.code = "FILE_MISSING";
      throw err;
    }
    return { size: fs.statSync(abs).size };
  },
  async getPrivateDirectory() {
    return privDir;
  },
  async readAudioMetadata(filePath) {
    const name = path.basename(String(filePath));
    const m = name.replace(/\.[^.]+$/, "").match(/^(.+?)\s+-\s+(.+)$/);
    return {
      title: m ? m[2] : name.replace(/\.[^.]+$/, ""),
      artist: m ? m[1] : "",
      album: "测试专辑",
      duration: 4,
      year: 2026,
      track: 1,
      genre: "Test",
    };
  },
  async getFileUrl(filePath) {
    return { ok: true, url: "file:///" + String(filePath).split("\\").join("/") };
  },
  async deleteFile() {
    return { ok: true };
  },
};

/** 合成 PCM：1k/4k/16k 三个正弦，4 秒 */
function synthPcm(seconds = 4) {
  const sr = 96000;
  const n = seconds * sr;
  const buf = Buffer.alloc(n * 2);
  for (let i = 0; i < n; i += 1) {
    let v = 0.5 * Math.sin((2 * Math.PI * 1000 * i) / sr);
    v += 0.18 * Math.sin((2 * Math.PI * 4000 * i) / sr);
    v += 0.05 * Math.sin((2 * Math.PI * 16000 * i) / sr);
    v = Math.max(-1, Math.min(1, v));
    buf.writeInt16LE(Math.round(v * 32767), i * 2);
  }
  return buf;
}

const processApi = {
  async launch({ args = [] }) {
    launches.push({ args });
    const fmtIndex = args.indexOf("-f");
    const isPcm = fmtIndex >= 0 && args[fmtIndex + 1] === "s16le";
    if (!isPcm) return { ok: true, pid: 1 };
    const target = args[args.length - 1];
    const pcm = synthPcm();
    fs.writeFileSync(target, pcm);
    const pIdx = args.indexOf("-progress");
    if (pIdx >= 0) {
      const progAbs = path.join(PLUGIN, args[pIdx + 1]);
      fs.writeFileSync(progAbs, "out_time_us=4000000\nprogress=end\n");
    }
    return { ok: true, pid: 1 };
  },
};

// ---------- 宿主 ctx ----------
const pages = [];
const teleports = [];
const ctx = {
  descriptor: { id: "echo-audio-inspector", version: "1.0.0", directory: PLUGIN },
  vue,
  fs: fsApi,
  process: processApi,
  ui: {
    addPage(def) {
      pages.push(def);
      return { dispose() {} };
    },
    teleport(component, options) {
      teleports.push({ component, options });
      return { dispose() {} };
    },
    settings: { define() {} },
  },
  toast: { info() {}, success() {}, warning() {}, error() {} },
  dialog: {
    async selectDirectory() {
      return { canceled: false, paths: [LIB] };
    },
  },
  storage: {
    map: new Map(),
    async get(key) {
      return this.map.has(key) ? JSON.parse(this.map.get(key)) : null;
    },
    async set(key, value) {
      this.map.set(key, JSON.stringify(value));
      return true;
    },
  },
  player: {
    played: [],
    currentTrackId: vue.ref(""),
    isPlaying: vue.ref(false),
    playbackState: vue.ref(""),
    currentTime: vue.ref(0),
    duration: vue.ref(0),
    async replaceQueueAndPlay(songs, options = {}) {
      const start = Math.max(0, songs.indexOf(options.requestedSong));
      this.played.push({ mode: "queue", count: songs.length, index: start, songs, options });
      this.currentTrackId.value = songs[start]?.id || "";
      this.playbackState.value = "playing";
      this.isPlaying.value = true;
      return true;
    },
    async playTrack(song) {
      this.played.push({ mode: "single", songs: [song] });
      this.currentTrackId.value = song?.id || "";
      this.playbackState.value = "playing";
      this.isPlaying.value = true;
      return true;
    },
    audioSource: {
      registered: [],
      register(options) {
        this.registered.push(options);
        return { dispose() {} };
      },
    },
  },
  events: {
    onTrackChange: () => () => {},
    onPlaybackStateChange: () => () => {},
  },
  lyrics: {
    resolver: null,
    registerResolver(opts) {
      this.resolver = opts;
      return () => {};
    },
  },
  kugou: {
    music: {
      lyricCalls: [],
      async searchLyric(params = {}) {
        this.lyricCalls.push({ ...params });
        if (params.albumAudioId === "66") return { candidates: [] };
        return { candidates: [{ id: 321, accesskey: "ak-local", duration: 120000, song: "一号曲", singer: "甲", score: 60 }] };
      },
      async getLyric() {
        return { decodeContent: "[00:00.00]本地匹配歌词\n[00:04.00]第二行" };
      },
    },
    search: {
      async search(keyword) {
        if (!String(keyword || "").includes("一号曲")) return { status: 1, data: { lists: [] } };
        return {
          status: 1,
          data: {
            lists: [
              {
                FileHash: "B1B2C3D4E5F60718293A4B5C6D7E8F90",
                SongName: "一号曲",
                SingerName: "甲",
                AlbumName: "匹配专辑",
                AlbumID: "55",
                Audioid: "66",
                MixSongID: "77",
                Duration: 120,
                Image: "https://cover.test/one.jpg?size={size}",
                Singers: [{ name: "甲", id: 1 }],
              },
            ],
          },
        };
      },
    },
  },
};

// ---------- 加载插件 ----------
const mod = await import("./dist-plugin/index.js");
await mod.activate(ctx);
const rt = mod.getRuntime();

// ---------- 断言 ----------
const isFileUrl = (v) => String(v || "").startsWith("file://");

{
  check("注册了本地音乐页", pages.length === 1 && pages[0].id === "audio-inspector", pages[0]?.id);
  check("页面标题为本地音乐", pages[0].title === "本地音乐", pages[0].title);
  check("挂到插件分组", pages[0].sidebar?.section === "plugins", String(pages[0].sidebar?.section));
  check("注册了核验与解码器两个弹窗", teleports.length === 2 && teleports.some((t) => t.options?.id === "echo-inspector-dialog") && teleports.some((t) => t.options?.id === "echo-ffmpeg-dialog"), "");
  check("注册了本地音源解析器", ctx.player.audioSource.registered.length === 1, String(ctx.player.audioSource.registered.length));
}

{
  await rt.actions.pickFolder();
  const tracks = rt.ui.library.tracks;
  check("扫描出全部音频文件", tracks.length === 4, `${tracks.length} 首`);
  check("过滤掉非音频文件", !tracks.some((t) => /\.jpg$/i.test(t.path)), "");
  check("读到标题与歌手", tracks.every((t) => t.title && t.artist), `${tracks[0]?.title} / ${tracks[0]?.artist}`);
  check("保留时长与体积", tracks.every((t) => t.duration > 0 && t.size > 0), `${tracks[0]?.duration}s ${tracks[0]?.size}B`);
  check("记录扩展名", tracks.every((t) => [".m4a", ".wav"].includes(t.ext)), tracks.map((t) => t.ext).join(","));
  check("曲库视图已填充", rt.ui.library.view.length === 4, String(rt.ui.library.view.length));
  check("目录已记住", rt.ui.library.folder === LIB, rt.ui.library.folder);
}

{
  rt.actions.setKeyword("一号");
  check("搜索按标题过滤", rt.ui.library.view.length === 2, `${rt.ui.library.view.length} 首`);
  rt.actions.setKeyword("yihao");
  check("拼音全拼能搜到中文曲名", rt.ui.library.view.length >= 2, `${rt.ui.library.view.length} 首`);
  rt.actions.setKeyword("yh");
  check("拼音首字母能搜到", rt.ui.library.view.length >= 1, `${rt.ui.library.view.length} 首`);
  rt.actions.setKeyword("");
  rt.actions.setSort("title");
  check("排序不丢数据", rt.ui.library.view.length === 4, String(rt.ui.library.view.length));
  rt.actions.setSort("default");
}

{
  ctx.player.played.length = 0;
  await rt.actions.playAt(0);
  const last = ctx.player.played[ctx.player.played.length - 1];
  check("整列表交给宿主队列", last?.mode === "queue" && last.count === 4, `mode=${last?.mode} count=${last?.count}`);
  check("队列从选中曲目开始", last?.options?.requestedSong?.id === last?.songs?.[0]?.id, String(last?.options?.requestedSong?.title || ""));
  check("队列名显示本地音乐", last?.options?.title === "本地音乐", String(last?.options?.title));
  check("当前曲目带 audioUrl", isFileUrl(last?.songs?.[0]?.audioUrl), last?.songs?.[0]?.audioUrl);
  check("非当前曲目不预取地址", last?.songs?.[1]?.audioUrl === "", "");
  check("曲目带 hash 与本地标记", Boolean(last?.songs?.[0]?.hash) && last.songs[0].localTrack === true, "");
  check("高亮当前播放", rt.ui.library.playingKey === last?.songs?.[0]?.id, rt.ui.library.playingKey);

  await rt.actions.playAt(1);
  const second = ctx.player.played[ctx.player.played.length - 1];
  check("从指定序号开始播", second.options?.requestedSong?.id === second.songs[1]?.id && isFileUrl(second.songs[1].audioUrl), String(second.options?.requestedSong?.title || ""));
}

{
  const reg = ctx.player.audioSource.registered[0];
  check("解析器认领本地曲目", reg.match({ track: { localTrack: true } }) === true, "");
  check("解析器不认领在线曲目", reg.match({ track: { hash: "ABC123" } }) === false, "");
  const song = ctx.player.played[0].songs[0];
  const resolved = await reg.resolve({ track: song });
  check("解析器返回可播放地址", isFileUrl(resolved?.url), resolved?.url);
}

{
  // 在线匹配：手动匹配 + 落盘索引 + 歌词解析器 + 播放使用匹配结果
  const track = rt.ui.library.tracks.find((t) => (t.title || "").includes("一号曲")) || rt.ui.library.tracks[0];
  check("本地曲库行有「匹配」入口所需动作", typeof rt.actions.matchTrack === "function", "");
  const matched = await rt.actions.matchTrack(track);
  check(
    "手动在线匹配到歌手/专辑/封面/歌词",
    matched?.artist === "甲" && matched?.album === "匹配专辑" && matched?.albumAudioId === "77" && /cover\.test\/one\.jpg\?size=400/.test(matched?.coverUrl || "") && String(matched?.lyric || "").includes("本地匹配歌词"),
    `${matched?.artist || ""}/${matched?.album || ""}/${matched?.coverUrl || ""}`,
  );
  check("匹配结果写入曲库索引并持久化", rt.library.get(track.key)?.matched?.artist === "甲" && String(ctx.storage.map.get("library.v1") || "").includes("匹配专辑"), "");
  const resolver = ctx.lyrics.resolver;
  const resolved = resolver ? await resolver.resolve({ track: { hash: track.key, localTrack: true } }) : null;
  check(
    "歌词解析器为本地曲目返回匹配歌词",
    Boolean(resolver) && resolver.match({ track: { hash: track.key } }) === true && String(resolved?.lyric || "").includes("本地匹配歌词"),
    String(resolved?.lyric || "").slice(0, 20),
  );
  const idx = rt.ui.library.view.findIndex((t) => t.key === track.key);
  ctx.player.played.length = 0;
  await rt.actions.playAt(idx);
  const last = ctx.player.played[ctx.player.played.length - 1];
  const playedSong = last?.songs?.find((s) => s.id === track.key) || last?.songs?.[0];
  check(
    "播放本地曲目时使用匹配后的歌手/专辑/封面",
    playedSong?.artist === "甲" && playedSong?.album === "匹配专辑" && /cover\.test\/one\.jpg\?size=400/.test(playedSong?.coverUrl || ""),
    `${playedSong?.artist || ""}/${playedSong?.album || ""}`,
  );
  await rt.actions.rescan();
  check("重新扫描曲库保留已匹配信息", rt.library.get(track.key)?.matched?.album === "匹配专辑", rt.library.get(track.key)?.matched?.album || "");
}

{
  const track = rt.ui.library.tracks[0];
  const before = launches.length;
  await rt.actions.inspectTrack(track);
  const result = rt.ui.spectrum.result;
  check("库内曲目可直接核验", result?.bands?.length === 9, String(result?.bands?.length));
  check("核验带筛查结论", typeof result?.screening?.verdict === "string", result?.screening?.verdict);
  check("核验出图", /^data:image\/png/.test(result?.imageUrl || ""), "");
  check("覆盖整首时长", Math.abs((result?.seconds ?? 0) - 4) < 0.05, `${result?.seconds?.toFixed(2)}s`);
  check("启动一次 ffmpeg", launches.length - before === 1, `${launches.length - before} 次`);

  const again = launches.length;
  await rt.actions.inspectTrack(track);
  check("再次核验命中缓存", launches.length === again, `新增 ${launches.length - again} 次`);
}

{
  await rt.actions.pickFolderLegacy();
  check("独立目录列出音频", rt.ui.inspector.files.length === 4, `${rt.ui.inspector.files.length} 个`);
  check("保留相对路径", Boolean(rt.ui.inspector.files[0]?.relPath), rt.ui.inspector.files[0]?.relPath);

  rt.ui.inspector.selected = [rt.ui.inspector.files[0], rt.ui.inspector.files[1]];
  await rt.actions.compareSelected();
  const cmp = rt.ui.spectrum.compare;
  check("对比出两个版本", cmp.versions?.length === 2, String(cmp.versions?.length));
  check("对比默认响度对齐", cmp.alignLoudness === true, "");
  check("对比出图", /^data:image\/png/.test(cmp.imageUrl || ""), "");
}

{
  fs.rmSync(path.join(PLUGIN, "bin/ffmpeg.exe"), { force: true });
  rt.ffmpeg.relPath = "";
  rt.ui.spectrum.error = "";
  rt.ui.ffmpegPrompt.open = false;
  rt.analyzer.cache.clear?.();
  await rt.actions.inspectTrack(rt.ui.library.tracks.find((t) => t.ext === ".m4a"));
  check("缺 ffmpeg 的格式给出可读提示", rt.ui.ffmpegPrompt.open === true || /ffmpeg/.test(rt.ui.spectrum.error), `${rt.ui.ffmpegPrompt.open} ${rt.ui.spectrum.error.slice(0, 24)}`);
  putPlugin("bin/ffmpeg.exe", ffmpegBytes);
  rt.ffmpeg.relPath = "";
  await rt.actions.inspectTrack(rt.ui.library.tracks[0]);
  check("恢复后核验成功", Boolean(rt.ui.spectrum.result?.imageUrl), "");
}

{
  // 内置解码：wav 不需要 ffmpeg；需要 ffmpeg 的格式才弹窗
  fs.rmSync(path.join(PLUGIN, "bin/ffmpeg.exe"), { force: true });
  rt.ffmpeg.relPath = "";
  rt.analyzer.cache.clear?.();
  await rt.actions.redetectFfmpeg();

  const wavTrack = rt.ui.library.tracks.find((t) => t.ext === ".wav");
  const beforeWav = launches.length;
  rt.ui.ffmpegPrompt.open = false;
  await rt.actions.inspectTrack(wavTrack);
  const wavResult = rt.ui.spectrum.result;
  check("wav 走内置解码不需要 ffmpeg", Boolean(wavResult?.imageUrl) && launches.length === beforeWav, `新增 ffmpeg ${launches.length - beforeWav} 次`);
  check("内置解码时长正确（宿主截断读取下）", Math.abs((wavResult?.seconds ?? 0) - 4) < 0.1, `${wavResult?.seconds?.toFixed(2)}s`);
  check("内置解码频段合理", (wavResult?.bands?.[0]?.db ?? -999) > (wavResult?.bands?.[8]?.db ?? -999) + 20, "1k 明显高于 20k");
  check("内置解码未弹解码器提示", rt.ui.ffmpegPrompt.open === false, String(rt.ui.ffmpegPrompt.open));

  const m4aTrack = rt.ui.library.tracks.find((t) => t.ext === ".m4a");
  await rt.actions.inspectTrack(m4aTrack);
  check("缺 ffmpeg 时核验 m4a 弹出下载提示", rt.ui.ffmpegPrompt.open === true && rt.ui.ffmpegPrompt.ext === ".m4a", `${rt.ui.ffmpegPrompt.open}/${rt.ui.ffmpegPrompt.ext}`);

  const host = document.createElement("div");
  document.body.appendChild(host);
  const promptApp = vue.createApp(teleports.find((t) => t.options?.id === "echo-ffmpeg-dialog").component);
  promptApp.mount(host);
  await new Promise((r) => setTimeout(r, 30));
  const ptext = host.textContent || "";
  check("提示里有可复制的下载地址", ptext.includes("github.com/FFmpeg-Builds/FFmpeg-Builds/releases"), "");
  check("提示说明与官方的关系", ptext.includes("官方 download 页"), "");
  check("提示说明内置解码范围", ptext.includes("FLAC / WAV / MP3 已内置解码"), "");
  promptApp.unmount();
  host.remove();

  putPlugin("bin/ffmpeg.exe", ffmpegBytes);
  rt.ffmpeg.relPath = "";
  await rt.actions.redetectFfmpeg();
  check("放回 ffmpeg 后提示自动关闭", rt.ui.ffmpegPrompt.open === false, "");

  await rt.actions.inspectTrack(m4aTrack);
  check("恢复后 m4a 也能核验", Boolean(rt.ui.spectrum.result?.imageUrl), "");
}

{
  const container = document.getElementById("app");
  const pageApp = vue.createApp(pages[0].component);
  pageApp.mount(container);
  await new Promise((r) => setTimeout(r, 30));
  const text = container.textContent || "";
  check("页面渲染出标题", text.includes("本地音乐"), "");
  check("页面有曲库与核验 tab", text.includes("曲库") && text.includes("核验"), "");
  check("页面列出曲目", text.includes("一号曲"), "");
  check("页面显示播放入口", text.includes("播放全部"), "");
  check("列表容器可滚动", Boolean(container.querySelector(".eai-list")), "");
  check("曲库页不出现解码器提示", !(container.textContent || "").includes("还差一个 ffmpeg"), "");
  pageApp.unmount();

  const host = document.createElement("div");
  document.body.appendChild(host);
  rt.ui.spectrum.open = true;
  rt.ui.spectrum.mode = "single";
  const dialogApp = vue.createApp(teleports[0].component);
  dialogApp.mount(host);
  await new Promise((r) => setTimeout(r, 30));
  const dtext = host.textContent || "";
  check("对话框渲染出标题", dtext.includes("音质核验"), "");
  check("对话框显示频段", dtext.includes("1k") && dtext.includes("20k"), "");
  const verdictHit = dtext.match(/符合声明|高频完整|无法判断|疑似上采样|疑似有损转码/);
  check("对话框显示筛查结论", Boolean(verdictHit), verdictHit?.[0] || "");
  dialogApp.unmount();
}

// ---- 分析取消 / 最小化 / 重新分析 ----
{
  const analyzer = rt.analyzer;
  const origAnalyze = analyzer.analyze.bind(analyzer);
  let calls = [];
  let pending = [];
  analyzer.analyze = (file, onProgress, options = {}) => {
    calls.push({ file, signal: options.signal });
    return new Promise((resolve, reject) => {
      pending.push({ resolve, reject });
      options.signal?.addEventListener("abort", () => {
        const e = new Error("分析已取消");
        e.code = "ABORTED";
        reject(e);
      });
    });
  };

  const [t1, t2] = rt.library.tracks;

  // A. 分析中关闭 → 立即打断退出
  let p = rt.actions.inspectTrack(t1);
  await new Promise((r) => setTimeout(r, 0));
  check("分析中对话框打开且 loading", rt.ui.spectrum.open === true && rt.ui.spectrum.loading === true, "");
  check("分析收到取消信号（未中止）", Boolean(calls[0]?.signal) && calls[0].signal.aborted === false, "");
  rt.actions.closeSpectrum();
  check("分析中关闭：立即退出 loading", rt.ui.spectrum.loading === false && rt.ui.spectrum.open === false, "");
  check("关闭时信号已中止", calls[0].signal.aborted === true, "");
  await p;
  check("取消后不残留错误或结果", rt.ui.spectrum.error === "" && rt.ui.spectrum.result === null, "");

  // B. 最小化后分析完成 → 自动重新弹出
  calls = []; pending = [];
  p = rt.actions.inspectTrack(t2);
  await new Promise((r) => setTimeout(r, 0));
  rt.actions.minimizeSpectrum();
  check(
    "最小化：隐藏窗口但不取消分析",
    rt.ui.spectrum.open === false && rt.ui.spectrum.minimized === true && rt.ui.spectrum.loading === true && calls[0].signal.aborted === false,
    "",
  );
  pending.at(-1).resolve({
    file: { path: t2.path, label: t2.title },
    imageUrl: "data:image/png;base64,AA",
    bands: [],
    summary: { bandwidth: 1000 },
    screening: { verdict: "ok", note: "" },
  });
  await p;
  check(
    "分析完成后自动重新弹出",
    rt.ui.spectrum.open === true && rt.ui.spectrum.minimized === false && rt.ui.spectrum.loading === false && Boolean(rt.ui.spectrum.result?.imageUrl),
    `${rt.ui.spectrum.open}/${rt.ui.spectrum.minimized}/${rt.ui.spectrum.loading}`,
  );

  // C. 完成后最小化保留结果；重新分析以当前播放曲目为准
  rt.actions.minimizeSpectrum();
  check(
    "完成后最小化保留结果",
    rt.ui.spectrum.open === false && rt.ui.spectrum.minimized === true && Boolean(rt.ui.spectrum.result?.imageUrl),
    "",
  );
  rt.actions.expandSpectrum();
  check("展开后回到结果窗口", rt.ui.spectrum.open === true && rt.ui.spectrum.minimized === false && Boolean(rt.ui.spectrum.result?.imageUrl), "");

  calls = [];
  rt.ui.library.playingKey = t1.key; // 模拟切到下一首
  p = rt.actions.reanalyzeSpectrum();
  await new Promise((r) => setTimeout(r, 0));
  check("重新分析以当前播放曲目为对象", calls.length === 1 && calls[0].file.path === t1.path, calls[0]?.file?.path || "");
  rt.actions.cancelSpectrum();
  await p;
  check("取消回到干净状态", rt.ui.spectrum.open === false && rt.ui.spectrum.loading === false && rt.ui.spectrum.result === null, "");

  analyzer.analyze = origAnalyze;
}

console.log("");
if (failures.length) {
  console.log(`${failures.length} 项失败：${failures.join("、")}`);
  process.exitCode = 1;
} else {
  console.log(`全部通过（${pass} 项）`);
}

fs.rmSync(PLUGIN, { recursive: true, force: true });
fs.rmSync(LIB, { recursive: true, force: true });
