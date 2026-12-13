/**
 * 本地音乐页：曲库列表 + 播放（交给宿主播放器）+ 核验（内嵌核验页）。
 *
 * 播放不要自己造轮子：宿主播放器负责队列、进度、歌词页与快捷键，
 * 插件只负责把「本地文件 → 可播放 URL → Song」这条路铺通。
 */

import { getVue, h } from "./runtime.js";
import { formatBytes, formatDuration } from "../util.js";
import { createInspectorPage } from "./InspectorPage.jsx";

export function createLibraryPage({ ctx, ui, actions }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const s = ui.library;
  // 核验页复用同一个组件实例，切 tab 不销毁状态
  const Inspector = createInspectorPage({ ui, actions });

  return defineComponent({
    name: "EchoLibraryPage",
    setup() {
      const rowPlay = (index) => actions.playAt(index);
      return () => {
        const tracks = s.view || [];
        const playingKey = s.playingKey;

        const tab = (id, label) =>
          h(
            "button",
            { class: ["eai-tab", s.tab === id ? "is-on" : ""], onClick: () => (s.tab = id) },
            label,
          );

        return h("div", { class: "eai-page" }, [
          h("header", { class: "eai-head" }, [
            h("div", {}, [
              h("h2", {}, "本地音乐"),
              h(
                "p",
                { class: "eai-sub" },
                s.folder
                  ? `${s.folder} · ${s.tracks.length} 首`
                  : "选择一个音乐文件夹，扫描后即可播放与核验",
              ),
            ]),
            h("div", { class: "eai-head-ops" }, [
              h("button", { class: "eai-btn", disabled: s.busy, onClick: () => actions.pickFolder() }, "选择文件夹"),
              s.tracks.length
                ? h("button", { class: "eai-btn ghost", disabled: s.busy, onClick: () => actions.rescan() }, "重新扫描")
                : null,
            ]),
          ]),

          h("div", { class: "eai-tabs" }, [tab("library", "曲库"), tab("inspect", "核验")]),

          s.error ? h("div", { class: "eai-dialog-note" }, s.error) : null,

          !s.ffmpegReady && s.ffmpegChecked
            ? h("div", { class: "eai-setup" }, [
                h("strong", {}, "还差一个 ffmpeg.exe"),
                h(
                  "div",
                  {},
                  "核验需要它做解码。宿主只允许插件启动**自己目录内**的程序，所以它必须放在插件目录的 bin 下：",
                ),
                h("ol", {}, [
                  h("li", {}, ["下载 Windows 版 ffmpeg（", h("a", { href: "https://github.com/BtbN/FFmpeg-Builds/releases", target: "_blank" }, "BtbN/FFmpeg-Builds"), "，选 essentials 包）"]),
                  h("li", {}, ["把压缩包里的 ", h("code", {}, "ffmpeg.exe"), " 放到 ", h("code", {}, "<插件目录>\\bin\\ffmpeg.exe")]),
                  h("li", {}, "回到这里点「重新检测」"),
                ]),
                h("div", { class: "eai-setup-ops" }, [
                  h("button", { class: "eai-btn tiny", onClick: () => actions.redetectFfmpeg() }, "重新检测"),
                  h("button", { class: "eai-btn tiny ghost", onClick: () => actions.openPluginDir() }, "打开插件目录"),
                  h("button", { class: "eai-btn tiny ghost", onClick: () => actions.copyPluginDir() }, "复制目录路径"),
                ]),
              ])
            : null,
          s.busy ? h("div", { class: "eai-dialog-tip" }, s.progress || "处理中…") : null,

          s.tab === "inspect"
            ? h(Inspector)
            : h("div", {}, [
                h("div", { class: "eai-toolbar" }, [
                  h("input", {
                    class: "eai-search",
                    placeholder: "搜索标题 / 歌手 / 专辑",
                    value: s.keyword,
                    onInput: (e) => actions.setKeyword(e.target.value),
                  }),
                  h(
                    "select",
                    {
                      class: "eai-select",
                      value: s.sort,
                      onChange: (e) => actions.setSort(e.target.value),
                    },
                    [
                      h("option", { value: "default" }, "专辑 / 曲序"),
                      h("option", { value: "title" }, "标题"),
                      h("option", { value: "artist" }, "歌手"),
                      h("option", { value: "duration" }, "时长"),
                      h("option", { value: "size" }, "体积"),
                    ],
                  ),
                  tracks.length
                    ? h("button", { class: "eai-btn primary", onClick: () => actions.playAt(0) }, "播放全部")
                    : null,
                  h("span", { class: "eai-dialog-tip" }, `${tracks.length} 首`),
                ]),

                tracks.length
                  ? h(
                      "div",
                      { class: "eai-list" },
                      tracks.map((t, i) =>
                        h(
                          "div",
                          {
                            class: ["eai-row", t.key === playingKey ? "is-playing" : ""],
                            key: t.key,
                            title: t.path,
                          },
                          [
                            h("span", { class: "eai-row-idx" }, t.key === playingKey ? "▶" : String(i + 1)),
                            h("span", { class: "eai-row-main" }, [
                              h("strong", {}, t.title || t.name),
                              h("em", {}, [t.artist || "未知歌手", t.album ? ` · ${t.album}` : ""].join("")),
                            ]),
                            h("span", { class: "eai-row-meta" }, formatDuration(t.duration)),
                            h("span", { class: "eai-row-meta" }, formatBytes(t.size)),
                            h("span", { class: "eai-row-tag" }, (t.ext || "").replace(".", "").toUpperCase()),
                            h("span", { class: "eai-row-ops" }, [
                              h(
                                "button",
                                {
                                  class: "eai-btn tiny",
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    rowPlay(i);
                                  },
                                },
                                "播放",
                              ),
                              h(
                                "button",
                                {
                                  class: "eai-btn tiny ghost",
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    actions.inspectTrack(t);
                                  },
                                },
                                "核验",
                              ),
                            ]),
                          ],
                        ),
                      ),
                    )
                  : h("div", { class: "eai-empty" }, [
                      h("p", {}, s.folder ? "没有找到音频文件" : "还没有扫描过目录"),
                      !s.folder
                        ? h("button", { class: "eai-btn", onClick: () => actions.pickFolder() }, "选择文件夹")
                        : null,
                    ]),
              ]),
        ]);
      };
    },
  });
}
