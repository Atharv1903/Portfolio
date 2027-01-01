"use client";
import { useRef, useState } from "react";

// The videos live on the Trisarv site. Nothing downloads until someone presses the button.
export default function Watch({ title, src }) {
  const box = useRef(null);
  const [open, setOpen] = useState(false);
  const show = () => { setOpen(true); box.current.showModal(); };
  return (
    <>
      <button className="watch" onClick={show} aria-label={`Watch the ${title} demo video`}>Watch demo</button>
      <dialog ref={box} className="cinema" aria-label={`${title} demo video`} onClose={() => setOpen(false)} onClick={(e) => e.target === box.current && box.current.close()}>
        <div>
          {open && <video src={src} controls autoPlay playsInline />}
          <p><span>{title}, with sound and captions</span><button onClick={() => box.current.close()}>Close</button></p>
        </div>
      </dialog>
    </>
  );
}
