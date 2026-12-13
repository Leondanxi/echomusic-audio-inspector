# 开发笔记

## 宿主文件接口的路径语义

宿主对「字符串路径」的处理**读写不一致**，这是最容易踩的坑：

| 接口 | 传字符串时 |
|---|---|
| `writeFile` / `deleteFile` | 相对**插件目录**解析，并做越界检查 |
| `readFileBytes` / `readTextFile` / `listFiles` | 按**主进程 cwd** 解析（= 应用安装目录），读不到插件目录里的文件 |
| `stat` / `mkdir` / `copyFile` / `openMedia` | 直接抛 `INVALID_ARGUMENT`，只接受 `{kind,directoryId,relativePath}` |

封装集中在 `src/pluginfs.js`：插件目录内的**读**一律用绝对路径，**写/删**用相对路径，**stat** 用授权引用。

## 目录与文件枚举

`ctx.fs.listFiles({ directory, options })`：

- `options` 支持 `recursive` / `maxDepth` / `limit` / `kinds`（`audio` / `image` / `video` / `other`）/ `extensions` / `includeHidden`
- 返回 `{ files: [{ name, relativePath, file, size, modifiedAt, kind }], limitReached }`
- 授权用 `requestDirectory({ access: "read", purpose, persist: true })`，本插件只要只读

绝对路径由 `DirectoryRef.displayPath + relativePath` 拼出；不拼接裸路径传给宿主 API。

## 本地曲库与播放

`ctx.fs.listFiles` 是**双重重载**：传字符串走路径（`electron.plugins.fs.listFiles(id, path, opts)`），
传 `{directory, options}` 走授权引用（`t.request("listFiles", ...)`）。本插件两条都用到：

- 曲库扫描用 `ctx.dialog.selectDirectory()` 拿路径 → `listFiles(path, {...})`
- 核验标签页用 `ctx.fs.requestDirectory()` 拿只读授权 → `listFiles({directory, options})`

播放链路（宿主 Song 的可播放判定是 `hash || audioUrl` 非空）：

```
track.path → ctx.fs.getFileUrl() → file:// URL
           → Song.audioUrl → ctx.player.replaceQueueAndPlay(songs, index)
```

同时注册 `ctx.player.audioSource.register({ position: "before-catalog", match, resolve })`，
按 `track.hash` 兜底返回同一 URL；`track.filePath` 也随 Song 一起传，避免依赖字段被裁剪。

**为什么要两条路**：`audioUrl` 是宿主认可字段（听歌房那套就在用），但它是否在入队/切歌时保留，
只能在真机验证。解析器负责兜底，所以即使 `audioUrl` 被清空也能播。

`readAudioMetadata` 内部是 `skipCovers: true`，只给 `{title, artist, album, duration, year, track, disk, genre}`，
所以封面只能来自同目录图片或联网匹配（下一版）。

## 内置解码（不依赖 ffmpeg）

FLAC / WAV / MP3 走内置解码，其它格式才需要 ffmpeg：

| 格式 | 解码器 | 体积 |
|---|---|---|
| FLAC | `@wasm-audio-decoders/flac`（libFLAC 的 WASM 构建） | 293 KB |
| MP3 | `mpg123-decoder` | 202 KB |
| WAV | 自写解析（RIFF/fmt/data，16/24/32/8 bit） | 0 |

包体从 70 KB 涨到 289 KB，换来「装完就能用」。实测（5 分 11 秒 / 94 MB FLAC）：
内置 **0.6–1.0 s**，ffmpeg 0.4–0.55 s；与 ffmpeg 路径的频段偏差 0.00 / 2.91 / 0.80 dB（96k / 48k / 44.1k），
带宽与筛查结论完全一致。

**分块读取必须按实际长度推进**：宿主的 `readFileBytes` 有 `maxBytes` 上限（默认 1MB），
返回字节数可能少于请求值。若用请求长度推进偏移，会隔段跳过数据——表现为「240 秒的歌只画出 60 秒」。
`decode.js` 里用 `offset += bytes.length`，测试用 256KB 强制截断来锁这个回归。

**不做重采样**：按原生采样率分析。上采样会在原 Nyquist 之上产生镜像，让 44.1k 文件显示 40k 带宽——
这会直接污染"带宽到哪"的判据。多文件对比按最高 Nyquist 出图。

