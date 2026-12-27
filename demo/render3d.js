/**
 * 3D 频谱曲面渲染核心（Canvas2D，浏览器与 Node 共用）。
 *
 * 几何：
 *   原点在画面左下角；x = 频率（对数 20Hz→20kHz，100 格）；
 *   z = 频响强度（同时决定颜色）；y = 时间，0s（现在）在近处，+10s 在深处。
 *
 * 时间轴是**未来**：数据来自 forecast.js 的外推。播放推进时"未来"不断变成"现在"，
 * 所以整张曲面朝观众方向流动，10 秒后的部分在深处淡到 30%。
 *
 * 平滑：数据是 50×50 的粗网格，绘制时两个方向都用 Catmull-Rom 曲线重采样，
 * 所以曲面处处连续可导，看不到折点，也不需要任何网格线。
 */

/** 强度 → 颜色：深蓝 → 青 → 绿 → 黄 → 白 */
export function colorOf(level) {
  const t = Math.max(0, Math.min(1, level));
  const stops = [
    [0.0, [18, 30, 56]],
    [0.16, [22, 78, 124]],
    [0.34, [20, 146, 152]],
    [0.54, [44, 194, 132]],
    [0.74, [188, 206, 82]],
    [0.88, [238, 202, 92]],
    [1.0, [255, 248, 238]],
  ];
  for (let i = 1; i < stops.length; i += 1) {
    const [p1, c1] = stops[i];
    const [p0, c0] = stops[i - 1];
    if (t <= p1) {
      const k = (t - p0) / (p1 - p0 || 1);
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * k),
        Math.round(c0[1] + (c1[1] - c0[1]) * k),
        Math.round(c0[2] + (c1[2] - c0[2]) * k),
      ];
    }
  }
  return stops[stops.length - 1][1];
}

function parseColor(input) {
  if (!input || typeof input !== "string") return null;
  const hex = input.trim().replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}

/** 频率 → 横向 0..1（线性刻度，0–20kHz） */
export function freqToU(hz, lo = 0, hi = 20000) {
  return Math.max(0, Math.min(1, (hz - lo) / (hi - lo)));
}

/**
 * 绘制曲面。
 *
 * grid[row][col]：row 0 = 现在(0s)，最后一行为 +10s；col 0..cols-1 覆盖 20Hz–20kHz。
 */
export function drawScene(ctx, opts) {
  const {
    width,
    height,
    grid,
    depth = 0.6,
    ampScale = 0.17,
    angle = 60,
    padding = { left: 66, right: 78, top: 48, bottom: 74 },
    background = "#0b1620",
    axis = true,
    strips = 220,
    freqTicks = [0, 2000, 4000, 6000, 8000, 10000, 12000, 16000, 20000],
  } = opts;

  const cosA = Math.cos((angle * Math.PI) / 180);
  const sinA = Math.sin((angle * Math.PI) / 180);

  // 自动适配：按投影包围盒反推平面尺寸，任何参数都不会把曲面顶出画面
  const availW = width - padding.left - padding.right;
  const availH = height - padding.top - padding.bottom;
  const plotW = availW / (1 + depth * cosA);
  const plotH = availH / (depth * sinA * 1.35 + ampScale);
  const depthX = plotW * depth * cosA;
  const depthY = plotH * depth * sinA * 1.35;

  const originX = padding.left;
  const originY = height - padding.bottom;

  // ty=0 → 现在（近处）；ty=1 → +10s（深处）
  const px = (u, ty) => originX + plotW * u + depthX * ty;
  const py = (u, ty, amp) => originY - depthY * ty - plotH * ampScale * amp;

  const bg = parseColor(background) || [11, 22, 32];
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
  }

  const rows = grid.length;
  const cols = grid[0]?.length || 0;
  if (!rows || !cols) return;

  // 横向细分数：把 50 个采样点拟合成连续曲线
  const SUBS = 4;
  const NPTS = (cols - 1) * SUBS + 1;

  const mix = (v, alpha) => Math.round(bg[0] * (1 - alpha) + v * alpha);

  // 每条带向下（更近处）多盖约 1.2px，遮住条带之间的接缝，
  // 否则 200 条带会在画面上留下细密横纹。
  // 不再靠 alpha 叠层表现远近（那会让相邻带的边界显影），
  // 改为把颜色朝背景"雾化"，整张曲面不透明填充。
  // 但抗锯齿会在相邻带之间留下 1px 的暗缝，所以每条带向近处多盖 0.8px。
  const overlap = 0.8 / Math.max(1, depthY);

  // 从深处往近处画，遮挡与混合顺序才对
  for (let s = strips - 1; s >= 0; s -= 1) {
    const tA = s / strips;         // 0 = 现在
    const tB = (s + 1) / strips;
    // 行 0（现在）就在近处；行末（+10s）在深处。
    // 之前这里写成 1 - t，把"现在"画到了最深处，导致流动方向看起来是反的。
    const tyA = tA;
    const tyB = Math.min(1, tB + overlap);

    const rowA = resampleRow(grid, tA, NPTS);
    const rowB = resampleRow(grid, tB, NPTS);

    // 现在 100%，+10s 处 30%（用雾化表达，而不是透明度）
    const fog = 0.3 + 0.7 * (1 - tyA);

    ctx.beginPath();
    for (let i = 0; i < NPTS; i += 1) {
      const u = i / (NPTS - 1);
      if (i === 0) ctx.moveTo(px(u, tyA), py(u, tyA, rowA[i]));
      else ctx.lineTo(px(u, tyA), py(u, tyA, rowA[i]));
    }
    for (let i = NPTS - 1; i >= 0; i -= 1) {
      const u = i / (NPTS - 1);
      ctx.lineTo(px(u, tyB), py(u, tyB, rowB[i]));
    }
    ctx.closePath();

    // 横向渐变：色标取整行的频响，横向因此没有格子感
    const g = ctx.createLinearGradient(px(0, tyA), 0, px(1, tyA), 0);
    const stops = 48;
    for (let k = 0; k <= stops; k += 1) {
      const u = k / stops;
      const idx = Math.min(NPTS - 1, Math.round(u * (NPTS - 1)));
      const [R, G, B] = colorOf((rowA[idx] + rowB[idx]) / 2);
      g.addColorStop(u, `rgb(${mix(R, fog)}, ${mix(G, fog)}, ${mix(B, fog)})`);
    }
    const [LR, LG, LB] = colorOf((rowA[NPTS - 1] + rowB[NPTS - 1]) / 2);
    g.addColorStop(1, `rgb(${mix(LR, fog)}, ${mix(LG, fog)}, ${mix(LB, fog)})`);

    ctx.fillStyle = g;
    ctx.fill();
  }

  // 现在（0s）的高亮频响线
  const nowRow = resampleRow(grid, 0, NPTS);
  ctx.beginPath();
  ctx.strokeStyle = "rgba(130, 244, 255, 0.95)";
  ctx.lineWidth = 1.7;
  for (let i = 0; i < NPTS; i += 1) {
    const u = i / (NPTS - 1);
    if (i === 0) ctx.moveTo(px(u, 0), py(u, 0, nowRow[i]));
    else ctx.lineTo(px(u, 0), py(u, 0, nowRow[i]));
  }
  ctx.stroke();

  if (axis) drawAxis(ctx, { originX, originY, plotW, depthX, depthY, freqTicks });
}

