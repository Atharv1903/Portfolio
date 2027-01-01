"use client";
import { useState } from "react";
import posters from "./Posters";
import Watch from "./Watch";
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
                  {p.live && <div className="links"><a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`}>Live site</a>{p.video && <Watch title={p.title} src={p.video} />}</div>}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
