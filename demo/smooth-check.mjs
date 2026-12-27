import { analyzeAudio, sliceGrid } from "./demo/analyze.js";

const SR = 22050, SEC = 6;
const n = SR * SEC;
const mono = new Float32Array(n);
for (let i = 0; i < n; i++) {
  const t = i / SR;
  const beat = (t * 2) % 1;
  mono[i] = 0.4 * Math.sin(2 * Math.PI * 220 * t) * (1 - beat) + 0.05 * (Math.random() * 2 - 1);
}

const table = analyzeAudio(mono, SR, { cols: 50, hopSec: 0.1 });
const rows = 50, cols = 50;

// 两种取法逐帧比较：整数取整（旧） vs 分数插值（新）
function rounded(t) {
  const g = [];
  for (let k = 0; k < rows; k++) {
    const tt = t + (k * 10) / (rows - 1);
    const idx = Math.max(0, Math.min(table.frames.length - 1, Math.round(tt / table.hopSec)));
    g.push(Array.from(table.frames[idx]));
  }
  return g;
}

let prevA = null, prevB = null;
let worstA = 0, worstB = 0, jumpsA = 0;
const step = 0.004; // 250fps 的推进步长
for (let t = 0.5; t < 2.5; t += step) {
  const a = rounded(t);
  const b = sliceGrid(table, t, { rows, horizon: 10 });

  const delta = (g1, g2) => {
    let m = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) m = Math.max(m, Math.abs(g1[r][c] - g2[r][c]));
    return m;
  };
  if (prevA) { const d = delta(a, prevA); worstA = Math.max(worstA, d); if (d > 0.15) jumpsA++; }
  if (prevB) worstB = Math.max(worstB, delta(b, prevB));
  prevA = a; prevB = b;
}

console.log(`整数取整：最大单帧跳变 ${worstA.toFixed(3)}，明显跳变次数 ${jumpsA}`);
console.log(`分数插值：最大单帧跳变 ${worstB.toFixed(3)}`);
console.log(worstB < worstA / 4 ? "→ 平滑度显著改善" : "→ 改善有限，需要检查");