function drawAxis(ctx, { originX, originY, plotW, depthX, depthY, freqTicks }) {
  ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillStyle = "rgba(150, 190, 220, 0.5)";
  ctx.textAlign = "center";
  for (const hz of freqTicks) {
    const x = originX + plotW * freqToU(hz);
    ctx.fillText(hz >= 1000 ? `${hz / 1000}k` : String(hz), x, originY + 16);
  }
  ctx.fillText("Hz", originX + plotW / 2, originY + 34);

  ctx.textAlign = "left";
  for (let i = 0; i <= 5; i += 1) {
    const ty = i / 5;
    const label = i === 0 ? "现在" : `+${(ty * 10).toFixed(0)}s`;
    const x = originX + plotW + depthX * ty + 8;
    const y = originY - depthY * ty + 4;
    const w = ctx.measureText(label).width;
    ctx.fillStyle = "rgba(11, 22, 32, 0.75)";
    ctx.fillRect(x - 3, y - 11, w + 6, 14);
    ctx.fillStyle = "rgba(150, 190, 220, 0.5)";
    ctx.fillText(label, x, y);
  }
}

/**
 * 单调三次插值（PCHIP）。
 *
 * 原来用 Catmull-Rom，它在峰谷会过冲 —— 视觉上就是"谱线上下方随机冒出的鼓包"，
 * 播放时表现为抖动。PCHIP 把结果限制在相邻两点之间，光滑但不越界。
 */
function cr(p0, p1, p2, p3, t) {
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
  const v = h00 * p1 + h10 * m1 + h01 * p2 + h11 * m2;
  // 兜底夹紧：浮点误差也不该让曲面穿出数据范围
  const lo = Math.min(p1, p2);
  const hi = Math.max(p1, p2);
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * 取时间参数 t 处的一行，并沿频率方向重采样到 npts 点。
 * 两个方向都用 Catmull-Rom，所以曲面不会出现折线。
 */
function resampleRow(grid, t, npts) {
  const rows = grid.length;
  const cols = grid[0].length;
  const pos = Math.max(0, Math.min(1, t)) * (rows - 1);
  const i1 = Math.floor(pos);
  const f = pos - i1;
  const i0 = Math.max(0, i1 - 1);
  const i2 = Math.min(rows - 1, i1 + 1);
  const i3 = Math.min(rows - 1, i1 + 2);
  const r0 = grid[i0], r1 = grid[i1], r2 = grid[i2], r3 = grid[i3];

  const out = new Array(npts);
  if (npts === cols) {
    for (let c = 0; c < cols; c += 1) out[c] = cr(r0[c], r1[c], r2[c], r3[c], f);
    return out;
  }
  const scale = (cols - 1) / (npts - 1);
  for (let i = 0; i < npts; i += 1) {
    const posX = i * scale;
    const c1 = Math.floor(posX);
    const fx = posX - c1;
    const c0 = Math.max(0, c1 - 1);
    const c2 = Math.min(cols - 1, c1 + 1);
    const c3 = Math.min(cols - 1, c1 + 2);
    // 先沿时间插值出四个参考点，再沿频率插值
    const a = cr(r0[c0], r1[c0], r2[c0], r3[c0], f);
    const b = cr(r0[c1], r1[c1], r2[c1], r3[c1], f);
    const c = cr(r0[c2], r1[c2], r2[c2], r3[c2], f);
    const d = cr(r0[c3], r1[c3], r2[c3], r3[c3], f);
    out[i] = cr(a, b, c, d, fx);
  }
  return out;
}
