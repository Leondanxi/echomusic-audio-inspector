/**
 * 核验页：选目录 → 列出音频文件 → 勾选后核验或对比。
 *
 * 只读操作：不写、不删、不下载，只请求只读目录授权。
 */

import { getVue, h } from "./runtime.js";
import { formatBytes } from "../util.js";

export function createInspectorPage({ ui, actions }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const s = ui.inspector;

  return defineComponent({
    name: "EchoInspectorPage",
    setup() {
      const toggle = (file) => {
        const i = s.selected.findIndex((x) => x.path === file.path);
        if (i >= 0) s.selected.splice(i, 1);
        else s.selected.push(file);
      };
      const isSelected = (file) => s.selected.some((x) => x.path === file.path);

      return () => {
        const files = s.files || [];
        const count = s.selected.length;
        return h("div", { class: "eai-page" }, [
          h("header", { class: "eai-head" }, [
            h("div", {}, [
              h("h2", {}, "音质核验"),
              h(
                "p",
                { class: "eai-sub" },
                s.directory?.displayPath
                  ? `目录：${s.directory.displayPath}${files.length ? ` · ${files.length} 个音频文件` : ""}`
                  : "选择一个音乐目录，勾选文件后核验或对比",
              ),
            ]),
            h("div", { class: "eai-head-ops" }, [
              h("button", { class: "eai-btn", disabled: s.busy, onClick: () => actions.pickFolderLegacy() }, "选择文件夹"),
              files.length
                ? h("button", { class: "eai-btn ghost", disabled: s.busy, onClick: () => actions.refreshFiles() }, "刷新")
                : null,
            ]),
          ]),

          s.error ? h("div", { class: "eai-dialog-note" }, s.error) : null,

          h("div", { class: "eai-cards" }, [
            h("div", { class: "eai-card" }, [
              h("span", { class: "eai-card-label" }, "可选文件"),
              h("strong", { class: "eai-card-value" }, String(files.length)),
              h("span", { class: "eai-card-hint" }, s.truncated ? "已达上限，仅显示前若干" : "当前目录"),
            ]),
            h("div", { class: "eai-card" }, [
              h("span", { class: "eai-card-label" }, "已选择"),
              h("strong", { class: "eai-card-value" }, String(count)),
              h("span", { class: "eai-card-hint" }, count >= 2 ? "可对比" : "对比需 ≥2"),
            ]),
          ]),

          h("div", { class: "eai-toolbar" }, [
            h(
              "button",
              {
                class: "eai-btn primary",
                disabled: s.busy || count < 1,
                onClick: () => actions.analyzeSelected(),
              },
              count > 1 ? `核验首个（已选 ${count}）` : "核验选中",
            ),
            h(
              "button",
              {
                class: "eai-btn",
                disabled: s.busy || count < 2,
                onClick: () => actions.compareSelected(),
              },
              "对比选中（≥2）",
            ),
            count ? h("button", { class: "eai-btn ghost", onClick: () => actions.clearSelection() }, "清空选择") : null,
            s.busy ? h("span", { class: "eai-dialog-tip" }, s.progress || "处理中…") : null,
          ]),

          files.length
            ? h(
                "div",
                { class: "eai-list" },
                files.map((f) =>
                  h(
                    "div",
                    {
                      class: ["eai-row", isSelected(f) ? "is-on" : ""],
                      key: f.path,
                      onClick: () => toggle(f),
                      title: f.path,
                    },
                    [
                      h("span", { class: "eai-check" }, isSelected(f) ? "✓" : ""),
                      h("span", { class: "eai-row-name" }, f.name),
                      h("span", { class: "eai-row-meta" }, formatBytes(f.size)),
                    ],
                  ),
                ),
              )
            : h("div", { class: "eai-empty" }, [
                h("p", {}, s.directory ? "这个目录下没有找到音频文件" : "还没有选择目录"),
                !s.directory ? h("button", { class: "eai-btn", onClick: () => actions.pickFolderLegacy() }, "选择文件夹") : null,
              ]),
        ]);
      };
    },
  });
}
