import { useEffect } from "react";

// Runs draw(seconds) only while the canvas is on screen and the tab is visible.
// With reduced motion it draws one still frame, and again on resize.
export default function useCanvasLoop(ref, setup) {
  useEffect(() => {
    const canvas = ref.current;
    const scene = setup(canvas);
    if (!scene) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, seen = false, clock = 6, last = 0;

    const frame = (now) => {
      clock += Math.min((now - last) / 1000, 0.05);
      last = now;
      scene.draw(clock);
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      if (still.matches) scene.draw(clock);
      else if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      scene.draw(clock);
    });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    size.observe(canvas);
    view.observe(canvas);
    document.addEventListener("visibilitychange", update);
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", update);
      still.removeEventListener("change", update);
      scene.dispose?.();
    };
  }, [ref, setup]);
}
