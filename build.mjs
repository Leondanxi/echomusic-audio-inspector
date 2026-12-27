import * as esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";

const outDir = "dist-plugin";
/** 插件源在线安装直接取用的目录 */
const pluginDir = "plugin";

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

await esbuild.build({
  entryPoints: ["src/index.js"],
  bundle: true,
  format: "esm",
  outfile: path.join(outDir, "index.js"),
  jsx: "transform",
  jsxFactory: "h",
  jsxFragment: "Fragment",
  loader: { ".jsx": "jsx" },
  target: ["chrome120"],
  charset: "utf8",
  legalComments: "none",
  minify: process.argv.includes("--minify"),
  logLevel: "info",
});

fs.copyFileSync("src/style.css", path.join(outDir, "style.css"));
fs.copyFileSync("manifest.json", path.join(outDir, "manifest.json"));
if (fs.existsSync("icon.svg")) fs.copyFileSync("icon.svg", path.join(outDir, "icon.svg"));

if (!process.argv.includes("--dist-only")) {
  fs.rmSync(pluginDir, { recursive: true, force: true });
  fs.mkdirSync(pluginDir, { recursive: true });
  for (const name of fs.readdirSync(outDir)) {
    fs.copyFileSync(path.join(outDir, name), path.join(pluginDir, name));
  }
}

const bytes = fs.statSync(path.join(outDir, "index.js")).size;
console.log(`\n构建完成 → ${outDir}/index.js (${(bytes / 1024).toFixed(1)} KB)`);
console.log(`已同步在线安装目录 → ${pluginDir}/`);