**分块读取必须按实际字节数前进**：宿主单次读取有上限（实测上限比请求小），
若按"请求长度"推进 offset，会静默跳过一部分音频——表现是频谱只画到前 1/4、频段低 5–8 dB、
时长仍显示正确。`decode.js` 现在按 `bytes.length` 前进，并在解出时长 < 声明的 97% 时抛
`DECODE_TRUNCATED`，宁可报错也不出假图。

注意：`@eshaz/web-worker` 的浏览器构建在模块求值时就 `require("Worker")`，
所以测试环境（Node）必须在导入前提供 `global.Worker` 桩，否则整个 bundle 加载失败。

## 为什么 ffmpeg 必须在插件目录内

宿主 `process.launch` 的路径校验（主进程）：

```js
Ay = async (e, t, n) => {
  const i = Dv(e.directory, r);
  if (!i) throw Error("可执行程序路径必须位于插件目录内");
  ... if (!Ev(realpath(pluginRoot), realpath(i))) throw Error(...)
}
```

三条路都被堵死：

| 想法 | 阻断点 |
|---|---|
| 直接启动外部 ffmpeg | `Ay` 校验可执行文件必须在插件目录内，realpath 后比前缀，符号链接无效 |
| 把外部 ffmpeg 复制进来 | `fs.writeFile` 上限 8 MB；`copyFile` 目标需要插件根目录引用，而 `getPrivateDirectory` 只允许 `data` / `cache` |
| 下载到插件目录 | `net.download` 的 `target` 同样需要一个目录引用 |

所以只有一种形态可行：**用户自己把 ffmpeg.exe 放进插件目录的 `bin\`**，或用带 ffmpeg 的 `-full` 包。
插件能做的是把这一步讲清楚：缺 ffmpeg 时页面给出「打开插件目录 / 复制路径 / 重新检测」。

## 核验流水线

```
path
  → pcm.js: ffmpeg 解码整首 → 私有目录 pcm-analysis-<slot>.raw
  → pcm.js: 等 -progress 出现 progress=end（不能靠文件大小猜，大文件会误判）
  → pcm.js: 按 4MB 分块读回 → 流式 FFT（640 列 × 4096 点，汉宁窗）
  → audioheader.js: 读文件头拿声明规格（FLAC STREAMINFO / WAV fmt）
  → dsp.js: 分频段能量、有效带宽、高频落差、整段 RMS
  → screening.js: 频带陡降 + 声明规格 → 筛查结论
  → render.js: canvas 上色 → toDataURL
  → analyzer.js: LRU 缓存（键 = 路径 + 源文件字节数），命中时连解码都跳过
```

**为什么不用 `showspectrumpic`**：`-hwaccels` 只作用于视频解码，音频滤镜全是 CPU 实现；
它只能出图、拿不到中间数据，多文件就无法共用同一 dB 基准；且内部重复解码 + 上色 + PNG 编码更慢。

**并行解码**：对比多个文件时各自写 `pcm-analysis-<slot>.raw`，`Promise.all` 同时启动；FFT 仍串行。

**响度对齐**：按整段 RMS 差补偿 `refDb`，且只在 spec 的**浅拷贝**上操作，避免污染缓存。

## 测试策略

`harness.mjs` 模拟宿主，覆盖 31 项断言：

- 假文件系统忠实实现上面的路径语义（读按绝对路径、`stat` 只收授权引用）
- 假 ffmpeg 按参数写出合成 PCM（1k/4k/16k 正弦，4 秒）与 `progress=end`
- jsdom + `@napi-rs/canvas` 真渲染页面与对话框（jsdom 没有 canvas 实现，需要替换 `document.createElement("canvas")`）
- Vue 的 runtime-dom 在模块求值时捕获 `document`，必须在设置全局之后**动态导入**

## 性能记录（同一台机器，94MB FLAC）

| 做法 | 耗时 |
|---|---|
| ffmpeg 只解码 + 自算 FFT（前 120 秒） | 741 ms |
| 同上，但分析整首（300 秒 / 55MB PCM） | 1035 ms |
| 上述 + 缓冲停顿修复 + 4MB 分块 | 350–1000 ms（视磁盘缓存） |
| 加缓存 / 并行解码 / 筛查 | 首次 560–800 ms；缓存命中 43–64 ms；两文件对比 959 ms |
