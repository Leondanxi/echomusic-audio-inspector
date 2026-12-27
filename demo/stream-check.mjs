/** 验证渐进分析：首段耗时、后台补齐、越界不崩 */
import { createStreamAnalyzer } from "./stream.js";

const SR = 44100, SEC = 120, n = SR * SEC;
const mono = new Float32Array(n);
for (let i = 0; i < n; i++) {
  const t = i / SR;
  const beat = (t * 1.8) % 1;
  mono[i] = 0.4 * Math.sin(2 * Math.PI * 110 * t) * (1 - beat) + 0.05 * Math.sin(2 * Math.PI * 3000 * t);
}

const t0 = Date.now();
const a = createStreamAnalyzer(mono, SR, { cols: 200, hopSec: 0.05, axis: "linear" });
a.ensureTo(11);
const first = Date.now() - t0;
console.log(`首段 11s：${first}ms，就绪 ${a.readySeconds.toFixed(1)}s`);

const grid = a.slice(0, { rows: 150, horizon: 10 });
let ok = true;
for (const row of grid) for (const v of row) if (!Number.isFinite(v) || v < 0 || v > 1) ok = false;
console.log(`t=0 切片：${grid.length}×${grid[0].length}，数值合法 ${ok}`);

const t1 = Date.now();
let guard = 0;
while (!a.complete && guard++ < 5000) a.stepBudget(6);
const rest = Date.now() - t1;
console.log(`后台补齐 ${SEC}s：${rest}ms（分 ${guard} 块），完成 ${a.complete}`);

const edge = a.slice(SEC - 0.3, { rows: 150, horizon: 10 });
const edgeOk = edge.every((r) => Array.from(r).every((v) => Number.isFinite(v)));
console.log(`末尾切片：数值合法 ${edgeOk}`);
