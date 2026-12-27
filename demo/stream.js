/**
 * 渐进式频谱分析：先算出开头一小段，剩下的边播边算。
 *
 * 为什么必须这样：整首算完要 0.3–1s，切歌时会明显停顿。
 * 而画面只需要"从现在往后 10 秒"，所以先算 11 秒就够起播，
 * 其余在后台按块补齐——分析速度远快于实时（约 8–10 倍），追得上。
 */

import { fft } from "./fft.js";

function hann(n) {
  const w = new Float32Array(n);
  for (let i = 0; i < n; i += 1) w[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1));
  return w;
}

/** 单调三次插值：平滑且不过冲 */
function pchip(p0, p1, p2, p3, t) {
  const d0 = p1 - p0;
  const d1 = p2 - p1;
  const d2 = p3 - p2;
  const slope = (a, b) => (a * b <= 0 ? 0 : (2 * a * b) / (a + b));
  const m1 = slope(d0, d1);
  const m2 = slope(d1, d2);
  const t2 = t * t;
  const t3 = t2 * t;
  const v = (2 * t3 - 3 * t2 + 1) * p1 + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2 + (t3 - t2) * m2;
  const lo = Math.min(p1, p2);
  const hi = Math.max(p1, p2);
  return v < lo ? lo : v > hi ? hi : v;
}

export function createStreamAnalyzer(mono, sampleRate, options = {}) {
  const { cols = 200, hopSec = 0.05, axis = "linear", lo = 0, hi = 20000 } = options;
  const fftSize = 2048;
  const win = hann(fftSize);
  const hop = Math.max(1, Math.round(hopSec * sampleRate));
  const duration = mono.length / sampleRate;

  const binHz = sampleRate / fftSize;
  const edges = [];
  for (let c = 0; c <= cols; c += 1) {
    const hz = axis === "log" ? Math.max(20, lo) * Math.pow(hi / Math.max(20, lo), c / cols) : lo + ((hi - lo) * c) / cols;
    edges.push(Math.round(hz / binHz));
  }

  const raw = [];        // 原始帧
  const smooth = [];     // 平滑后的帧（对外）
  const re = new Float64Array(fftSize);
  const im = new Float64Array(fftSize);
  // 5 帧加权平滑的核
  const K = [1, 2, 3, 2, 1];

  function computeRaw(index) {
    const start = index * hop;
    if (start + fftSize > mono.length) return null;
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
      row[c] = Math.max(0, Math.min(1, (db + 90) / 80));
    }
    return row;
  }

  function computeSmooth(index) {
    if (smooth[index]) return smooth[index];
    if (!raw[index]) return null;
    // 需要前后各 2 帧；不足时用现有范围，边界不会突然变亮/变暗
    const out = new Float32Array(cols);
    for (let c = 0; c < cols; c += 1) {
      let acc = 0;
      let wsum = 0;
      for (let k = -2; k <= 2; k += 1) {
        const j = index + k;
        if (j < 0 || !raw[j]) continue;
        acc += raw[j][c] * K[k + 2];
        wsum += K[k + 2];
      }
      out[c] = wsum ? acc / wsum : raw[index][c];
    }
    smooth[index] = out;
    return out;
  }

  /** 分析到 seconds 为止（含 2 帧前视，供平滑使用） */
  function ensureTo(seconds) {
    const target = Math.ceil(seconds / hopSec) + 2;
    let added = 0;
    while (raw.length < target) {
      const row = computeRaw(raw.length);
      if (!row) break;
      raw.push(row);
      added += 1;
      // 新帧补齐后，上一帧的平滑邻域才完整
      const ready = raw.length - 3;
      if (ready >= 0) computeSmooth(ready);
    }
    return added;
  }

  /** 后台续算：每次补 ms 毫秒，返回是否算完 */
  function stepBudget(budgetMs) {
    const until = performance.now() + budgetMs;
    while (raw.length * hopSec < duration && performance.now() < until) {
      ensureTo((raw.length + 8) * hopSec);
    }
    const done = raw.length * hopSec >= duration - hopSec;
    if (done) {
      for (let i = 0; i < raw.length; i += 1) computeSmooth(i);
    }
    return done;
  }

  const api = {
    cols,
    hopSec,
    duration,
    get readySeconds() {
      return Math.max(0, (smooth.length - 1) * hopSec);
    },
    get complete() {
      return raw.length * hopSec >= duration - hopSec;
    },
    ensureTo,
    stepBudget,
    /**
     * 按播放位置取 rows 行。
     * 时间用 PCHIP 分数插值（不能取整帧，否则整片曲面会一格一格跳）。
     * 超出已算范围时保持最后一帧，不会闪白。
     */
    slice(timeSec, { rows = 150, horizon = 10, out = null } = {}) {
      const grid = out && out.length === rows ? out : Array.from({ length: rows }, () => new Float32Array(cols));
      const last = smooth.length - 1;
      if (last < 0) return grid;

      for (let k = 0; k < rows; k += 1) {
        const t = timeSec + (k * horizon) / Math.max(1, rows - 1);
        const pos = Math.max(0, Math.min(last, t / hopSec));
        const i1 = Math.floor(pos);
        const f = pos - i1;
        const i0 = Math.max(0, i1 - 1);
        const i2 = Math.min(last, i1 + 1);
        const i3 = Math.min(last, i1 + 2);
        const r0 = smooth[i0], r1 = smooth[i1], r2 = smooth[i2], r3 = smooth[i3];
        const dst = grid[k];
        if (!r1) { dst.fill(0); continue; }

        for (let c = 0; c < cols; c += 1) {
          const p0 = r0 ? r0[c] : r1[c];
          const p3 = r3 ? r3[c] : r2[c];
          dst[c] = pchip(p0, r1[c], r2 ? r2[c] : r1[c], p3, f);
        }
      }
      return grid;
    },
  };
  return api;
}
