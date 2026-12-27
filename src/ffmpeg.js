/**
 * ffmpeg 定位。只认插件目录下的 bin/ffmpeg.exe，不做 PATH 搜索——
 * 用户自己放在 PATH 里的版本不一定带所需解码器，排查成本高于收益。
 */

import { probeExecutable } from "./pluginfs.js";

export class FfmpegLocator {
  constructor(ctx) {
    this.ctx = ctx;
    this.relPath = "";
    this.detectReason = "";
  }

  async detect(force = false) {
    if (this.relPath && !force) return this.relPath;
    this.relPath = "";
    const res = await probeExecutable(this.ctx, "bin/ffmpeg.exe");
    if (res.ok) {
      this.relPath = "bin/ffmpeg.exe";
      this.detectReason = "";
      return this.relPath;
    }
    this.detectReason = `bin/ffmpeg.exe 不可用：${res.reason}`;
    return "";
  }
}
