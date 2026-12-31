"use client";
import { useRef } from "react";
import useCanvasLoop from "./useCanvasLoop";

const TAU = Math.PI * 2, rnd = (a = 1) => (Math.random() - 0.5) * 2 * a;

// Each maker returns [x, y, z, phase]. Light travels along phase.
const makers = [
  // A layered neural network: neurons, and points strung along their links.
  (() => {
    const layers = [5, 8, 9, 8, 5].map((n, l) => Array.from({ length: n }, (_, i) => {
      const a = (i / n) * TAU + l * 0.6, r = 0.3 + n * 0.062;
      return [(l - 2) * 0.48, Math.cos(a) * r, Math.sin(a) * r];
    }));
    const pick = (l) => l[Math.floor(Math.random() * l.length)];
    return () => {
      const l = Math.floor(Math.random() * 4.999), a = pick(layers[l]);
      if (Math.random() < 0.42) {
        const t = Math.random() * TAU, z = rnd(), s = Math.sqrt(1 - z * z) * 0.062;
        return [a[0] + Math.cos(t) * s, a[1] + Math.sin(t) * s, a[2] + z * 0.062, l / 4];
      }
      const m = Math.min(l, 3), p = pick(layers[m]), q = pick(layers[m + 1]), k = Math.random();
      return [0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * k + rnd(0.004)).concat((m + k) / 4);
    };
  })(),
  // Data pipelines: streams running round a knot.
  () => {
    const u = Math.random(), t = u * TAU, lane = Math.floor(Math.random() * 9) / 9 * TAU + t * 3;
    const r = 0.68 + 0.27 * Math.cos(3 * t), w = 0.13 + rnd(0.008);
    return [
      r * Math.cos(2 * t) + Math.cos(lane) * w * Math.cos(2 * t),
      r * Math.sin(2 * t) + Math.cos(lane) * w * Math.sin(2 * t),
      0.42 * Math.sin(3 * t) + Math.sin(lane) * w, u * 3,
    ];
  },
  // Real-time ML: a signal spreading in rings. The shader adds the waves.
  () => {
    const r = Math.sqrt(Math.random()) * 1.15, ring = Math.round(r * 26) / 26, a = Math.random() * TAU;
    return [Math.cos(a) * ring, 0, Math.sin(a) * ring, ring];
  },
  // Full-stack apps: a literal stack of layers, joined at the corners.
  () => {
    const s = 0.72, level = Math.floor(Math.random() * 4), y = (level - 1.5) * 0.42, kind = Math.random();
    if (kind < 0.1) { const v = Math.random(); return [Math.random() < 0.5 ? s : -s, (v - 0.5) * 1.26, Math.random() < 0.5 ? s : -s, v]; }
    let x = rnd(s), z = rnd(s);
    if (kind < 0.45) { if (Math.random() < 0.5) x = Math.sign(x) * s; else z = Math.sign(z) * s; }
    else if (Math.random() < 0.5) x = Math.round(x * 7) / 7; else z = Math.round(z * 7) / 7;
    return [x, y, z, level / 4 + (x + z) * 0.12];
  },
];

const vert = `
precision highp float;
attribute vec4 a0, a1, a2, a3;
attribute float seed;
uniform float t, aspect, dpr, from, to, k, pop;
uniform vec2 mouse, tilt;
uniform vec3 place; // centre x, centre y, scale
varying vec4 tint;

vec4 shape(float i) {
  vec4 p = i < 0.5 ? a0 : i < 1.5 ? a1 : i < 2.5 ? a2 : a3;
  if (i > 1.5 && i < 2.5) p.y += 0.2 * sin(p.w * 13.0 - t * 2.6) * exp(-p.w * 1.1) + 0.05 * sin(p.x * 6.0 + t);
  return p;
}
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }

void main() {
  float m = smoothstep(0.0, 1.0, clamp(k * 1.7 - seed * 0.7, 0.0, 1.0));
  vec4 p = mix(shape(from), shape(to), m);
  float loose = sin(m * 3.14159);
  vec3 dir = vec3(sin(seed * 91.0), cos(seed * 57.0), sin(seed * 133.0));
  p.xyz += dir * loose * 0.55;
  p.xz = rot(loose * 1.4) * p.xz;
  p.xyz += dir * 0.007 * sin(t * 2.0 + seed * 40.0);
  p.xyz *= 1.0 + pop * (0.35 + seed * 0.9);

  p.xz = rot(t * 0.22 + tilt.x) * p.xz;
  p.yz = rot(-0.42 + tilt.y) * p.yz;
  float d = 3.2 + p.z;
  vec2 s = p.xy * 3.2 / d * place.z;
  s.x /= aspect;
  s += place.xy;

  vec2 away = (s - mouse) * vec2(aspect, 1.0);
  float near = exp(-dot(away, away) * 26.0);
  s += normalize(away + 0.0001) * near * 0.11 / vec2(aspect, 1.0);

  float wave = fract(p.w - t * 0.28);
  float heat = pow(1.0 - wave, 7.0) + near * 0.8 + loose * 0.35;
  vec3 c = mix(vec3(0.20, 0.62, 0.74), vec3(1.0, 0.30, 0.18), smoothstep(0.08, 0.45, heat));
  c = mix(c, vec3(1.0, 0.94, 0.82), smoothstep(0.6, 1.0, heat));
  float depth = smoothstep(4.4, 2.1, d);
  tint = vec4(c, (0.24 + 0.66 * depth) * (0.65 + 0.6 * min(heat, 1.0)));
  gl_PointSize = (1.2 + 2.3 * depth + 1.6 * min(heat, 1.0) + step(0.985, seed) * 2.5) * dpr;
  gl_Position = vec4(s, 0.0, 1.0);
}`;

