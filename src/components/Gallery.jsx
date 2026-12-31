"use client";
import { useState } from "react";
import posters from "./Posters";
import { more } from "../data/site";

// Wide screens: one panel opens and the rest fold. Small screens: open cards.
export default function Gallery() {
  const [on, setOn] = useState(0);
  return (
    <div className="gallery">
      {more.map((p, i) => {
        const Poster = posters[p.art];
        return (
          <article key={p.title} className={i === on ? "panel on" : "panel"} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
            <Poster />
            <div className="caption">
              <h3><button aria-expanded={i === on} onClick={() => setOn(i)} onFocus={() => setOn(i)}>{p.title}</button></h3>
              <div className="more">
                <div>
                  <p>{p.text}</p>
                  <p className="built">{p.stack}</p>
                  <p className="links">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`}>Live site</a>}
                    <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.title} source code`}>Source code</a>
                  </p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
