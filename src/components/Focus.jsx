"use client";
import { useEffect, useRef, useState } from "react";
import { focus } from "../data/site";

// Picks the shape behind it. Moves on by itself until someone chooses.
export default function Focus() {
  const ref = useRef(null);
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    ref.current.closest("header").dispatchEvent(new CustomEvent("shape", { detail: on }));
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setOn((on + 1) % focus.length), 5000);
    return () => clearTimeout(id);
  }, [on, auto]);

  return (
    <div ref={ref} className={auto ? "focus auto" : "focus"} role="group" aria-label="What I work on">
      {focus.map((f, i) => (
        <button key={f} aria-pressed={i === on} onClick={() => { setOn(i); setAuto(false); }}>{f}</button>
      ))}
    </div>
  );
}
