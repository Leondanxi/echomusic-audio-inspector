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
putLib("专辑A/一号曲.flac", Buffer.alloc(2048, 1));
putLib("专辑A/一号曲 (1).flac", Buffer.alloc(4096, 2));
putLib("专辑B/二号曲.flac", Buffer.alloc(1024, 3));
putLib("专辑B/封面.jpg", Buffer.alloc(256, 4));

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
  async listFiles({ directory, options = {} } = {}) {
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
    const length = Math.min(Number(opts.length ?? 1 << 20), Math.max(0, size - offset));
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
  events: { onTrackChange: () => () => {} },
};

// ---------- 加载插件 ----------
const mod = await import("./dist-plugin/index.js");
await mod.activate(ctx);
const rt = mod.getRuntime();

// ---------- 断言 ----------
{
  check("注册了核验页", pages.length === 1 && pages[0].id === "audio-inspector", pages[0]?.title);
  check("注册了对话框", teleports.length === 1 && teleports[0].options?.id === "echo-inspector-dialog", "");
  const page = pages[0];
  check("页面标题正确", page.title === "音质核验", page.title);
  check("挂到插件分组", page.sidebar?.section === "plugins", String(page.sidebar?.section));
}

{
  await rt.actions.pickFolder();
  const files = rt.ui.inspector.files;
  check("选择目录后列出音频文件", files.length === 3, `${files.length} 个`);
  check("过滤掉非音频文件", !files.some((f) => /\.jpg$/i.test(f.name)), files.map((f) => f.name).join(", "));
  check("文件路径是绝对路径", files.every((f) => /^[A-Za-z]:[\\/]/.test(f.path)), files[0]?.path);
  check("保留了相对路径", Boolean(files[0]?.relPath), files[0]?.relPath);
}

{
  rt.ui.inspector.selected = [rt.ui.inspector.files[0]];
  const before = launches.length;
  await rt.actions.analyzeSelected();
  const result = rt.ui.spectrum.result;
  check("核验产出 9 个频段", result?.bands?.length === 9, String(result?.bands?.length));
  check("核验带筛查结论", typeof result?.screening?.verdict === "string", result?.screening?.verdict);
  check("核验出图", /^data:image\/png/.test(result?.imageUrl || ""), `${(result?.imageUrl || "").length} 字节`);
  check("覆盖整个文件时长", Math.abs((result?.seconds ?? 0) - 4) < 0.05, `${result?.seconds?.toFixed(2)}s`);
  check("启动了一次 ffmpeg", launches.length - before === 1, `${launches.length - before} 次`);
  check("对话框已打开且为单文件模式", rt.ui.spectrum.open === true && rt.ui.spectrum.mode === "single", "");
}

{
  // 缓存：同一文件再次核验不应再启动 ffmpeg
  const before = launches.length;
  await rt.actions.analyzeSelected();
  check("命中缓存时不再解码", launches.length === before, `新增 ${launches.length - before} 次`);
  check("缓存命中仍返回结果", rt.ui.spectrum.result?.cacheHit === true, String(rt.ui.spectrum.result?.cacheHit));
}

{
  rt.ui.inspector.selected = [rt.ui.inspector.files[0], rt.ui.inspector.files[1]];
  const before = launches.length;
  await rt.actions.compareSelected();
  const cmp = rt.ui.spectrum.compare;
  check("对比出两个版本", cmp.versions?.length === 2, String(cmp.versions?.length));
  check("对比默认响度对齐", cmp.alignLoudness === true, String(cmp.alignLoudness));
  check("对比并行解码（两个文件各一次）", launches.length - before >= 1, `${launches.length - before} 次`);
  check("对比结果带筛查", cmp.versions.every((v) => Boolean(v.screening?.verdict)), "");
  check("对比出图", /^data:image\/png/.test(cmp.imageUrl || ""), "");
}

{
  // 单文件时不允许对比
  rt.ui.inspector.selected = [rt.ui.inspector.files[0]];
  const before = rt.ui.spectrum.compare;
  await rt.actions.compareSelected();
  check("不足两个文件时不动状态", rt.ui.spectrum.compare === before, "");
}

{
  // ffmpeg 缺失时给出可读提示
  fs.rmSync(path.join(PLUGIN, "bin/ffmpeg.exe"), { force: true });
  rt.ffmpeg.relPath = "";
  rt.ui.spectrum.error = "";
  await rt.actions.analyzeSelected();
  check("缺少 ffmpeg 时报错可读", /没有可用的 ffmpeg/.test(rt.ui.spectrum.error), rt.ui.spectrum.error.slice(0, 40));
  check("报错后不残留 loading", rt.ui.spectrum.loading === false, String(rt.ui.spectrum.loading));
  putPlugin("bin/ffmpeg.exe", ffmpegBytes);
}

{
  // 先把 ffmpeg 放回去并重新分析一次，让对话框有内容可渲染
  putPlugin("bin/ffmpeg.exe", ffmpegBytes);
  rt.ffmpeg.relPath = "";
  rt.ui.inspector.selected = [rt.ui.inspector.files[0]];
  rt.analyzer.cache.clear?.();
  await rt.actions.analyzeSelected();
  check("恢复后核验成功", Boolean(rt.ui.spectrum.result?.imageUrl), rt.ui.spectrum.error || "ok");

  // 真渲染页面
  const container = document.getElementById("app");
  const pageApp = vue.createApp(pages[0].component);
  pageApp.mount(container);
  await new Promise((r) => setTimeout(r, 30));
  const text = container.textContent || "";
  check("页面渲染出标题", text.includes("音质核验"), "");
  check("页面显示文件数", /3/.test(text), text.replace(/\s+/g, " ").slice(0, 60));
  check("页面列出文件名", text.includes("一号曲"), "");
  pageApp.unmount();

  // 真渲染对话框
  const dialogHost = document.createElement("div");
  document.body.appendChild(dialogHost);
  rt.ui.spectrum.open = true;
  rt.ui.spectrum.mode = "single";
  const dialogApp = vue.createApp(teleports[0].component);
  dialogApp.mount(dialogHost);
  await new Promise((r) => setTimeout(r, 30));
  const dtext = dialogHost.textContent || "";
  check("对话框渲染出标题", dtext.includes("音质核验"), "");
  check("对话框显示频段", dtext.includes("1k") && dtext.includes("20k"), "");
  const verdictHit = dtext.match(/符合声明|高频完整|无法判断|疑似上采样|疑似有损转码/);
  check("对话框显示筛查结论", Boolean(verdictHit), verdictHit?.[0] || "");
  dialogApp.unmount();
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
