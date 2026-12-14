/**
 * 校验插值是否越界：随机尖峰数据上，比较 Catmull-Rom 与 PCHIP 的过冲幅度。
 */
import { analyzeAudio, sliceGrid } from "./analyze.js";

const SR = 8000, SEC = 4, n = SR * SEC;
const mono = new Float32Array(n);
for (let i = 0; i < n; i++) {
  const t = i / SR;
  // 稀疏尖峰 + 静音，最容易激发过冲
  mono[i] = t % 0.5 < 0.01 ? 0.9 : 0.02 * Math.sin(2 * Math.PI * 440 * t);
}
const table = analyzeAudio(mono, SR, { cols: 50, hopSec: 0.1 });

// 逐点检查：切片值是否落在其时间邻帧的取值范围之外（越界 = 过冲）
function overshoot(gridFn) {
  let worst = 0;
  for (let t = 0.2; t < 2.5; t += 0.02) {
    const grid = gridFn(t);
    for (let k = 0; k < grid.length; k++) {
      const tt = t + (k * 10) / (grid.length - 1);
      const pos = tt / table.hopSec;
      const i1 = Math.min(table.frames.length - 1, Math.max(0, Math.floor(pos)));
      const i2 = Math.min(table.frames.length - 1, i1 + 1);
      for (let c = 0; c < grid[k].length; c++) {
        const lo = Math.min(table.frames[i1][c], table.frames[i2][c]);
        const hi = Math.max(table.frames[i1][c], table.frames[i2][c]);
        worst = Math.max(worst, Math.max(0, grid[k][c] - hi), Math.max(0, lo - grid[k][c]));
      }
    }
  }
  return worst;
}

const pchipWorst = overshoot((t) => sliceGrid(table, t, { rows: 50, horizon: 10 }));
console.log(`PCHIP 时间插值越界量：${pchipWorst.toFixed(6)}（0 表示不过冲）`);
