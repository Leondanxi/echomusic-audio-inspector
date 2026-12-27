/**
 * 本地曲库：扫描目录、读标签、持久化索引。
 *
 * 只做"读"：读文件列表、读标签，索引存在插件私有存储里。
 * 不写用户的音乐目录，不修改文件。
 */

import { isSupported, parse } from "tiny-pinyin";

/**
 * 拼音索引：全拼 + 首字母。
 * 用来让「dayu」能搜到《大鱼》——中文检索只按字面匹配是不够的。
 */
export function pinyinOf(text) {
  const raw = String(text || "");
  if (!raw || !isSupported || !isSupported()) return { full: "", abbr: "" };
  try {
    const parts = parse(raw).filter((p) => p && p.target);
    const full = parts.map((p) => String(p.target).toLowerCase()).join("");
    const abbr = parts.map((p) => String(p.target)[0].toLowerCase()).join("");
    return { full, abbr };
  } catch {
    return { full: "", abbr: "" };
  }
}

/** 检索用的一整串：标题/歌手/专辑（含在线匹配结果）+ 各自的全拼与首字母 */
function searchTextOf(track) {
  const m = track.matched || {};
  const fields = [track.title, track.artist, track.album, track.name, m.title, m.artist, m.album].filter(Boolean);
  const extra = [];
  for (const f of fields) {
    const py = pinyinOf(f);
    if (py.full) extra.push(py.full);
    if (py.abbr) extra.push(py.abbr);
  }
  return `${fields.join(" ")} ${extra.join(" ")}`.toLowerCase();
}

/** 路径 → 稳定的曲目 id；同一路径永远得到同一个 id */
export function trackKey(filePath) {
  let h = 0x811c9dc5;
  const s = String(filePath || "").toLowerCase();
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `local:${(h >>> 0).toString(36)}`;
}

const AUDIO_EXT = /\.(flac|wav|mp3|m4a|aac|ogg|opus|ape|wma|aiff?)$/i;

function baseName(p) {
  const parts = String(p).split(/[\\/]/);
  return parts[parts.length - 1] || p;
}

function stripExt(name) {
  return name.replace(/\.[^.]+$/, "");
}

/** 从「歌手 - 标题」这类文件名里猜，标签缺失时兜底 */
function guessFromName(name) {
  const base = stripExt(name);
  const m = base.match(/^\s*(.+?)\s+[-–—]\s+(.+?)\s*$/);
  if (m) return { artist: m[1].trim(), title: m[2].trim() };
  return { artist: "", title: base };
}

export class Library {
  constructor(ctx) {
    this.ctx = ctx;
    this.folders = [];
    this.tracks = [];
    this.byKey = new Map();
  }

  async load() {
    try {
      const saved = await this.ctx.storage.get("library.v1");
      if (saved && Array.isArray(saved.tracks)) {
        this.folders = Array.isArray(saved.folders) ? saved.folders : [];
        this.tracks = saved.tracks;
        // 老索引没有拼音字段：补一次，避免升级后搜索退化
        for (const t of this.tracks) if (!t.search) t.search = searchTextOf(t);
        this.reindex();
      }
    } catch (error) {
      console.warn("[echo-inspector] 读取曲库失败", error?.message || error);
    }
    return this.tracks;
  }

  async save() {
    try {
      await this.ctx.storage.set("library.v1", { folders: this.folders, tracks: this.tracks });
    } catch (error) {
      console.warn("[echo-inspector] 保存曲库失败", error?.message || error);
    }
  }

  reindex() {
    this.byKey = new Map(this.tracks.map((t) => [t.key, t]));
  }

  get(key) {
    return this.byKey.get(key) || null;
  }

  /** 写入在线匹配结果（歌手/专辑/封面/歌词），并刷新检索串与索引 */
  setMatched(key, matched) {
    const track = this.byKey.get(key);
    if (!track) return null;
    track.matched = matched || null;
    track.search = searchTextOf(track);
    return track;
  }

  /** 扫描一个目录并合并进曲库；返回本次新增/更新数量 */
  async scanFolder(folderPath, onProgress) {
    const res = await this.ctx.fs.listFiles(folderPath, {
      recursive: true,
      maxDepth: 8,
      kinds: ["audio"],
      limit: 5000,
    });
    const files = (res?.files || []).filter((f) => {
      const p = f.path || f.relativePath || "";
      return p && AUDIO_EXT.test(p);
    });

    const tracks = [];
    const total = files.length;
    let done = 0;
    // 重新扫描时保留之前已经在线匹配好的歌手/专辑/封面/歌词
    const previousMatched = new Map(this.tracks.map((t) => [t.key, t.matched || null]));
    // 并发读标签：宿主每个文件一次 IPC，串行会明显拖慢
    const queue = [...files];
    const worker = async () => {
      while (queue.length) {
        const file = queue.shift();
        const path = file.path || file.relativePath;
        const name = baseName(path);
        let meta = null;
        try {
          meta = await this.ctx.fs.readAudioMetadata(path);
        } catch {
          meta = null;
        }
        const guess = guessFromName(name);
        const key = trackKey(path);
        tracks.push({
          key,
          path,
          name,
          title: meta?.title || guess.title || name,
          artist: meta?.artist || guess.artist || "",
          album: meta?.album || "",
          year: meta?.year || 0,
          trackNo: meta?.track || 0,
          genre: meta?.genre || "",
          duration: Number(meta?.duration || 0),
          size: Number(file.size || 0),
          ext: (name.match(/(\.[^.]+)$/)?.[1] || "").toLowerCase(),
          folder: path.replace(/[\\/][^\\/]+$/, ""),
          hasTag: Boolean(meta?.title || meta?.artist),
          matched: previousMatched.get(key) || null,
        });
        done += 1;
        if (onProgress && (done % 10 === 0 || done === total)) onProgress(`读取标签 ${done}/${total}`);
      }
    };
    await Promise.all(Array.from({ length: Math.min(6, Math.max(1, total)) }, worker));

    if (!this.folders.includes(folderPath)) this.folders.push(folderPath);
    for (const t of tracks) t.search = searchTextOf(t);
    this.tracks = tracks; // 单目录模式：这次扫描的就是全部曲库
    this.reindex();
    await this.save();
    return { total: tracks.length, folder: folderPath };
  }

  /** 搜索 + 排序（默认专辑/曲序，其次标题） */
  query({ keyword = "", sort = "default" } = {}) {
    const kw = String(keyword || "").trim().toLowerCase();
    let list = this.tracks;
    if (kw) {
      // 键盘输入可能带空格（"da yu"），统一去掉再比
      const compact = kw.replace(/\s+/g, "");
      list = list.filter((t) => {
        const hay = t.search || searchTextOf(t);
        return hay.includes(kw) || (compact && hay.replace(/\s+/g, "").includes(compact));
      });
    }
    const collator = new Intl.Collator("zh-Hans-CN", { numeric: true, sensitivity: "base" });
    const sorted = [...list];
    if (sort === "title") sorted.sort((a, b) => collator.compare(a.title, b.title));
    else if (sort === "artist") sorted.sort((a, b) => collator.compare(a.artist, b.artist) || collator.compare(a.title, b.title));
    else if (sort === "duration") sorted.sort((a, b) => b.duration - a.duration);
    else if (sort === "size") sorted.sort((a, b) => b.size - a.size);
    else
      sorted.sort(
        (a, b) =>
          collator.compare(a.album, b.album) ||
          (a.trackNo || 0) - (b.trackNo || 0) ||
          collator.compare(a.title, b.title),
      );
    return sorted;
  }
}