const frag = `
precision mediump float;
varying vec4 tint;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = tint.a * smoothstep(1.0, 0.25, r);
  gl_FragColor = vec4(tint.rgb * a, a);
}`;

function setup(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);

  const count = innerWidth < 800 ? 11000 : 24000, size = 17;
  const data = new Float32Array(count * size);
  for (let i = 0; i < count; i++) {
    makers.forEach((make, j) => data.set(make(), i * size + j * 4));
    data[i * size + 16] = Math.random();
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  ["a0", "a1", "a2", "a3", "seed"].forEach((name, i) => {
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, i < 4 ? 4 : 1, gl.FLOAT, false, size * 4, i * 16);
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const u = {};
  for (const n of ["t", "aspect", "dpr", "from", "to", "k", "pop", "mouse", "tilt", "place"]) u[n] = gl.getUniformLocation(prog, n);

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let from = 0, to = 0, began = -9, time = 6, mx = 9, my = 9, gx = 0, gy = 0, tx = 0, ty = 0;
  const host = canvas.parentElement;
  const move = (e) => {
    const b = canvas.getBoundingClientRect();
    mx = ((e.clientX - b.left) / b.width) * 2 - 1;
    my = 1 - ((e.clientY - b.top) / b.height) * 2;
    gx = mx * 0.45; gy = my * 0.3;
  };
  const leave = () => { mx = my = 9; gx = gy = 0; };

  const draw = (t) => {
    time = t;
    tx += (gx - tx) * 0.06; ty += (gy - ty) * 0.06;
    const w = canvas.width, h = canvas.height, aspect = w / h;
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.t, t);
    gl.uniform1f(u.aspect, aspect);
    gl.uniform1f(u.dpr, (w / (canvas.clientWidth || w)) * (aspect > 1.05 ? 1.3 : 1));
    gl.uniform1f(u.from, from);
    gl.uniform1f(u.to, to);
    gl.uniform1f(u.k, still.matches ? 1 : Math.min((t - began) / 1.7, 1));
    // Particles fly in as the page opens. The shared clock starts at 6.
    gl.uniform1f(u.pop, still.matches ? 0 : 3 * Math.pow(1 - Math.min((t - 6) / 1.8, 1), 3));
    gl.uniform2f(u.mouse, mx, my);
    gl.uniform2f(u.tilt, tx, ty);
    if (aspect > 1.05) gl.uniform3f(u.place, 0.44, 0.1, Math.min(0.66, aspect * 0.42));
    else gl.uniform3f(u.place, 0.1, 0.21, aspect * 0.6);
    gl.drawArrays(gl.POINTS, 0, count);
  };
  const change = (e) => {
    if (e.detail === to) return;
    from = to; to = e.detail; began = time;
    if (still.matches) draw(time);
  };
  host.addEventListener("shape", change);
  host.addEventListener("pointermove", move, { passive: true });
  host.addEventListener("pointerleave", leave);
  return {
    draw,
    dispose() {
      host.removeEventListener("shape", change);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(prog);
    },
  };
}

export default function Shapes() {
  const ref = useRef(null);
  useCanvasLoop(ref, setup);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
