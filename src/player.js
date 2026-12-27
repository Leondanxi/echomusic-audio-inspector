/**
 * 本地播放：把曲目交给**宿主播放器**，而不是在插件里塞一个 <audio>。
 *
 * 依据：
 * - 宿主 Song 的可播放判定是「hash 或 audioUrl 非空」（`tm()`），`audioUrl` 是合法字段；
 * - 本地文件路径要先用 `ctx.fs.getFileUrl()` 转成可播放 URL（宿主文档明确要求，不要走 IPC 读整首）。
 *
 * 所以有两条同时生效的路径：
 *   1. 播放前把 audioUrl 填进 Song（最直接）；
 *   2. 注册 audioSource 解析器，按 track.key 兜底返回同一个 file URL（宿主若清空 audioUrl 也能播）。
 */

/** 播放器里显示的队列名 */
export const QUEUE_TITLE = "本地音乐";

/** file URL 缓存：同一路径不重复向宿主申请 */
const urlCache = new Map();

export function trackToSong(track, audioUrl = "") {
  const m = track?.matched || null;
  return {
    id: track.key,
    hash: track.key,
    originalHash: track.key,
    title: m?.title || track.title,
    name: m?.title || track.title,
    artist: m?.artist || track.artist,
    album: m?.album || track.album,
    albumName: m?.album || track.album,
    duration: Math.round(Number(m?.duration || track.duration || 0)),
    cover: m?.cover || "",
    coverUrl: m?.coverUrl || "",
    audioUrl,
    // 自定义标记：audioSource 解析器据此认领，不依赖 hash 前缀
    source: "local-media",
    filePath: track.path,
    localTrack: true,
  };
}

export class LocalPlayer {
  constructor(ctx, library) {
    this.ctx = ctx;
    this.library = library;
    /** key → path，供解析器兜底 */
    this.paths = new Map();
  }

  async fileUrl(path) {
    if (urlCache.has(path)) return urlCache.get(path);
    const res = await this.ctx.fs.getFileUrl(path);
    if (!res?.ok || !res.url) throw new Error(res?.error?.message || "无法生成可播放地址");
    urlCache.set(path, res.url);
    return res.url;
  }

  /** 把整个列表交给宿主队列，并从第 index 首开始播 */
  async play(tracks, index = 0) {
    if (!tracks.length) throw new Error("列表为空");
    const start = Math.min(Math.max(0, index), tracks.length - 1);
    const songs = [];
    for (const track of tracks) {
      this.paths.set(track.key, track.path);
      // 只为当前播放的曲目取 URL；其余留空，由解析器在切歌时补
      const audioUrl = track === tracks[start] ? await this.fileUrl(track.path) : "";
      songs.push(trackToSong(track, audioUrl));
    }

    const player = this.ctx.player;
    if (typeof player?.replaceQueueAndPlay === "function") {
      // 第二个参数是**队列描述对象**，不是索引：
      // - requestedSong 决定从哪首开始（不传就永远从第 0 首播）
      // - title 决定播放器里显示的队列名（不传会退化成「播放队列」或上一个队列名）
      await player.replaceQueueAndPlay(songs, {
        requestedSong: songs[start],
        queueId: "queue:local-music",
        title: QUEUE_TITLE,
        subtitle: "",
        type: "manual",
        dynamic: false,
      });
    } else if (typeof player?.playTrack === "function") {
      await player.playTrack(songs[start]);
    } else {
      throw new Error("宿主没有提供播放接口");
    }
    return songs[start];
  }

  async playOne(track) {
    this.paths.set(track.key, track.path);
    const audioUrl = await this.fileUrl(track.path);
    const song = trackToSong(track, audioUrl);
    const player = this.ctx.player;
    if (typeof player?.playTrack === "function") await player.playTrack(song);
    else await this.play([track], 0);
    return song;
  }

  /** 解析器兜底：宿主任何阶段问到本地曲目都能拿到地址 */
  registerSource() {
    const audioSource = this.ctx.player?.audioSource;
    if (!audioSource?.register) return false;
    audioSource.register({
      id: "echo-local-media",
      position: "before-catalog",
      order: 10,
      match: ({ track }) => Boolean(track?.localTrack || this.paths.has(track?.hash)),
      resolve: async ({ track }) => {
        const path = track?.filePath || this.paths.get(track?.hash);
        if (!path) return null;
        const url = await this.fileUrl(path);
        return { url, urls: [url] };
      },
    });
    return true;
  }

  /** 播放状态快照，用于页面高亮与诊断 */
  snapshot() {
    const player = this.ctx.player;
    return {
      trackId: player?.currentTrackId?.value ?? player?.currentTrackId ?? "",
      isPlaying: Boolean(player?.isPlaying?.value ?? player?.isPlaying),
      state: player?.playbackState?.value ?? player?.playbackState ?? "",
      currentTime: Number(player?.currentTime?.value ?? player?.currentTime ?? 0),
      duration: Number(player?.duration?.value ?? player?.duration ?? 0),
    };
  }
}
