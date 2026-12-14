/**
 * 把 render3d.js 内联进模板，产出可 file:// 直接打开的单文件页面。
 *
 * 为什么要内联：预览面板可能以 file:// 打开，ES module 的跨文件 import 会被 CORS 拦；
 * 又不想维护两份渲染代码，所以用这个脚本从同一份源码生成。
 */
import fs from "node:fs";

const renderer = fs.readFileSync("render3d.js", "utf8")
  .replace(/^export\s+(function|const|class)\s/gm, "$1 ")
  .replace(/^export\s+\{[^}]*\}\s*;?\s*$/gm, "")
  .trim();

const webgl = fs.readFileSync("render3d-webgl.js", "utf8")
  .replace(/^export\s+(function|const|class)\s/gm, "$1 ")
  .trim();

const fftMod = fs.readFileSync("fft.js", "utf8")
  .replace(/^export\s+(function|const|class)\s/gm, "$1 ")
  .trim();

const streamMod = fs.readFileSync("stream.js", "utf8")
  .replace(/^import\s+\{[^}]*\}\s+from\s+["'][^"']+["'];?\s*$/gm, "")
  .replace(/^export\s+(function|const|class)\s/gm, "$1 ")
  .trim();

const analyzeMod = fs.readFileSync("analyze.js", "utf8")
  .replace(/^import\s+\{[^}]*\}\s+from\s+["'][^"']+["'];?\s*$/gm, "")
  .replace(/^export\s+(function|const|class)\s/gm, "$1 ")
  .replace(/^export\s+\{[^}]*\}\s*;?\s*$/gm, "")
  .trim();

const forecast = fs.readFileSync("forecast.js", "utf8")
  .replace(/^export\s+(function|const|class)\s/gm, "$1 ")
  .replace(/^export\s+\{[^}]*\}\s*;?\s*$/gm, "")
  .trim();

const tpl = fs.readFileSync("template.html", "utf8");
for (const mark of ["__RENDERER__", "__WEBGL__", "__FFT__", "__STREAM__"]) {
  if (!tpl.includes(`/* ${mark} */`)) throw new Error(`模板缺少占位符 ${mark}`);
}

const out = tpl
  .replace("/* __RENDERER__ */", renderer)
  .replace("/* __WEBGL__ */", webgl)
  .replace("/* __FFT__ */", fftMod)
  .replace("/* __STREAM__ */", streamMod);
fs.writeFileSync("3d-spectrum.html", out);

const hasExport = /^export\s/m.test(out);
console.log(`已生成 3d-spectrum.html（${(out.length / 1024).toFixed(1)} KB），残留 export：${hasExport ? "有！" : "无"}`);
