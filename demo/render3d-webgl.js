/**
 * 3D 频谱曲面 — WebGL2 渲染器（纹理驱动）。
 *
 * 为什么换 WebGL：Canvas2D 只能按 2px 条带填充，数据一动条带边界扫过曲面就显得"游"。
 * WebGL 一张连续网格一次画完，且 GPU 的线性过滤天然是双线性插值——平滑且绝不过冲。
 *
 * 数据流：每帧只把 100×100 的频谱网格传成纹理，几何与投影都在着色器里算，
 * JS 侧每帧只有 10k 个浮点上传，60fps 无压力。
 */

const VS = `#version 300 es
precision highp float;
in vec2 aGrid;              // u = 频率 0..1，v = 时间 0..1（0 = 现在）
uniform sampler2D uSpec;
uniform vec4 uPlot;         // plotW, plotH, depthX, depthY
uniform vec4 uOrigin;       // originX, originY, width, height
uniform vec2 uAmp;          // ampScale, subdiv 无关
out vec3 vColor;

vec3 ramp(float t) {
  vec3 c0 = vec3(0.071, 0.118, 0.220);
  vec3 c1 = vec3(0.086, 0.306, 0.486);
  vec3 c2 = vec3(0.078, 0.573, 0.596);
  vec3 c3 = vec3(0.173, 0.761, 0.518);
  vec3 c4 = vec3(0.737, 0.808, 0.322);
  vec3 c5 = vec3(0.933, 0.792, 0.361);
  vec3 c6 = vec3(1.000, 0.973, 0.933);
  t = clamp(t, 0.0, 1.0);
  if (t < 0.16) return mix(c0, c1, t / 0.16);
  if (t < 0.34) return mix(c1, c2, (t - 0.16) / 0.18);
  if (t < 0.54) return mix(c2, c3, (t - 0.34) / 0.20);
  if (t < 0.74) return mix(c3, c4, (t - 0.54) / 0.20);
  if (t < 0.88) return mix(c4, c5, (t - 0.74) / 0.14);
  return mix(c5, c6, (t - 0.88) / 0.12);
}

void main() {
  float amp = texture(uSpec, vec2(aGrid.x, aGrid.y)).r;
  float plotW = uPlot.x, plotH = uPlot.y, depthX = uPlot.z, depthY = uPlot.w;
  float originX = uOrigin.x, originY = uOrigin.y, W = uOrigin.z, H = uOrigin.w;

  float x = originX + plotW * aGrid.x + depthX * aGrid.y;
  float y = originY - depthY * aGrid.y - plotH * uAmp.x * amp;

  // 雾化：现在 100%，+10s 30%
  float fog = 0.3 + 0.7 * (1.0 - aGrid.y);
  vColor = ramp(amp) * fog + vec3(0.043, 0.086, 0.125) * (1.0 - fog);

  gl_Position = vec4((x / W) * 2.0 - 1.0, 1.0 - (y / H) * 2.0, 0.0, 1.0);
}`;

const FS = `#version 300 es
precision highp float;
in vec3 vColor;
out vec4 outColor;
void main() {
  outColor = vec4(vColor, 1.0);
}`;

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error(`着色器编译失败: ${gl.getShaderInfoLog(sh)}`);
  }
  return sh;
}

export function createGLRenderer(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
  if (!gl) return null;

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VS));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`着色器链接失败: ${gl.getProgramInfoLog(program)}`);
  }
  gl.useProgram(program);

  const uSpec = gl.getUniformLocation(program, "uSpec");
  const uPlot = gl.getUniformLocation(program, "uPlot");
  const uOrigin = gl.getUniformLocation(program, "uOrigin");
  const uAmp = gl.getUniformLocation(program, "uAmp");
  const aGrid = gl.getAttribLocation(program, "aGrid");

  // ---- 静态网格（u,v）与索引，只建一次 ----
  let meshCols = 0;
  let meshRows = 0;
  let vbo = null;
  let ibo = null;
  let indexCount = 0;

  function ensureMesh(cols, rows) {
    if (cols === meshCols && rows === meshRows) return;
    meshCols = cols;
    meshRows = rows;

    const verts = new Float32Array(cols * rows * 2);
    let p = 0;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        verts[p++] = c / (cols - 1);
        verts[p++] = r / (rows - 1);
      }
    }
    const idx = new Uint32Array((cols - 1) * (rows - 1) * 6);
    let q = 0;
    for (let r = 0; r < rows - 1; r += 1) {
      for (let c = 0; c < cols - 1; c += 1) {
        const a = r * cols + c;
        const b = a + 1;
        const d = a + cols;
        const e = d + 1;
        // 行号大 = 远，先画远的
        idx[q++] = a; idx[q++] = d; idx[q++] = b;
        idx[q++] = b; idx[q++] = d; idx[q++] = e;
      }
    }
    indexCount = q;

    if (!vbo) vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    if (!ibo) ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  }

  // ---- 频谱纹理：100×100 单通道浮点 ----
  let texture = null;
  let texRows = 0;
  let texCols = 0;
  let texData = null;

  function ensureTexture(rows, cols) {
    if (rows === texRows && cols === texCols) return;
    texRows = rows;
    texCols = cols;
    // 用 R8：R32F 的线性过滤在部分显卡上需要扩展，R8 到处都能过滤
    texData = new Uint8Array(rows * cols);
    if (!texture) texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, cols, rows, 0, gl.RED, gl.UNSIGNED_BYTE, null);
  }

  function draw(grid, params = {}) {
    const {
      width = canvas.width,
      height = canvas.height,
      depth = 0.52,
      ampScale = 0.13,
      angle = 60,
      mesh = 200,
      padding = { left: 66, right: 96, top: 64, bottom: 74 },
      background = [11, 22, 32],
    } = params;

    const rows = grid.length;
    const cols = grid[0]?.length || 0;
    if (!rows || !cols) return;

    ensureMesh(mesh, mesh);
    ensureTexture(rows, cols);

    // 上传频谱（行 0 = 现在）
    for (let r = 0; r < rows; r += 1) {
      const row = grid[r];
      const base = r * cols;
      for (let c = 0; c < cols; c += 1) texData[base + c] = Math.round(Math.max(0, Math.min(1, row[c])) * 255);
    }
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, rows, gl.RED, gl.UNSIGNED_BYTE, texData);

    const cosA = Math.cos((angle * Math.PI) / 180);
    const sinA = Math.sin((angle * Math.PI) / 180);
    const availW = width - padding.left - padding.right;
    const availH = height - padding.top - padding.bottom;
    const plotW = availW / (1 + depth * cosA);
    const plotH = availH / (depth * sinA * 1.35 + ampScale);
    const depthX = plotW * depth * cosA;
    const depthY = plotH * depth * sinA * 1.35;

    gl.viewport(0, 0, width, height);
    gl.clearColor(background[0] / 255, background[1] / 255, background[2] / 255, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);

    gl.useProgram(program);
    gl.uniform1i(uSpec, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform4f(uPlot, plotW, plotH, depthX, depthY);
    gl.uniform4f(uOrigin, padding.left, height - padding.bottom, width, height);
    gl.uniform2f(uAmp, ampScale, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.enableVertexAttribArray(aGrid);
    gl.vertexAttribPointer(aGrid, 2, gl.FLOAT, false, 8, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_INT, 0);
  }

  return { draw, isWebGL: true };
}
