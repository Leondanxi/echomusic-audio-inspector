/**
 * 缺少解码器时的提示。
 *
 * 只在真的需要 ffmpeg 时才出现（flac / wav / mp3 已内置解码，不打扰用户）。
 * 文案里直接给可复制的下载地址，不写"第一步第二步"——用户要的是能粘贴的东西。
 */

import { getVue, h } from "./runtime.js";

/** Windows 上最常见的 ffmpeg 分发（ffmpeg 官网 download 页同款来源） */
export const FFMPEG_DOWNLOAD_URL = "https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip";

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
