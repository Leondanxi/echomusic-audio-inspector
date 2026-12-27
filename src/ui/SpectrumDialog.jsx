/**
 * 核验对话框：单文件（频谱图 + 频段条 + 筛查结论）与多文件对比（同轴叠放 + 表格）。
 *
 * 复用下载插件里已验证过的样式类名，保持两边的观感一致。
 */

import { getVue, h } from "./runtime.js";
import { formatBytes } from "../util.js";
import { VERDICT_LABEL, VERDICT_TONE } from "../screening.js";

export function createSpectrumDialog({ ui, actions, onExportImage, onExportCompare }) {
  const vue = getVue();
  const { defineComponent } = vue;
  const d = ui.spectrum;

  /** 导出：优先用显式回调，其次走 actions（之前 deps 里没有回调，按钮是哑的） */
  const exportImage = (result) => (onExportImage || actions?.exportImage)?.(result);
  const exportCompare = (compare) => (onExportCompare || actions?.exportCompare)?.(compare);

  /** 关闭/✕：分析中 → 强制打断退出；已完成 → 收起窗口 */
  const close = () => {
    if (actions?.closeSpectrum) {
      actions.closeSpectrum();
      return;
    }
    if (d.loading) {
      d.loading = false;
      d.progress = "";
      d.result = null;
      d.minimized = false;
    }
    d.open = false;
  };
  const minimize = () => (actions?.minimizeSpectrum ? actions.minimizeSpectrum() : (d.minimized = true), (d.open = false));
  const expand = () => (actions?.expandSpectrum ? actions.expandSpectrum() : (d.minimized = false), (d.open = true));
  const reanalyze = () => actions?.reanalyzeSpectrum?.();

  const bar = (band) => {
    const db = Number.isFinite(band.db) ? band.db : -110;
    const pct = Math.max(2, Math.min(100, ((db + 110) / 110) * 100));
    return h("div", { class: "eai-band-row", key: band.label }, [
      h("span", { class: "eai-band-label" }, band.label),
      h("span", { class: "eai-band-track" }, [h("i", { style: `width:${pct}%` })]),
      h("span", { class: "eai-band-db" }, Number.isFinite(band.db) ? `${band.db.toFixed(1)} dB` : "—"),
    ]);
  };

  const screenRow = (result) => {
    if (!result?.screening) return null;
    const tone = VERDICT_TONE[result.screening.verdict] || "mute";
    return h("div", { class: ["eai-screen", `is-${tone}`] }, [
      h("span", { class: "eai-screen-badge" }, VERDICT_LABEL[result.screening.verdict] || result.screening.verdict),
      h("span", { class: "eai-screen-text" }, result.screening.note),
      result.declaredText ? h("span", { class: "eai-screen-decl" }, `声明 ${result.declaredText}`) : null,
    ]);
  };

  const compareView = (c) =>
    h("div", { class: "eai-compare-view" }, [
      h("img", { class: "eai-compare-line", src: c.imageUrl, alt: "多文件对比频谱" }),
      h("div", { class: "eai-compare-table" }, [
        h("div", { class: "eai-compare-tr head" }, [
          h("span", {}, "文件 / 结论"),
          h("span", {}, "声明"),
          h("span", {}, "体积"),
          h("span", {}, "带宽"),
          h("span", {}, "落差"),
        ]),
        ...c.versions.map((v) =>
          h("div", { class: "eai-compare-tr", key: v.path || v.label }, [
            h("span", { class: "eai-compare-quality" }, [
              v.label,
              v.screening
                ? h(
                    "em",
                    { class: `eai-chip tone-${VERDICT_TONE[v.screening.verdict] || "mute"}`, title: v.screening.note },
                    VERDICT_LABEL[v.screening.verdict] || v.screening.verdict,
                  )
                : null,
            ]),
            h("span", { class: "eai-scan-mono" }, v.declaredText || "—"),
            h("span", {}, formatBytes(v.bytes)),
            h("span", {}, v.bandwidth ? `${(v.bandwidth / 1000).toFixed(1)}k` : "—"),
            h("span", {}, v.tilt === null || v.tilt === undefined ? "—" : v.tilt.toFixed(1)),
          ]),
        ),
      ]),
      h(
        "div",
        { class: "eai-dialog-tip" },
        c.alignLoudness === false
          ? "未做响度对齐。"
          : "已按整段 RMS 对齐响度，避免把「更响」误读成「更好」；有效带宽按 -50 dB 口径。",
      ),
    ]);

  return defineComponent({
    name: "EchoInspectorDialog",
    setup() {
      return () => {
        const isCompare = d.mode === "compare";
        const result = d.result;
        const hasCompare = isCompare && d.compare?.ready;

        // 最小化后只留一条浮动条：分析中可展开/取消，完成后可展开/重新分析
        if (!d.open) {
          if (!d.minimized) return null;
          const label = d.targetLabel || "本地文件";
          const status = d.loading ? d.progress || "分析中…" : hasCompare ? "对比完成" : "核验完成";
          return h("div", { class: "eai-mini-pill" }, [
            h("span", { class: "eai-mini-dot" + (d.loading ? " busy" : "") }),
            h("span", { class: "eai-mini-text", title: label }, `${status} · ${label}`),
            h("button", { class: "eai-btn tiny ghost", onClick: expand }, "展开"),
            d.loading
              ? h("button", { class: "eai-btn tiny ghost", onClick: () => actions?.cancelSpectrum?.() }, "取消")
              : !isCompare
                ? h("button", { class: "eai-btn tiny ghost", onClick: reanalyze }, "重新分析")
                : null,
            h("button", { class: "eai-btn tiny ghost", title: "关闭", onClick: close }, "✕"),
          ]);
        }

        return h("div", { class: "eai-overlay", onClick: (e) => e.target === e.currentTarget && close() }, [
          h("div", { class: "eai-dialog eai-spectrum" }, [
            h("div", { class: "eai-dialog-head" }, [
              h("div", {}, [
                h("div", { class: "eai-dialog-title" }, isCompare ? "多文件对比" : "音质核验"),
                h(
                  "div",
                  { class: "eai-dialog-sub" },
                  isCompare
                    ? `${d.compare?.versions?.length || 0} 个文件`
                    : result?.file?.label || result?.file?.path || "本地文件",
                ),
              ]),
              h("div", { class: "eai-dialog-head-ops" }, [
                d.loading || result || hasCompare
                  ? h("button", { class: "eai-btn ghost tiny", title: "最小化（分析继续，结束后自动弹出）", onClick: minimize }, "最小化")
                  : null,
                h("button", { class: "eai-btn ghost tiny", title: "关闭", onClick: close }, "✕"),
              ]),
            ]),

            h("div", { class: "eai-dialog-body" }, [
              d.loading
                ? h("div", { class: "eai-dialog-loading" }, [
                    h("div", { class: "eai-bar indeterminate" }),
                    h("span", {}, d.progress || "分析中…"),
                  ])
                : null,
              d.error ? h("div", { class: "eai-dialog-note" }, d.error) : null,

              !d.loading && !isCompare && result
                ? h("div", {}, [
                    h("img", { class: "eai-compare-line", src: result.imageUrl, alt: "频谱图" }),
                    h("div", { class: "eai-bands" }, result.bands.map(bar)),
                    screenRow(result),
                  ])
                : null,

              !d.loading && hasCompare ? compareView(d.compare) : null,
            ]),

            h("div", { class: "eai-dialog-foot" }, [
              h(
                "span",
                { class: "eai-dialog-tip" },
                "结论基于频谱断崖与声明规格，「疑似」不等于证据，需结合来源判断。",
              ),
              h("div", { class: "eai-dialog-actions" }, [
                !d.loading
                  ? h("button", { class: "eai-btn ghost", title: "对当前播放的曲目重新分析", onClick: reanalyze }, "重新分析")
                  : null,
                hasCompare
                  ? h("button", { class: "eai-btn ghost", onClick: () => exportCompare(d.compare) }, "导出 CSV")
                  : result?.imageUrl
                    ? h("button", { class: "eai-btn ghost", onClick: () => exportImage(result) }, "导出图片")
                    : null,
                d.loading
                  ? h("button", { class: "eai-btn ghost", onClick: close }, "取消")
                  : h("button", { class: "eai-btn ghost", onClick: close }, "关闭"),
              ]),
            ]),
          ]),
        ]);
      };
    },
  });
}
