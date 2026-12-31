"use client";
import { useEffect, useRef, useState } from "react";
import { nav, resume } from "../data/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const toggle = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (list) => list.forEach((e) => {
        if (e.isIntersecting) setHere(e.target.id);
        else setHere((now) => (now === e.target.id ? "" : now));
      }),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    nav.forEach((n) => io.observe(document.getElementById(n.toLowerCase())));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const wide = matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    const key = (e) => { if (e.key === "Escape") { close(); toggle.current.focus(); } };
    document.documentElement.classList.add("locked");
    document.addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.classList.remove("locked");
      document.removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  const go = () => setOpen(false);
  return (
    <nav aria-label="Main" className={open ? "open" : ""}>
      <a href="#top" className="brand" onClick={go}>Atharv Kharmate</a>
      <button ref={toggle} className="toggle" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><i /><i /></button>
      <div id="menu">
        {nav.map((n, i) => {
          const id = n.toLowerCase();
          return <a key={n} href={`#${id}`} onClick={go} style={{ "--i": i }} aria-current={here === id ? "true" : undefined}>{n}</a>;
        })}
        <a className="cv" href={resume} target="_blank" rel="noreferrer" onClick={go} style={{ "--i": nav.length }}>Resume</a>
      </div>
      <b className="progress" aria-hidden="true" />
    </nav>
  );
}
