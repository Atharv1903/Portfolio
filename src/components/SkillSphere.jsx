"use client";
import { useEffect, useRef, useState } from "react";
import { skills } from "../data/site";

const words = skills.flatMap(([, list], group) => list.map((word) => ({ word, group })));
// Step through the list so each group spreads over the whole sphere.
const spots = words.map((_, i) => {
  const j = (i * 13) % words.length, y = 1 - ((j + 0.5) / words.length) * 2, r = Math.sqrt(1 - y * y), a = j * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

export default function SkillSphere() {
  const ref = useRef(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const box = ref.current, tags = [...box.querySelectorAll("span")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = 0, spin = 0.6, tip = -0.25, vx = 0.22, vy = 0, gx = 0.22, gy = 0, half = box.clientWidth / 2;
    const place = () => {
      const cs = Math.cos(spin), ss = Math.sin(spin), ct = Math.cos(tip), st = Math.sin(tip);
      tags.forEach((el, i) => {
        const [x, y, z] = spots[i], x1 = x * cs + z * ss, z1 = z * cs - x * ss, y1 = y * ct - z1 * st, z2 = z1 * ct + y * st;
        const k = 1 / (1.75 - z2 * 0.62);
        el.style.transform = `translate(-50%, -50%) translate(${(x1 * half * 1.36 * k).toFixed(1)}px, ${(y1 * half * 1.52 * k).toFixed(1)}px) scale(${(k * 1.35).toFixed(3)})`;
        el.style.setProperty("--d", (0.22 + 0.78 * ((z2 + 1) / 2)).toFixed(2));
        el.style.zIndex = Math.round(z2 * 50) + 50;
      });
    };
    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      vx += (gx - vx) * 0.05; vy += (gy - vy) * 0.05;
      spin += vx * dt; tip += (vy - (tip + 0.25) * 0.25) * dt;
      place();
      raf = requestAnimationFrame(frame);
    };
    const move = (e) => { const b = box.getBoundingClientRect(); gx = ((e.clientX - b.left) / b.width - 0.5) * 2.6; gy = (0.5 - (e.clientY - b.top) / b.height) * 1.6; };
    const leave = () => { gx = 0.22; gy = 0; };
    const size = new ResizeObserver(() => { half = box.clientWidth / 2; place(); });
    const view = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    size.observe(box); view.observe(box);
    box.addEventListener("pointermove", move, { passive: true });
    box.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); size.disconnect(); view.disconnect(); box.removeEventListener("pointermove", move); box.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <div className="skillset">
      <div className="sphere" ref={ref} aria-hidden="true">
        <i />
        {words.map((w) => <span key={w.word} className={w.group === on ? "hit" : ""}>{w.word}</span>)}
      </div>
      <div className="kinds">
        {skills.map(([name, list], i) => (
          <article key={name} className={i === on ? "kind glow on" : "kind glow"} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
            <h3><button aria-pressed={i === on} onClick={() => setOn(i)}>{name}</button></h3>
            <p>{list.join(", ")}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
