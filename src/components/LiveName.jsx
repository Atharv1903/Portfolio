"use client";
import { useEffect, useRef } from "react";

const REST = 100, WIDE = 125, NARROW = 78;

// Letters widen near the cursor, using the font's own width axis.
export default function LiveName({ lines }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const letters = [...ref.current.querySelectorAll("i")].map((el) => ({ el, now: REST, cx: 0, cy: 0 }));
    let raf = 0, mouse = null;
    const measure = () => letters.forEach((l) => {
      const b = l.el.getBoundingClientRect();
      l.cx = b.left + b.width / 2; l.cy = b.top + b.height / 2;
    });
    const tick = () => {
      let busy = false;
      if (mouse) measure();
      for (const l of letters) {
        let goal = REST;
        if (mouse) {
          const near = Math.exp(-(((l.cx - mouse.x) / 170) ** 2) - ((l.cy - mouse.y) / 150) ** 2);
          const line = Math.exp(-(((l.cy - mouse.y) / 150) ** 2));
          goal = REST + (WIDE - REST) * near - (REST - NARROW) * line * (1 - near) * 0.6;
        }
        l.now += (goal - l.now) * 0.14;
        if (Math.abs(goal - l.now) > 0.1) busy = true;
        l.el.style.fontStretch = `${l.now.toFixed(1)}%`;
      }
      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => { mouse = { x: e.clientX, y: e.clientY }; wake(); };
    const leave = () => { mouse = null; wake(); };
    const host = ref.current.closest("header");
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <h1 ref={ref} aria-label={lines.join(" ")}>
      {lines.map((line, row) => (
        <span key={line} aria-hidden="true">{[...line].map((c, i) => <i key={i} style={{ "--i": i + row * 3 }}>{c}</i>)}</span>
      ))}
    </h1>
  );
}
