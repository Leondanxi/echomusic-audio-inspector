/**
 * 音质核验（独立插件）入口。
 *
 * 只做本地文件核验：读目录、解码、算 FFT、画图。
 * 不取流、不下载、不写文件，全部只读。
 */

import { Analyzer } from "./analyzer.js";
import { FfmpegLocator } from "./ffmpeg.js";
import { VERDICT_LABEL } from "./screening.js";
import { safeName, saveCsv, saveDataUrl } from "./exporter.js";
import { formatBytes } from "./util.js";
import { getVue, setVue } from "./ui/runtime.js";
import { createInspectorPage } from "./ui/InspectorPage.jsx";
import { createSpectrumDialog } from "./ui/SpectrumDialog.jsx";

let runtime = null;

/** 失败时至少给出可读提示，而不是白屏 */
function withErrorBoundary(component, name) {
  const vue = getVue();
  return vue.defineComponent({
    name: `Guarded${name}`,
    setup() {
      return () =>
        vue.h(component, {
          onErrorCaptured: (error) => {
            console.warn(`[echo-inspector] ${name} 渲染失败`, error?.message || error);
            return false;
          },
        });
    },
  });
}

/** 进度回调：把百分比与说明塞进同一行 */
function progressTo(state) {
  return (message) => {
    if (typeof message === "string") state.progress = message;
  };
}

