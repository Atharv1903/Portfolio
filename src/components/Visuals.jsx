const doc = [92, 78, 86, 60, 90, 72, 84, 50];
const cited = { 1: 0, 4: 1, 6: 2 };

export function Matrix() {
  return (
    <div className="matrix" role="img" aria-label="Illustration: highlighted lines in a document become rows of a matrix with process, risk and control columns">
      <div className="sheet">
        <b>SOP.pdf</b>
        {doc.map((w, i) => <s key={i} className={i in cited ? "cite" : ""} style={{ width: `${w}%`, "--i": cited[i] }} />)}
      </div>
      <div className="grid">
        {["Process", "Risk", "Control"].map((h) => <b key={h}>{h}</b>)}
        {Array.from({ length: 9 }, (_, i) => <u key={i} style={{ "--i": Math.floor(i / 3), "--c": i % 3 }}><s style={{ width: `${[80, 62, 74, 58, 84, 66, 72, 54, 82][i]}%` }} /></u>)}
      </div>
    </div>
  );
}

const paths = [[60, 60, "low"], [60, 150, "high"], [150, 150, "high"], [150, 240, "med"], [240, 60, "low"], [240, 240, "med"]];

export function Impact() {
  return (
    <svg className="impact" viewBox="0 0 560 310" role="img" aria-label="Illustration: regulation clauses linked to business processes, with high, medium and low impact">
      {paths.map(([a, b, k], i) => {
        const d = `M150 ${a}C270 ${a} 270 ${b} 390 ${b}`;
        return <g key={i} className={k}><path d={d} /><path d={d} className="pulse" pathLength="100" style={{ "--i": i }} /></g>;
      })}
      {[60, 150, 240].map((y, i) => <g key={y} className="node"><rect x="20" y={y - 24} width="130" height="48" rx="4" /><text x="85" y={y + 6}>Clause {i + 1}</text></g>)}
      {[["low", "Low"], ["high", "High"], ["med", "Medium"]].map(([k, t], i) => (
        <g key={k} className={`node ${k}`}><rect x="390" y={36 + i * 90} width="150" height="48" rx="4" /><text x="465" y={66 + i * 90}>{t} impact</text></g>
      ))}
    </svg>
  );
}
