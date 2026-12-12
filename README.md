# 音质核验

EchoMusic 插件。对你**本地的音频文件**做频谱核验：解码后自己算 FFT，给出频谱图、分频段能量、实测带宽与筛查结论，并支持把多个文件画进同一坐标系对比。

只读：不取流、不下载、不写文件。

![version](https://img.shields.io/badge/version-1.0.0-blue)
![license](https://img.shields.io/badge/license-MIT-green)
![platform](https://img.shields.io/badge/platform-Windows-lightgrey)

![多文件对比](docs/compare.png)

---

## 解决什么问题

音频文件里的「24bit / 96kHz」是**容器里写的声明**，不是对内容强度的证明。把 44.1kHz 的素材重采样到 96kHz，文件会如实显示 96kHz，频谱却在 22.05kHz 处戛然而止。

声明可以抄，测量不能。所以这个插件把文件解码成 PCM 后自己算频谱：**带宽到哪、有没有人工截止，图上直接看**。

## 功能

- 选一个音乐目录，列出其中的音频文件（递归 3 层，最多 2000 个）
- 单文件核验：频谱图 + 9 个频段能量 + 声明规格 + 筛查结论
- 多文件对比：同一频率轴、同一 dB 基准，默认按响度对齐，表格给出带宽与高频落差
- 导出：频谱图 PNG、对比 CSV
- 结果缓存：同一文件再次核验跳过解码

---

## 安装

### 方式一：从插件源在线安装（推荐）

1. 打开 EchoMusic 的插件管理页面，找到「插件源」相关设置（不同版本菜单名称可能略有差异），添加地址：

   ```
   https://github.com/Leondanxi/echomusic-audio-inspector
   ```

2. 在在线插件列表里找到「音质核验」，点安装。
3. 还需要一个 `ffmpeg.exe`：下载 [BtbN/FFmpeg-Builds](https://github.com/BtbN/FFmpeg-Builds/releases) 的 **essentials** 包，把其中的 `ffmpeg.exe` 放进插件目录的 `bin\` 子目录。
4. 重启 EchoMusic，在插件管理里启用。

> 在线安装下发不了 ffmpeg：单文件超过 100 MB，无法放进代码仓库。想要一步到位请用方式二的全量包。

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

1. 侧栏进入「音质核验」，点「选择文件夹」并授权一个音乐目录（**只读**授权）。
2. 在文件列表里勾选一个文件 → 「核验选中」；勾选两个以上 → 「对比选中」。
3. 结果窗口可以「导出图片」或「导出 CSV」。

目录里的文件按音频扩展名筛选，非音频文件不会出现在列表里。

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
npm run verify     # 构建 + 31 项断言
```

`build.mjs` 产出 `dist-plugin/`（手动安装用）与 `plugin/`（插件源在线安装直接读取）。
`harness.mjs` 模拟宿主：假文件系统（忠实实现宿主的路径语义）、假 ffmpeg（按参数产出合成 PCM 与 `-progress`）、jsdom 渲染真实页面与对话框。

技术细节见 [docs/development.md](docs/development.md)，参与开发见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 第三方组件

`-full` 包内附带的 `ffmpeg.exe` 来自 [BtbN/FFmpeg-Builds](https://github.com/BtbN/FFmpeg-Builds) 的 **LGPL** 构建，按其许可证分发，来源与版本见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。可自行替换为任意 ffmpeg 构建。

## 免责声明

仅供个人核验自己有权访问的音频。请遵守所在地法律与音乐服务条款。

## License

[MIT](LICENSE)