export async function activate(ctx) {
  setVue(ctx.vue);
  const vue = getVue();

  const ui = vue.reactive({
    inspector: {
      directory: null,
      files: [],
      truncated: false,
      selected: [],
      busy: false,
      progress: "",
      error: "",
    },
    spectrum: {
      open: false,
      mode: "single",
      loading: false,
      progress: "",
      error: "",
      result: null,
      compare: { ready: false, imageUrl: "", versions: [], alignLoudness: true },
    },
  });

  const ffmpeg = new FfmpegLocator(ctx);
  const canvasFactory = (w, h) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    return canvas;
  };
  const analyzer = new Analyzer({ ctx, ffmpeg, canvasFactory });

  // 只清"进行中"，错误要留着给用户看
  const finishSpectrum = () => {
    ui.spectrum.loading = false;
    ui.spectrum.progress = "";
  };

  const ensureFfmpeg = async () => {
    const path = await ffmpeg.detect(true);
    if (!path) {
      throw new Error(
        `没有可用的 ffmpeg。${ffmpeg.detectReason} 请下载 Windows 版 ffmpeg.exe 放到插件的 bin 目录后重试。`,
      );
    }
  };

  const absoluteOf = (dir, rel) => {
    const base = String(dir?.displayPath || "").replace(/[\\/]+$/, "");
    if (!base) return "";
    return rel ? `${base}\\${String(rel).replace(/\//g, "\\")}` : base;
  };

  const listAudio = async (dir) => {
    const res = await ctx.fs.listFiles({
      directory: dir,
      options: { recursive: true, maxDepth: 3, limit: 2000, kinds: ["audio"] },
    });
    const entries = res?.files ?? res?.entries ?? [];
    return {
      truncated: Boolean(res?.limitReached),
      files: entries.map((e) => ({
        name: e.name,
        relPath: e.relativePath,
        path: absoluteOf(dir, e.relativePath),
        size: Number(e.size || 0),
      })),
    };
  };

  const actions = {
    async pickFolder() {
      ui.inspector.busy = true;
      ui.inspector.error = "";
      try {
        const res = await ctx.fs.requestDirectory({
          access: "read",
          purpose: "选择要核验的音乐目录",
          persist: true,
        });
        if (!res?.ok) throw new Error(res?.error?.message || "打开目录选择器失败");
        if (res.canceled) return;
        const dir = res.directory;
        ui.inspector.directory = dir;
        ui.inspector.selected = [];
        await actions.refreshFiles();
      } catch (error) {
        ui.inspector.error = error?.message || String(error);
      } finally {
        ui.inspector.busy = false;
      }
    },

    async refreshFiles() {
      const dir = ui.inspector.directory;
      if (!dir) return;
      ui.inspector.busy = true;
      ui.inspector.error = "";
      try {
        const { files, truncated } = await listAudio(dir);
        ui.inspector.files = files;
        ui.inspector.truncated = truncated;
        ui.inspector.selected = ui.inspector.selected.filter((s) => files.some((f) => f.path === s.path));
      } catch (error) {
        ui.inspector.error = error?.message || String(error);
      } finally {
        ui.inspector.busy = false;
      }
    },

    clearSelection() {
      ui.inspector.selected = [];
    },

    /** 核验选中的第一个文件（多选时提示口径） */
    async analyzeSelected() {
      const files = ui.inspector.selected;
      if (!files.length) return;
      const target = files[0];
      ui.spectrum.open = true;
      ui.spectrum.mode = "single";
      ui.spectrum.loading = true;
      ui.spectrum.result = null;
      ui.spectrum.error = "";
      ui.spectrum.progress = "准备中…";
      try {
        await ensureFfmpeg();
        const result = await analyzer.analyze(
          { path: target.path, label: target.name },
          progressTo(ui.spectrum),
        );
        ui.spectrum.result = result;
      } catch (error) {
        ui.spectrum.error = error?.message || String(error);
      } finally {
        finishSpectrum();
      }
    },

    async compareSelected() {
      const files = ui.inspector.selected;
      if (files.length < 2) return;
      ui.spectrum.open = true;
      ui.spectrum.mode = "compare";
      ui.spectrum.loading = true;
      ui.spectrum.error = "";
      ui.spectrum.progress = "准备中…";
      ui.spectrum.compare = { ready: false, imageUrl: "", versions: [], alignLoudness: true };
      try {
        await ensureFfmpeg();
        const result = await analyzer.compare(
          files.map((f) => ({ path: f.path, label: f.name })),
          progressTo(ui.spectrum),
        );
        ui.spectrum.compare = {
          ready: true,
          imageUrl: result.imageUrl,
          versions: result.versions,
          alignLoudness: result.alignLoudness,
        };
      } catch (error) {
        ui.spectrum.error = error?.message || String(error);
      } finally {
        finishSpectrum();
      }
    },

    exportImage(result) {
      try {
        const name = result?.file?.label || "频谱";
        saveDataUrl(`${safeName(name)}-频谱.png`, result?.imageUrl);
        ctx.toast?.success?.("图片已保存");
      } catch (error) {
        ctx.toast?.warning?.(error?.message || "导出失败");
      }
    },

    exportCompare(compare) {
      const versions = compare?.versions || [];
      if (!versions.length) return;
      saveCsv(
        "多文件对比.csv",
        ["文件", "体积(MB)", "声明规格", "筛查结论", "有效带宽(kHz)", "高频落差(dB)", "响度补偿(dB)", "路径"],
        versions.map((v) => [
          v.label,
          (v.bytes / 1048576).toFixed(1),
          v.declaredText || "未知",
          VERDICT_LABEL[v.screening?.verdict] || "—",
          (v.bandwidth / 1000).toFixed(1),
          v.tilt === null || v.tilt === undefined ? "" : v.tilt.toFixed(1),
          (v.loudnessShift || 0).toFixed(1),
          v.path,
        ]),
      );
    },
  };

  const deps = { ctx, ui, actions, analyzer, ffmpeg };

  ctx.ui.addPage({
    id: "audio-inspector",
    title: "音质核验",
    icon: "tabler:wave-sine",
    order: 61,
    component: withErrorBoundary(createInspectorPage(deps), "核验页"),
    sidebar: { section: "plugins", sectionTitle: "插件", order: 61 },
  });

  ctx.ui.teleport(createSpectrumDialog(deps), { id: "echo-inspector-dialog" });

  runtime = { ctx, ui, analyzer, ffmpeg, actions };
  return runtime;
}

export async function deactivate() {
  runtime = null;
}

export function getRuntime() {
  return runtime;
}
