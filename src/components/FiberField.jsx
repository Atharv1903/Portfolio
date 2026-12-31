"use client";
import { useRef } from "react";
import useCanvasLoop from "./useCanvasLoop";

const ROWS = 64, COLS = 300, TOUCHES = 8;

const vert = `
precision highp float;
attribute vec3 p;            // x along the fiber, row 0..1 near to far, ribbon side
uniform float t, aspect, px;
uniform vec4 touch[${TOUCHES}]; // x, depth, age, strength
varying float heat, fade, edge;

float bump(vec2 a, vec2 c, float r) { vec2 d = a - c; return exp(-dot(d, d) / r); }

void main() {
  float depth = 1.0 + p.y * p.y * 1.2 + p.y * 4.2;
  vec2 w = vec2(p.x * depth * max(aspect, 0.8) * 0.95, depth);
  float h = 0.018 * sin(w.x * 5.0 + t * 1.1 + w.y * 3.0) + 0.012 * sin(w.x * 11.0 - t * 1.7 + w.y * 7.0);
  float e = 0.0;

  // Two sources drifting along the cable, the way a vehicle shows up on a real one.
  vec2 a = vec2(sin(t * 0.17) * 1.5 + 0.7, 2.5 + 0.7 * sin(t * 0.23));
  vec2 b = vec2(cos(t * 0.13) * 2.4 - 0.4, 4.0 + 0.8 * cos(t * 0.19));
  float ea = bump(w, a, 0.42), eb = bump(w, b, 0.8);
  h += ea * (0.34 + 0.2 * sin(length(w - a) * 15.0 - t * 5.0));
  h += eb * (0.42 + 0.25 * sin(length(w - b) * 11.0 - t * 4.0));
  e += ea * 0.95 + eb * 0.75;

  for (int i = 0; i < ${TOUCHES}; i++) {
    vec4 k = touch[i];
    float d = length(w - k.xy), front = d - k.z * 1.5;
    float ring = exp(-front * front * 9.0) * exp(-k.z * 1.5) * k.w;
    h += ring * 0.26 * cos(front * 13.0);
    e += ring * 0.9;
  }

  float s = 1.25 / depth;
  float y = 0.42 - 1.12 * s + h * s;
  heat = clamp(e, 0.0, 1.0);
  fade = mix(1.0, 0.25, p.y) * smoothstep(1.0, 0.82, abs(p.x));
  edge = p.z;
  float wide = (1.1 + 1.6 * heat) * mix(1.5, 0.8, p.y) * px;
  gl_Position = vec4(w.x * s / aspect, y + p.z * wide, 0.0, 1.0);
}`;

const frag = `
precision highp float;
varying float heat, fade, edge;
void main() {
  vec3 cold = vec3(0.10, 0.42, 0.52), hot = vec3(1.0, 0.29, 0.16), peak = vec3(1.0, 0.93, 0.80);
  vec3 c = mix(cold, hot, smoothstep(0.05, 0.5, heat));
  c = mix(c, peak, smoothstep(0.6, 1.0, heat));
  float a = (1.0 - edge * edge) * fade * (0.55 + 0.45 * heat);
  gl_FragColor = vec4(c * a, a);
}`;

function setup(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null; // The CSS backdrop stays.

  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const stride = (COLS + 1) * 2;
  const data = new Float32Array(ROWS * stride * 3);
  let n = 0;
  for (let r = ROWS - 1; r >= 0; r--)
    for (let c = 0; c <= COLS; c++)
      for (const side of [-1, 1]) { data[n++] = (c / COLS) * 2 - 1; data[n++] = r / (ROWS - 1); data[n++] = side; }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  const u = Object.fromEntries(["t", "aspect", "px", "touch"].map((k) => [k, gl.getUniformLocation(prog, k)]));
  const touches = Array.from({ length: TOUCHES }, () => ({ x: 0, d: 0, at: -99, k: 0 }));
  const packed = new Float32Array(TOUCHES * 4);
  // One strike as the page opens. The shared clock starts at 6.
  touches[0] = { x: 0.4, d: 2.2, at: 6, k: 2 };
  let time = 0, next = 1, lx = 0, ly = 0;

  const strike = (e, power) => {
    const box = canvas.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 2 - 1;
    const y = 1 - ((e.clientY - box.top) / box.height) * 2;
    const s = (0.42 - y) / 1.12; // Undo the shader's projection at rest height.
    if (s < 0.14 || s > 1.4) return;
    touches[next++ % TOUCHES] = { x: (x * (box.width / box.height)) / s, d: 1.25 / s, at: time, k: power };
  };
  const move = (e) => {
    const dist = Math.hypot(e.clientX - lx, e.clientY - ly);
    if (dist < 70) return;
    lx = e.clientX; ly = e.clientY;
    strike(e, 0.75);
  };
  const down = (e) => strike(e, 1.5);
  const host = canvas.parentElement;
  host.addEventListener("pointermove", move, { passive: true });
  host.addEventListener("pointerdown", down, { passive: true });

  return {
    draw(t) {
      time = t;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      touches.forEach((k, i) => packed.set([k.x, k.d, Math.min(t - k.at, 20), k.k], i * 4));
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.aspect, canvas.width / canvas.height);
      gl.uniform1f(u.px, (2 * (canvas.width / canvas.clientWidth || 1)) / canvas.height);
      gl.uniform4fv(u.touch, packed);
      for (let r = 0; r < ROWS; r++) gl.drawArrays(gl.TRIANGLE_STRIP, r * stride, stride);
    },
    dispose() {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", down);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(prog);
    },
  };
}

export default function FiberField() {
  const ref = useRef(null);
  useCanvasLoop(ref, setup);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
