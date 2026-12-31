"use client";
import { useRef } from "react";
import useCanvasLoop from "./useCanvasLoop";

const N = 54;
const strands = Array.from({ length: N }, (_, i) => {
  const r = (k) => { const n = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return n - Math.floor(n); };
  return { core: (r(1) - 0.5) * 2, fan: (i / (N - 1) - 0.5) * 2 + (r(2) - 0.5) * 0.12, reach: 0.72 + r(3) * 0.24, speed: 0.2 + r(4) * 0.22, at: r(5), sway: r(6) * 6.28, hot: r(7) > 0.62 };
});

// A bundle of glass fibers fanning out, with light running to the tips.
function setup(canvas) {
  const ctx = canvas.getContext("2d");
  const box = canvas.parentElement;
  let pull = 0, goal = 0;
  const move = (e) => { const b = canvas.getBoundingClientRect(); goal = ((e.clientY - b.top) / b.height - 0.5) * 0.35; };
  const leave = () => { goal = 0; };
  box.addEventListener("pointermove", move, { passive: true });
  box.addEventListener("pointerleave", leave);

  const point = (c, u) => { const v = 1 - u; return [0, 1].map((j) => v * v * v * c[j] + 3 * v * v * u * c[j + 2] + 3 * v * u * u * c[j + 4] + u * u * u * c[j + 6]); };
  const glow = (x, y, r, rgb, a) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  return {
    draw(t) {
      const w = canvas.width, h = canvas.height, s = w / 700;
      pull += (goal - pull) * 0.06;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      glow(w * 0.3, h * 0.56, w * 0.5, "24,96,118", 0.35);
      for (const f of strands) {
        const drift = Math.sin(t * 0.7 + f.sway) * 0.018;
        const c = [-0.05 * w, h * (0.8 + f.core * 0.045), 0.3 * w, h * (0.74 + f.core * 0.035), 0.4 * w, h * (0.52 + f.core * 0.05 + pull * 0.4), w * f.reach, h * (0.47 + f.fan * 0.4 + drift + pull)];
        const rgb = f.hot ? "255,92,58" : "72,176,200";
        const g = ctx.createLinearGradient(0, 0, c[6], 0);
        g.addColorStop(0, `rgba(${rgb},.1)`); g.addColorStop(1, `rgba(${rgb},.55)`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.5 * s;
        ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.bezierCurveTo(...c.slice(2)); ctx.stroke();

        ctx.lineCap = "butt";
        const head = ((t * f.speed + f.at) % 1.25), tail = 14;
        for (let i = 0; i < tail; i++) {
          const a = head - (i + 1) * 0.012, b = head - i * 0.012;
          if (a < 0 || b > 1) continue;
          const [x1, y1] = point(c, a), [x2, y2] = point(c, b), k = 1 - i / tail;
          ctx.strokeStyle = `rgba(255,240,214,${k * k * 0.9})`; ctx.lineWidth = (1 + 2.4 * k) * s;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        ctx.lineCap = "round";
        const flash = Math.exp(-(((head - 1.02) / 0.09) ** 2));
        glow(c[6], c[7], (9 + 26 * flash) * s, f.hot ? "255,110,70" : "130,220,240", 0.55 + 0.45 * flash);
        glow(c[6], c[7], (3.2 + 3 * flash) * s, "255,246,230", 1);
      }
    },
    dispose() { box.removeEventListener("pointermove", move); box.removeEventListener("pointerleave", leave); },
  };
}

export default function Fiber() {
  const ref = useRef(null);
  useCanvasLoop(ref, setup);
  return <canvas ref={ref} role="img" aria-label="A bundle of optical fibers with pulses of light running to the tips" />;
}
