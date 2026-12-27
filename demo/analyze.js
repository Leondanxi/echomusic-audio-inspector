/**
 * 离线分析：把整段音频算成「时间 → 各频段强度」的二维表。
 *
 * 因为本地文件能提前解码，任意未来时刻的频谱都是确定的，不需要预测。
 * 播放时只要按当前播放位置去查表即可。
 */

import { fft } from "./fft.js";

const DEFAULT = { cols: 50, hopSec: 0.1, windowSec: 0.35, lo: 0, hi: 20000, axis: "linear" };

/** Hann 窗 */
function hann(n) {
  const w = new Float32Array(n);
  for (let i = 0; i < n; i += 1) w[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1));
  return w;
}

/**
 * @param mono   单声道 Float32Array
 * @param sampleRate
 * @returns { frames: Float32Array[](每帧 cols 个 0..1), hopSec, duration }
 */
export function analyzeAudio(mono, sampleRate, options = {}) {
  const { cols, hopSec, windowSec, lo, hi, axis } = { ...DEFAULT, ...options };
  const fftSize = 2048;
  const win = hann(fftSize);
  const hop = Math.max(1, Math.round(hopSec * sampleRate));
  const consecutive = Math.round((windowSec * sampleRate) / hop) || 1;

  // 频段边界 → FFT bin。
  // 线性轴：每格等宽（0–20k 分 100 格，每格 200Hz）；
  // 对数轴保留为可选，低频会占更多横向空间。
  const binHz = sampleRate / fftSize;
  const edges = [];
  for (let c = 0; c <= cols; c += 1) {
    const hz = axis === "log" ? lo * Math.pow(hi / lo, c / cols) : lo + ((hi - lo) * c) / cols;
    edges.push(Math.round(hz / binHz));
  }

  const frames = [];
  const re = new Float64Array(fftSize);
  const im = new Float64Array(fftSize);

  for (let start = 0; start + fftSize <= mono.length; start += hop) {
    re.fill(0);
    im.fill(0);
    for (let i = 0; i < fftSize; i += 1) re[i] = mono[start + i] * win[i];
    fft(re, im);

    const row = new Float32Array(cols);
    for (let c = 0; c < cols; c += 1) {
      let peak = 0;
      const from = Math.max(1, edges[c]);
      const to = Math.max(from, Math.min(fftSize / 2 - 1, edges[c + 1]));
      for (let b = from; b <= to; b += 1) {
        const mag = Math.hypot(re[b], im[b]) / (fftSize / 2);
        if (mag > peak) peak = mag;
      }
      const db = 20 * Math.log10(peak + 1e-9);
      // -90dB..-10dB → 0..1
      row[c] = Math.max(0, Math.min(1, (db + 90) / 80));
    }
    frames.push(row);
  }

  // 时间方向做宽一些的平滑（5 帧，约 0.5 秒）。
  // 稳态音在不同帧上的 FFT 幅度本来就会来回跳，这是"高频抖动"的主要来源；
  // 只有 3 帧平滑压不住，画面就会一直在细抖。
  const K = [1, 2, 3, 2, 1];
  const sum = 9;
  const smoothed = frames.map((row) => Float32Array.from(row));
  for (let i = 0; i < frames.length; i += 1) {
    const out = smoothed[i];
    for (let c = 0; c < cols; c += 1) {
      let acc = 0;
      for (let k = -2; k <= 2; k += 1) {
        const j = Math.min(frames.length - 1, Math.max(0, i + k));
        acc += frames[j][c] * K[k + 2];
      }
      out[c] = acc / sum;
    }
  }
  frames.length = 0;
  frames.push(...smoothed);

  return { frames, hopSec, duration: mono.length / sampleRate, consecutive };
}

/**
 * 单调三次插值（PCHIP / Fritsch–Carlson）。
 *
 * 为什么不用 Catmull-Rom：CR 在峰谷处会过冲，等于凭空造出"谱线上方/下方的小鼓包"，
 * 播放时就表现为随机抖动。PCHIP 保证结果落在相邻两点之间，既光滑又不越界。
 */
function pchip4(p0, p1, p2, p3, t) {
  const d0 = p1 - p0;
  const d1 = p2 - p1;
  const d2 = p3 - p2;
  const slope = (a, b) => (a * b <= 0 ? 0 : (2 * a * b) / (a + b));
  const m1 = slope(d0, d1);
  const m2 = slope(d1, d2);
  const t2 = t * t;
  const t3 = t2 * t;
  const h00 = 2 * t3 - 3 * t2 + 1;
  const h10 = t3 - 2 * t2 + t;
  const h01 = -2 * t3 + 3 * t2;
  const h11 = t3 - t2;
  return h00 * p1 + h10 * m1 + h01 * p2 + h11 * m2;
}

/**
 * 按播放位置取 [t, t+10s] 的网格。
 *
 * 关键：时间必须做**分数采样**。如果按 round(t/hop) 取整帧，
 * 每一行会在各自的时刻"跳"一格，整张曲面看起来就在一格一格地抖（果冻效应）。
 * 这里用 Catmull-Rom 在相邻 4 帧之间插值，行与列的位移都连续。
 *
 * 传入 out 复用数组，避免每帧分配 50×50 造成 GC 抖动。
 */
export function sliceGrid(table, timeSec, { rows = 50, horizon = 10, out = null } = {}) {
  const { frames, hopSec } = table;
  const cols = frames[0]?.length || 0;
  const grid = out || Array.from({ length: rows }, () => new Float32Array(cols));

  for (let k = 0; k < rows; k += 1) {
    const t = timeSec + (k * horizon) / Math.max(1, rows - 1);
    const pos = t / hopSec;                 // 连续位置，不做取整
    const i1 = Math.floor(pos);
    const frac = pos - i1;
    const i0 = Math.max(0, i1 - 1);
    const i2 = Math.min(frames.length - 1, i1 + 1);
    const i3 = Math.min(frames.length - 1, i1 + 2);
    const f0 = frames[Math.min(frames.length - 1, Math.max(0, i0))];
    const f1 = frames[Math.min(frames.length - 1, Math.max(0, i1))];
    const f2 = frames[Math.min(frames.length - 1, Math.max(0, i2))];
    const f3 = frames[i3];

    const row = grid[k];
    for (let c = 0; c < cols; c += 1) {
      // PCHIP：时间上光滑，且不会冲出相邻两帧的取值范围
      const v = pchip4(f0[c], f1[c], f2[c], f3[c], frac);
      row[c] = v < 0 ? 0 : v > 1 ? 1 : v;
    }
  }
  return grid;
}
