/**
 * 抖动度量：用稳态音（幅度恒定）分析，理想情况下每帧频谱应完全相同。
 * 逐列统计随时间的变化幅度，就是画面"细抖"的来源。
 */
import { analyzeAudio } from "./analyze.js";

const SR = 44100, SEC = 6, n = SR * SEC;
const mono = new Float32Array(n);
for (let i = 0; i < n; i++) mono[i] = 0.45 * Math.sin(2 * Math.PI * 440 * i / SR);

const table = analyzeAudio(mono, SR, { cols: 100, hopSec: 0.1 });

// 只取中段，避开首尾边界
const frames = table.frames.slice(20, 40);
let maxDev = 0, sumDev = 0, count = 0;
for (let c = 0; c < 100; c++) {
  const vals = frames.map((f) => f[c]);
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  for (const v of vals) { const d = Math.abs(v - mean); maxDev = Math.max(maxDev, d); sumDev += d; count++; }
}
console.log(`稳态音逐帧波动：最大 ${maxDev.toFixed(4)}，平均 ${(sumDev / count).toFixed(4)}（越小越稳）`);
