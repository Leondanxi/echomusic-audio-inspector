# 本地音乐

EchoMusic 插件。把本地音乐变成一个能播放的曲库，并对它们做频谱核验：解码后自己算 FFT，给出频谱图、分频段能量、实测带宽与筛查结论。

**播放交给宿主播放器**——队列、进度、歌词页、快捷键全部复用 EchoMusic 自己那一套，不是插件里另造一个播放器。

![version](https://img.shields.io/badge/version-2.0.6-blue)
![license](https://img.shields.io/badge/license-MIT-green)
![platform](https://img.shields.io/badge/platform-Windows-lightgrey)

![多文件对比](docs/compare.png)

---

## 解决什么问题

音频文件里的「24bit / 96kHz」是**容器里写的声明**，不是对内容强度的证明。把 44.1kHz 的素材重采样到 96kHz，文件会如实显示 96kHz，频谱却在 22.05kHz 处戛然而止。

声明可以抄，测量不能。所以这个插件把文件解码成 PCM 后自己算频谱：**带宽到哪、有没有人工截止，图上直接看**。

## 功能

**曲库**

- 选一个音乐目录，递归扫描音频文件（最多 5000 个），读取标签写入本地索引
- 列表支持搜索（标题/歌手/专辑，**支持拼音与首字母**：输入 `dayu` 能找到《大鱼》）
- 排序：专辑曲序 / 标题 / 歌手 / 时长 / 体积
- 列表自带常驻滚动条，可直接拖动定位
- 核验对话框：分析中关闭/✕ 会立即打断；可最小化（分析继续，结束后自动重新弹出）；完成后可「重新分析」当前播放曲目
- 点一首或「播放全部」→ 交给宿主播放器；播放在播放器里显示为「本地音乐」队列
- 标签缺失时用「歌手 - 标题」文件名兜底

**解码（无需 ffmpeg）**

- FLAC / WAV / MP3 用内置的 WASM 解码器，装完就能核验，不用额外下载任何东西
- M4A / AAC / OGG / APE 等格式仍需 ffmpeg；这时才弹提示，文案里给可复制的下载地址

**核验**

- 曲库里每一行都能直接核验；独立「核验」标签页可对任意目录做批量核验
- 单文件：频谱图 + 9 个频段能量 + 声明规格 + 筛查结论
- 多文件对比：同一频率轴、同一 dB 基准，默认按响度对齐
- 导出：频谱图 PNG、对比 CSV
- 结果缓存：同一文件再次核验跳过解码

---

## 安装

### 方式一：从插件源在线安装（推荐）

1. 打开 EchoMusic 的插件管理页面，找到「插件源」相关设置（不同版本菜单名称可能略有差异），添加地址：

   ```
   https://github.com/Leondanxi/echomusic-audio-inspector
   ```

2. 在在线插件列表里找到「本地音乐」，点安装。
3. **（可选）ffmpeg**：FLAC / WAV / MP3 已内置解码，能直接核验。只有 M4A / AAC / OGG / APE 需要它——
   点这类文件核验时会弹窗给出可复制的下载地址（[FFmpeg-Builds](https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases)，
   它是 FFmpeg 官方 download 页列出的 Windows 构建之一），解压后把 `ffmpeg.exe` 放进插件目录的 `bin\` 即可。
4. 重启 EchoMusic，在插件管理里启用。

> 在线安装下发不了 ffmpeg：单文件超过 100 MB，无法放进代码仓库。想要一步到位请用方式二的全量包。

> **为什么不能选一个任意路径的 ffmpeg？** 宿主对 `ctx.process.launch` 有硬校验：可执行文件必须位于插件目录内，且 `realpath` 之后再比前缀（符号链接也不行）。
> 而往插件目录写入只有 `fs.writeFile`（上限 8 MB），私有目录也只允许 `data` / `cache` 两种，拿不到插件根目录的引用。
> 所以外部 ffmpeg 既不能直接调用、也无法复制进来。这也是为什么把 FLAC / WAV / MP3 的解码器内置进插件——常用格式根本不需要它。

### 方式二：下载安装包

从 [Releases](https://github.com/Leondanxi/echomusic-audio-inspector/releases) 下载，二选一：

| 包 | 内容 | 适合 |
|---|---|---|
| `echo-audio-inspector-1.0.0.zip` | 仅插件本体（约 55 KB） | 已有 ffmpeg，或想自己指定版本 |
| `echo-audio-inspector-1.0.0-full.zip` | 插件 + `bin\ffmpeg.exe`（LGPL 构建，约 50 MB） | 想解压即用 |

解压到插件目录：

```
%APPDATA%\echo-music\plugins\echo-audio-inspector\
├─ manifest.json
├─ index.js
├─ style.css
├─ icon.svg
└─ bin\ffmpeg.exe      ← full 包已附带
```

> 首次核验时，宿主会询问「允许插件启动本地程序？」，点**允许并记住**。该授权按「插件版本 + 程序指纹」记录，插件更新后会再问一次，属宿主机制。

---

## 使用

1. 侧栏进入「本地音乐」，点「选择文件夹」选一个音乐目录。
2. 扫描完成后曲库列表就出来了：点「播放」把这首歌塞进宿主播放器，点「播放全部」把整个列表排进队列。
3. 每行的「核验」直接对该文件出频谱；「核验」标签页支持多选对比与导出。

扫描只读目录、只读标签，不会修改你的音乐文件。

---

## 原理

### 频谱图是什么

把时间切成若干段，每段加窗后做离散傅里叶变换（DFT），得到该段的频率成分强度；把「时间 × 频率 × 强度」画成二维图像，就是频谱图。本插件固定取 640 个时间窗、每窗 4096 点，用汉宁窗抑制截断造成的频谱泄漏，再按 90 分位聚合到 100 Hz 的频率格。

### 为什么能看出「上采样」

采样定理指出：采样率 `fs` 只能表示低于 `fs/2`（奈奎斯特频率）的成分。44.1kHz 的素材上限是 22.05kHz，把它重采样到 96kHz 只是插值放大，**22.05kHz 以上仍然没有内容**，会在频谱图上部留下一条陡降边界。

插件统一把音频解码到 96kHz（奈奎斯特 48kHz），因此所有文件共用同一条频率轴，边界位置可以直接比较。

| 指标 | 定义 |
|---|---|
| 有效带宽 | 相对峰值下降不超过 50 dB 的最高频率 |
| 频带陡降 | 1.2 kHz 窗口内下降 ≥ 20 dB（自然滚降做不到这么快） |
| 高频落差 | 16 kHz 以上相对 1–4 kHz 的能量差 |
| 响度对齐 | 按整段 RMS 补偿各文件电平差，避免「更响=更好」 |

结论分五档：`高频完整` / `符合声明` / `疑似上采样` / `疑似有损转码` / `无法判断`。判定会结合**声明采样率**：声明 48kHz 却在 23kHz 截止是正常的（奈奎斯特 24kHz），只有声明 96kHz 却在 22kHz 断掉才可疑。

### 局限

- 这是**筛查**，不是鉴定。安静录音、老模拟母带、刻意的低通都会呈现类似边界。
- 频谱不反映母带质量：重压过的重制版可能「通过检测」却更响更糊。
- 只能分析你能读到本地文件的音频；在线流不在本插件范围内。

---

## 开发

```bash
npm install
npm run verify     # 构建 + 70 项断言
```

`build.mjs` 产出 `dist-plugin/`（手动安装用）与 `plugin/`（插件源在线安装直接读取）。
`harness.mjs` 模拟宿主：假文件系统（忠实实现宿主的路径语义）、假 ffmpeg（按参数产出合成 PCM 与 `-progress`）、jsdom 渲染真实页面与对话框。

### 本地播放是怎么实现的

宿主对「可播放曲目」的判定是 **hash 或 audioUrl 非空**，所以路径是：

```
本地文件 → ctx.fs.getFileUrl() → 可播放 URL
        → 写入 Song.audioUrl → ctx.player.replaceQueueAndPlay()
```

同时注册了一个 `audioSource` 解析器按 `hash` 兜底返回同一个 URL——宿主任何阶段要地址都能拿到，不依赖 audioUrl 是否被保留。

`readAudioMetadata` 只返回标题/歌手/专辑/时长/年/曲序/流派，**不含封面**（宿主内部 `skipCovers`）。封面匹配留到下一版。

### 内置解码为什么不重采样

所有文件按**原生采样率**分析，不统一到 96kHz。原因：上采样会在原 Nyquist 之上造出镜像，
让 44.1kHz 的 CD 文件看起来也有 40kHz 带宽——而那正是我们要判断的东西，不能自己造。
多文件对比时按最高 Nyquist 出图，低于它的文件自然在图上「短」一截，这是真实信息。

技术细节见 [docs/development.md](docs/development.md)，参与开发见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 第三方组件

`-full` 包内附带的 `ffmpeg.exe` 来自 [FFmpeg-Builds](https://github.com/FFmpeg-Builds/FFmpeg-Builds) 的 **LGPL** 构建，按其许可证分发，来源与版本见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。可自行替换为任意 ffmpeg 构建。

## 免责声明

仅供个人核验自己有权访问的音频。请遵守所在地法律与音乐服务条款。

## License

[MIT](LICENSE)
