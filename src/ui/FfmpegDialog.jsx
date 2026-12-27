/**
 * 缺少解码器时的提示。
 *
 * 只在真的需要 ffmpeg 时才出现（flac / wav / mp3 已内置解码，不打扰用户）。
 * 文案里直接给可复制的下载地址，不写"第一步第二步"——用户要的是能粘贴的东西。
 */

import { getVue, h } from "./runtime.js";

/**
 * Windows 构建来源。FFmpeg-Builds 是 FFmpeg 官方 download 页列出的分发之一，
 * 由 FFmpeg 团队成员维护；GitHub 上能看到 star、提交记录与构建产物，比网盘式域名更可核验。
 * 用组织地址：旧的 BtbN/FFmpeg-Builds 会 301 跳到这里。
 */
export const FFMPEG_DOWNLOAD_URL = "https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases";
/** 官方下载页：用来说明上面的地址与 ffmpeg 官方的关系 */
export const FFMPEG_OFFICIAL_URL = "https://ffmpeg.org/download.html";

export function createFfmpegDialog({ ctx, ui, actions }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const p = ui.ffmpegPrompt;

  const close = () => {
    p.open = false;
  };

  return defineComponent({
    name: "EchoFfmpegDialog",
    setup() {
      return () => {
        if (!p.open) return null;
        const ext = String(p.ext || "").replace(".", "").toUpperCase();
        return h("div", { class: "eai-overlay", onClick: (e) => e.target === e.currentTarget && close() }, [
          h("div", { class: "eai-dialog" }, [
            h("div", { class: "eai-dialog-head" }, [
              h("div", {}, [
                h("div", { class: "eai-dialog-title" }, ext ? `${ext} 需要 ffmpeg 解码` : "需要 ffmpeg 解码"),
                h("div", { class: "eai-dialog-sub" }, "FLAC / WAV / MP3 已内置解码，只有其它格式才需要它"),
              ]),
              h("button", { class: "eai-btn ghost tiny", onClick: close }, "✕"),
            ]),

            h("div", { class: "eai-dialog-body" }, [
              h("div", { class: "eai-field-label" }, "下载地址（点一下复制）"),
              h(
                "div",
                {
                  class: "eai-url",
                  title: "点击复制",
                  onClick: () => actions.copyFfmpegUrl(),
                },
                FFMPEG_DOWNLOAD_URL,
              ),
              h(
                "div",
                { class: "eai-dialog-tip" },
                "这是 FFmpeg 官方 download 页列出的 Windows 构建之一，在 GitHub 上可直接查看发布记录；下载 ffmpeg-master-latest-win64-lgpl.zip 即可。",
              ),
              h(
                "div",
                { class: "eai-dialog-tip" },
                "官方下载页：",
                h("span", { class: "eai-url-inline" }, FFMPEG_OFFICIAL_URL),
              ),
              h(
                "div",
                { class: "eai-dialog-tip" },
                "解压后把里面的 ffmpeg.exe 放进插件目录的 bin 子目录，再点「重新检测」。",
              ),
              h("div", { class: "eai-dialog-tip" }, "或者直接用 -full 安装包，里面已经带好了。"),
            ]),

            h("div", { class: "eai-dialog-foot" }, [
              h("div", { class: "eai-dialog-actions" }, [
                h("button", { class: "eai-btn tiny", onClick: () => actions.copyFfmpegUrl() }, "复制链接"),
                h("button", { class: "eai-btn tiny ghost", onClick: () => actions.openPluginDir() }, "打开插件目录"),
                h("button", { class: "eai-btn tiny ghost", onClick: () => actions.redetectFfmpeg() }, "重新检测"),
                h("button", { class: "eai-btn tiny ghost", onClick: close }, "关闭"),
              ]),
            ]),
          ]),
        ]);
      };
    },
  });
}
