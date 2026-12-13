/**
 * 音质核验（独立插件）入口。
 *
 * 只做本地文件核验：读目录、解码、算 FFT、画图。
 * 不取流、不下载、不写文件，全部只读。
 */

import { Analyzer } from "./analyzer.js";
import { Library } from "./library.js";
import { LocalPlayer } from "./player.js";
import { FfmpegLocator } from "./ffmpeg.js";
import { VERDICT_LABEL } from "./screening.js";
import { safeName, saveCsv, saveDataUrl } from "./exporter.js";
import { formatBytes } from "./util.js";
import { getVue, setVue } from "./ui/runtime.js";
import { createInspectorPage } from "./ui/InspectorPage.jsx";
import { createLibraryPage } from "./ui/LibraryPage.jsx";
import { createFfmpegDialog, FFMPEG_DOWNLOAD_URL } from "./ui/FfmpegDialog.jsx";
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
    library: {
      tab: "library",
      folder: "",
      tracks: [],
      view: [],
      keyword: "",
      sort: "default",
      playingKey: "",
      busy: false,
      progress: "",
      error: "",
    },
    inspector: {
      directory: null,
      files: [],
      truncated: false,
      selected: [],
      busy: false,
      progress: "",
      error: "",
    },
    ffmpegPrompt: {
      open: false,
      ext: "",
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
  const library = new Library(ctx);
  const player = new LocalPlayer(ctx, library);
  const sourceRegistered = player.registerSource();

  // 只清"进行中"，错误要留着给用户看
  const finishSpectrum = () => {
    ui.spectrum.loading = false;
    ui.spectrum.progress = "";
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

  const refreshView = () => {
    ui.library.view = library.query({ keyword: ui.library.keyword, sort: ui.library.sort });
  };

  const actions = {
    // ---------- 曲库 ----------
    async pickFolder() {
      try {
        const res = await ctx.dialog.selectDirectory({ purpose: "选择本地音乐目录" });
        if (!res || res.canceled) return;
        const folder = (res.paths && res.paths[0]) || res.path || "";
        if (!folder) return;
        await actions.scanFolder(folder);
      } catch (error) {
        ui.library.error = error?.message || String(error);
      }
    },

    async scanFolder(folder) {
      ui.library.busy = true;
      ui.library.error = "";
      ui.library.progress = "扫描中…";
      try {
        const result = await library.scanFolder(folder, (msg) => {
          ui.library.progress = msg;
        });
        ui.library.folder = folder;
        ui.library.tracks = library.tracks;
        refreshView();
        ctx.toast?.success?.(`扫描完成：${result.total} 首`);
      } catch (error) {
        ui.library.error = error?.message || String(error);
      } finally {
        ui.library.busy = false;
        ui.library.progress = "";
      }
    },

    rescan() {
      if (ui.library.folder) return actions.scanFolder(ui.library.folder);
      return actions.pickFolder();
    },

    setKeyword(value) {
      ui.library.keyword = String(value || "");
      refreshView();
    },

    setSort(value) {
      ui.library.sort = String(value || "default");
      refreshView();
    },

    async redetectFfmpeg() {
      const path = await ffmpeg.detect(true);
      if (path) {
        ui.ffmpegPrompt.open = false;
        ctx.toast?.success?.("已找到 ffmpeg");
      } else {
        ctx.toast?.warning?.(ffmpeg.detectReason || "仍未找到 ffmpeg.exe");
      }
    },

    async copyFfmpegUrl() {
      try {
        await navigator.clipboard.writeText(FFMPEG_DOWNLOAD_URL);
        ctx.toast?.success?.("下载地址已复制");
      } catch {
        ctx.toast?.warning?.(FFMPEG_DOWNLOAD_URL);
      }
    },

    openPluginDir() {
      const dir = String(ctx.descriptor?.directory || "");
      const shell = ctx.shell || ctx.electron?.shell;
      if (shell?.openPath && dir) {
        Promise.resolve(shell.openPath(dir)).catch(() => {});
        return;
      }
      actions.copyPluginDir();
      ctx.toast?.info?.("已复制插件目录路径，请手动粘贴到资源管理器");
    },

    async copyPluginDir() {
      const dir = String(ctx.descriptor?.directory || "");
      try {
        await navigator.clipboard.writeText(dir);
        ctx.toast?.success?.("插件目录路径已复制");
      } catch {
        ctx.toast?.warning?.(dir || "拿不到插件目录");
      }
    },

    async playAt(index) {
      const list = ui.library.view;
      if (!list.length) return;
      try {
        const song = await player.play(list, index);
        ui.library.playingKey = song.id;
        // 诊断：宿主可能拒播，把真实状态告诉用户，而不是假装成功
        const snap = player.snapshot();
        if (snap.state === "error") ctx.toast?.warning?.("宿主播放失败，请查看控制台日志");
        else ctx.toast?.info?.(`播放：${song.title}`);
      } catch (error) {
        ui.library.error = error?.message || String(error);
        ctx.toast?.warning?.(error?.message || "播放失败");
      }
    },

    async inspectTrack(track) {
      ui.spectrum.open = true;
      ui.spectrum.mode = "single";
      ui.spectrum.loading = true;
      ui.spectrum.result = null;
      ui.spectrum.error = "";
      ui.spectrum.progress = "准备中…";
      try {
        await ffmpeg.detect(); // 内置解码不依赖它，只在需要时才由 analyzer 报错
        ui.spectrum.result = await analyzer.analyze(
          { path: track.path, label: track.title || track.name },
          progressTo(ui.spectrum),
        );
      } catch (error) {
        if (error?.code === "FFMPEG_MISSING") {
          ui.ffmpegPrompt.ext = track.ext || "";
          ui.ffmpegPrompt.open = true;
          ui.spectrum.open = false;
        } else {
          ui.spectrum.error = error?.message || String(error);
        }
      } finally {
        finishSpectrum();
      }
    },

    // ---------- 核验（独立目录） ----------
    async pickFolderLegacy() {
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
        await ffmpeg.detect(); // 内置解码不依赖它，只在需要时才由 analyzer 报错
        const result = await analyzer.analyze(
          { path: target.path, label: target.name },
          progressTo(ui.spectrum),
        );
        ui.spectrum.result = result;
      } catch (error) {
        if (error?.code === "FFMPEG_MISSING") {
          ui.ffmpegPrompt.ext = target.ext || "";
          ui.ffmpegPrompt.open = true;
        } else {
          ui.spectrum.error = error?.message || String(error);
        }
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
        await ffmpeg.detect(); // 内置解码不依赖它，只在需要时才由 analyzer 报错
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
        if (error?.code === "FFMPEG_MISSING") {
          const withExt = files.find((f) => f.ext && ![".flac", ".wav", ".mp3"].includes(String(f.ext).toLowerCase()));
          ui.ffmpegPrompt.ext = withExt?.ext || "";
          ui.ffmpegPrompt.open = true;
        } else {
          ui.spectrum.error = error?.message || String(error);
        }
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
    title: "本地音乐",
    icon: "tabler:wave-sine",
    order: 61,
    component: withErrorBoundary(createLibraryPage(deps), "本地音乐页"),
    sidebar: { section: "plugins", sectionTitle: "插件", order: 61 },
  });

  ctx.ui.teleport(createSpectrumDialog(deps), { id: "echo-inspector-dialog" });
  ctx.ui.teleport(createFfmpegDialog(deps), { id: "echo-ffmpeg-dialog" });

  await ffmpeg.detect();
  await library.load();
  ui.library.tracks = library.tracks;
  if (library.folders.length) ui.library.folder = library.folders[library.folders.length - 1];
  refreshView();

  // 播放状态跟随宿主：切歌/停止时更新高亮
  const syncPlaying = () => {
    const snap = player.snapshot();
    ui.library.playingKey = snap.trackId ? String(snap.trackId) : "";
  };
  if (typeof ctx.events?.onTrackChange === "function") {
    ctx.events.onTrackChange(syncPlaying);
  }
  if (typeof ctx.events?.onPlaybackStateChange === "function") {
    ctx.events.onPlaybackStateChange(syncPlaying);
  }
  syncPlaying();

  runtime = { ctx, ui, analyzer, ffmpeg, actions, library, player, refreshView };
  return runtime;
}

export async function deactivate() {
  runtime = null;
}

export function getRuntime() {
  return runtime;
}
