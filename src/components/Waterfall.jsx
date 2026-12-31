"use client";
import { useRef } from "react";
import useCanvasLoop from "./useCanvasLoop";

const W = 160, H = 90, RATE = 22;

const noise = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const mix = (a, b, k) => a + (b - a) * k;
const stops = [[6, 26, 35], [22, 92, 112], [255, 77, 46], [255, 240, 214]];
const palette = (v) => {
  const s = Math.min(Math.max(v, 0), 0.999) * 3, i = Math.floor(s);
  return stops[i].map((c, j) => mix(c, stops[i + 1][j], s - i));
};

// Each row is one moment along the cable. Moving things leave diagonal tracks.
function level(x, row) {
  let v = 0.1 + noise(x, row) * 0.2;
  for (const [speed, start, width, power] of [[0.55, 10, 2.4, 0.8], [-0.34, 120, 3.4, 0.6], [1.1, 70, 1.6, 0.5]]) {
    const at = (((start + row * speed) % 220) + 220) % 220 - 30;
    v += power * Math.exp(-((x - at) ** 2) / (width * width)) * (0.7 + 0.3 * Math.sin(row * 0.9 + x));
  }
  return v + 0.28 * Math.exp(-((x - 104) ** 2) / 3) * (Math.sin(row * 0.12) > 0.2 ? 1 : 0.2);
}

function setup(canvas) {
  const ctx = canvas.getContext("2d");
  const small = document.createElement("canvas");
  small.width = W; small.height = H;
  const sctx = small.getContext("2d"), line = sctx.createImageData(W, 1);
  let drawn = null;
  const paint = (row, y) => {
    for (let x = 0; x < W; x++) line.data.set([...palette(level(x, row)), 255], x * 4);
    sctx.putImageData(line, 0, y);
  };
  return {
    draw(t) {
      const row = Math.floor(t * RATE);
      if (drawn === null || row - drawn >= H) for (let y = 0; y < H; y++) paint(row - y, y);
      else if (row > drawn) {
        const n = row - drawn;
        sctx.drawImage(small, 0, 0, W, H - n, 0, n, W, H - n);
        for (let y = 0; y < n; y++) paint(row - y, y);
      }
      drawn = row;
      ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
    },
  };
}

export default function Waterfall() {
  const ref = useRef(null);
  useCanvasLoop(ref, setup);
  return <canvas ref={ref} role="img" aria-label="Illustration of fiber sensor data scrolling by, with diagonal tracks left by moving objects" />;
}
