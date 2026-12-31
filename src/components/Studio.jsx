import { studio } from "../data/site";

// Trisarv's own mark: three shards that slide together into one triangle.
export default function Studio() {
  return (
    <a className="studio glow" href={studio.href} target="_blank" rel="noreferrer">
      <svg viewBox="-60 -60 980 860" role="img" aria-label="Trisarv Technologies logo">
        <defs>
          <linearGradient id="tri-l" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#3fc8f2" /><stop offset="1" stopColor="#8be4ff" /></linearGradient>
          <linearGradient id="tri-r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a63d8" /><stop offset="1" stopColor="#2b2f86" /></linearGradient>
          <linearGradient id="tri-b"><stop offset="0" stopColor="#1f5fd6" /><stop offset="1" stopColor="#2b86f0" /></linearGradient>
        </defs>
        <polygon points="320,190 430,381 228,730 8,730" fill="url(#tri-l)" style={{ "--x": "-90px", "--y": "50px" }} />
        <polygon points="430,-1 739,534 544,534 332,168" fill="url(#tri-r)" style={{ "--x": "60px", "--y": "-90px" }} />
        <polygon points="354,556 752,556 852,730 253,730" fill="url(#tri-b)" style={{ "--x": "70px", "--y": "80px" }} />
      </svg>
      <div>
        <h3>{studio.title}</h3>
        <p>{studio.text}</p>
        <span className="btn">Visit Trisarv Technologies</span>
      </div>
    </a>
  );
}
