# 参与开发

## 环境

- Node.js 22+（测试用到 `node:sqlite` 之外的现代 API）
- Windows（插件本身只支持 Windows 宿主）

```bash
npm install
npm run verify        # 构建 + 55 项断言
```

## 目录

```
src/
  index.js            入口：构造依赖、注册页面与对话框（只做接线）
  analyzer.js         解码 + 流式 FFT + 缓存 + 对比（内置解码优先，ffmpeg 兜底）
  decode.js           内置解码：FLAC/MP3 走 WASM、WAV 自写解析，按块喂频谱
  library.js          本地曲库：扫描、读标签、索引持久化
  player.js           本地播放：file URL → Song → 宿主播放器（含 audioSource 兜底）
  dsp.js              纯计算：FFT、加窗、频谱累加器、频段统计
  pcm.js              解码与分块流式读取
  screening.js        频带陡降 + 声明规格 → 筛查结论
  audioheader.js      FLAC / WAV 文件头解析
  render.js           纯渲染：栅格化 + canvas 上色
  exporter.js         PNG / CSV 导出
  pluginfs.js         插件目录与授权目录的文件访问（路径语义的唯一出口）
  ffmpeg.js           ffmpeg 定位
  ui/                 页面与对话框（LibraryPage / InspectorPage / SpectrumDialog）
build.mjs             esbuild 打包到 dist-plugin/ 并同步 plugin/
harness.mjs           模拟宿主的集成验证
echo-plugins.json     插件源索引（在线安装读这个）
plugin/               在线安装直接取用的构建产物（需提交）
```

## 改动约定

1. **不要绕过 `pluginfs.js`** 直接拼路径：宿主读接口按主进程 cwd 解析相对路径，而 `stat` 只接受授权引用。
2. **新增行为请补断言**：每条以 `check(标题, 条件, 实际值)` 结尾，失败会打印实际值。
3. 提交前跑 `npm run verify`，确保全绿。
4. **改了 `src/` 必须同时提交 `plugin/`**：`npm run build` 会同步，CI 会校验两者一致。
5. 曲库只读用户目录：不要写用户音乐文件；播放一律走 `ctx.fs.getFileUrl()` + 宿主播放器。
