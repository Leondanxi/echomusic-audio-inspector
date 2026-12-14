/**
 * 离线出图：合成一段"音乐"→ 用真实分析管线算频谱 → 取某一时刻起 10 秒 → 渲染。
 * 数据是真实算出来的，不是手搓的形状；和页面里的逻辑完全一致。
 */
import fs from "node:fs";
import { createCanvas } from "@napi-rs/canvas";
import { drawScene } from "./render3d.js";
import { analyzeAudio, sliceGrid } from "./analyze.js";

const SR = 44100;
const SECONDS = 30;

/** 合成一段有低频、和声与镲片的音频 */
function synth() {
  const n = SR * SECONDS;
  const out = new Float32Array(n);
  const notes = [55, 82.5, 110, 73.4];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = (t * 1.7) % 1;
    const bar = Math.floor(t / 1.7) % notes.length;
    const env = Math.pow(1 - beat, 2.2);
    let v = 0;
    v += 0.34 * Math.sin(2 * Math.PI * notes[bar] * t) * (0.55 + 0.45 * env);
    v += 0.16 * Math.sin(2 * Math.PI * notes[bar] * 2 * t) * env;
    v += 0.10 * Math.sin(2 * Math.PI * (300 + 1800 * (0.5 + 0.5 * Math.sin(t * 0.7))) * t);
    if (t % (1.7 / 4) < 0.05) v += 0.22 * (Math.random() * 2 - 1);   // 镲片
    out[i] = Math.max(-1, Math.min(1, v)) * 0.9;
  }
  return out;
}

const t0 = Date.now();
const table = analyzeAudio(synth(), SR, { cols: 100, hopSec: 0.1 });
const analyzeMs = Date.now() - t0;

const grid = sliceGrid(table, 5, { rows: 100, horizon: 10 });
console.log(`分析 ${SECONDS}s 音频：${analyzeMs}ms，帧数 ${table.frames.length}，网格 ${grid.length}×${grid[0].length}`);

const W = 1280, H = 720;
const canvas = createCanvas(W, H);
const ctx = canvas.getContext("2d");
const opts = {
  width: W, height: H, grid: grid.map((r) => Array.from(r)),
  depth: 0.52, ampScale: 0.13, strips: 220, axis: true,
  padding: { left: 66, right: 96, top: 64, bottom: 74 },
  background: "#0b1620",
};

drawScene(ctx, opts);
fs.writeFileSync("demo/preview.png", canvas.toBuffer("image/png"));

const t1 = Date.now();
for (let i = 0; i < 10; i++) drawScene(ctx, opts);
console.log(`渲染单帧 ${((Date.now() - t1) / 10).toFixed(1)}ms（Node 软件渲染）`);
