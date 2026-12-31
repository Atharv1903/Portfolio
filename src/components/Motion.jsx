"use client";
import { useEffect } from "react";

const RISE = ".feature > div > *, .panel, .studio, .job, .proof > *, .kind, .text > p, .portrait, .facts > *, .sub, .ask, .reach > *";

// Entrances and card tilt. Content is only hidden once this has run, and only
// if it is still below the screen, so the page reads fine without JavaScript.
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((list) => {
      let n = 0;
      for (const e of list) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        e.target.style.transitionDelay = `${n++ * 70}ms`;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    const settle = (e) => {
      const el = e.target;
      if (!el.classList?.contains("in") || e.propertyName !== "transform") return;
      el.classList.remove("rise", "in");
      el.style.transitionDelay = "";
    };
    const waiting = [...document.querySelectorAll(RISE)].filter((el) => el.getBoundingClientRect().top > innerHeight);
    waiting.forEach((el) => { el.classList.add("rise"); io.observe(el); });
    document.addEventListener("transitionend", settle);

    const fine = matchMedia("(pointer: fine)").matches;
    let card = null;
    const flat = () => { card?.style.removeProperty("--rx"); card?.style.removeProperty("--ry"); card?.classList.remove("lit"); card = null; };
    const tilt = (e) => {
      const over = e.target.closest?.(".tilt, .glow");
      if (over !== card) flat();
      if (!over) return;
      card = over;
      const b = over.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      over.classList.add("lit");
      over.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
      over.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
      over.style.setProperty("--x", `${x * 100}%`);
      over.style.setProperty("--y", `${y * 100}%`);
    };
    if (fine) {
      document.addEventListener("pointermove", tilt, { passive: true });
      document.documentElement.addEventListener("pointerleave", flat);
    }
    return () => {
      io.disconnect();
      waiting.forEach((el) => el.classList.remove("rise", "in"));
      document.removeEventListener("transitionend", settle);
      document.removeEventListener("pointermove", tilt);
      document.documentElement.removeEventListener("pointerleave", flat);
    };
  }, []);
  return null;
}
