// One drawn scene per project. The middle 160 units stay visible when a panel is narrow.
const Scene = ({ id, from, mid, to, children }) => (
  <svg className={`poster ${id}`} viewBox="0 0 640 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={from} /><stop offset=".55" stopColor={mid} /><stop offset="1" stopColor={to} /></linearGradient>
      <linearGradient id={`${id}-lit`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0d6" /><stop offset=".5" stopColor="#ff8a5c" /><stop offset="1" stopColor="#ff4d2e" /></linearGradient>
      <radialGradient id={`${id}-halo`}><stop offset="0" stopColor="#fff0d6" stopOpacity=".55" /><stop offset=".4" stopColor="#ff7a4a" stopOpacity=".28" /><stop offset="1" stopColor="#ff4d2e" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="640" height="560" fill={`url(#${id}-sky)`} />
    {children}
  </svg>
);

const School = () => (
  <Scene id="school" from="#0a3a49" mid="#14606f" to="#071a22">
    <circle className="halo" cx="320" cy="200" r="230" fill="url(#school-halo)" />
    {[70, 120, 95, 160, 205, 185, 250, 225, 290].map((h, i) => <rect key={i} className="bar" style={{ "--i": i }} x={38 + i * 64} y={560 - h} width="44" height={h} rx="4" fill="#7fd6e4" opacity={0.16 + i * 0.03} />)}
    <g className="float">
      <path d="M262 214v52c0 22 116 22 116 0v-52l-58 26z" fill="#0b2029" /><path d="M320 240l58-26v52c0 11-29 17-58 17z" fill="#ff4d2e" />
      <path d="M320 138l122 52-122 54-122-54z" fill="url(#school-lit)" /><path d="M320 138l122 52-122 0z" fill="#fff" opacity=".28" />
      <path d="M320 190l76 20v62" fill="none" stroke="#fff0d6" strokeWidth="5" /><circle cx="396" cy="278" r="9" fill="#ff4d2e" />
    </g>
  </Scene>
);

const Care = () => (
  <Scene id="care" from="#3a0d24" mid="#8e1f3f" to="#180a14">
    <circle className="halo" cx="320" cy="205" r="240" fill="url(#care-halo)" />
    {[150, 205, 260].map((r) => <circle key={r} cx="320" cy="205" r={r} fill="none" stroke="#ffb7a0" strokeOpacity=".16" strokeWidth="2" />)}
    <g className="beat"><path d="M320 300C214 232 226 128 282 128c22 0 34 16 38 28 4-12 16-28 38-28 56 0 68 104-38 172z" fill="url(#care-lit)" /><path d="M320 300C214 232 226 128 282 128c-34 22-36 104 38 172z" fill="#fff" opacity=".25" /></g>
    <path className="ecg" pathLength="100" d="M0 214h196l16-14 18 14h32l16-66 26 128 22-86 14 24h40l16-20 18 20h226" fill="none" stroke="#fff6e6" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
  </Scene>
);

const Pharmacy = () => (
  <Scene id="pharmacy" from="#0b3b46" mid="#1d7a78" to="#081a20">
    <circle className="halo" cx="320" cy="200" r="240" fill="url(#pharmacy-halo)" />
    {[[40, 330, 84, 90], [134, 300, 60, 120], [446, 312, 72, 108], [528, 280, 78, 140]].map(([x, y, w, h], i) => <g key={x} opacity=".5"><rect x={x} y={y} width={w} height={h} rx="4" fill="#0b2a33" /><rect x={x + 10} y={y + 20} width={w - 20} height="10" rx="3" fill={i % 2 ? "#ff8a5c" : "#8fe0e8"} /></g>)}
    <path d="M0 420h640v10H0z" fill="#0b2a33" opacity=".7" />
    <g className="float"><g transform="rotate(-32 320 205)">
      <path d="M320 148h72a57 57 0 0 1 0 114h-72z" fill="#fff0d6" /><path d="M320 148h-72a57 57 0 0 0 0 114h72z" fill="url(#pharmacy-lit)" />
      <path d="M320 232h84a57 57 0 0 0 42-20c-4 30-28 50-54 50h-144c-26 0-50-20-54-50a57 57 0 0 0 42 20z" fill="#5a0f1f" opacity=".22" />
      <rect x="236" y="164" width="164" height="14" rx="7" fill="#fff" opacity=".55" />
    </g></g>
    {[[196, 96], [452, 300], [470, 112], [178, 300]].map(([x, y], i) => <circle key={x} className="lamp" style={{ "--i": i }} cx={x} cy={y} r={i % 2 ? 17 : 12} fill={i % 2 ? "#ff6a45" : "#fff0d6"} />)}
  </Scene>
);

// Bar widths of the barcode on the receipt: x, width.
const CODE = [[0, 5], [9, 2], [14, 7], [25, 3], [32, 3], [39, 8], [51, 2], [57, 5], [66, 3], [73, 7], [84, 2], [90, 4], [98, 8], [110, 3], [117, 5]];
const Shop = () => (
  <Scene id="shop" from="#1b1f4a" mid="#3c3a86" to="#0c0d22">
    <circle className="halo" cx="320" cy="200" r="240" fill="url(#shop-halo)" />
    {[[36, 250, 74, 110], [122, 290, 58, 70], [458, 272, 66, 88], [536, 236, 72, 124]].map(([x, y, w, h], i) => <g key={x} opacity=".55"><rect x={x} y={y} width={w} height={h} rx="5" fill="#14163a" /><rect x={x + 10} y={y + 18} width={w - 20} height="10" rx="3" fill={i % 2 ? "#ff8a5c" : "#b9b6ff"} /></g>)}
    <path d="M0 360h640v10H0z" fill="#14163a" opacity=".8" />
    <g className="float">
      <path d="M244 72l11-10 11 10 11-10 11 10 11-10 11 10 11-10 11 10 11-10 11 10 11-10 11 10 9-10 9 10v238H244z" fill="#fff6e6" />
      <path d="M268 104h62M268 132h40M268 156h52M268 180h34" stroke="#3c3a86" strokeWidth="8" strokeLinecap="round" opacity=".55" /><path d="M352 132h20M352 156h20M352 180h20" stroke="#3c3a86" strokeWidth="8" strokeLinecap="round" opacity=".55" />
      <rect x="262" y="202" width="116" height="34" rx="8" fill="url(#shop-lit)" /><path d="M311 210h18M311 217h18M315 210c11 0 11 12 0 12h-4l13 9" fill="none" stroke="#3a0d12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {CODE.map(([x, w]) => <rect key={x} x={259 + x} y="250" width={w} height="34" fill="#14163a" />)}
    </g>
    <path d="M214 306h212a18 18 0 0 1 18 18v46H196v-46a18 18 0 0 1 18-18z" fill="#0c0d22" /><path d="M226 306h188v9H226z" fill="#000" opacity=".6" /><circle className="lamp" cx="420" cy="340" r="6" fill="#ff8a5c" />
  </Scene>
);

const ARCH = "M-62 120V-20A20 20 0 0 1-54-50A20 20 0 0 1-35-73A20 20 0 0 1-12-86Q-3-91 0-103Q3-91 12-86A20 20 0 0 1 35-73A20 20 0 0 1 54-50A20 20 0 0 1 62-20V120Z";
const Hotel = () => (
  <Scene id="hotel" from="#141a33" mid="#3a2230" to="#120c0b">
    {[[40, 60], [130, 34], [226, 70], [420, 44], [520, 84], [606, 40]].map(([x, y], i) => <circle key={x} className="lamp" style={{ "--i": i }} cx={x} cy={y} r="2.6" fill="#fff" />)}
    <path d="M0 470V190h60v-24h70v24h80v-52h220v52h80v-24h70v24h60v280z" fill="#2a1a17" /><path d="M0 190h60v-24h70v24h80v-52h220v52h80v-24h70v24h60" fill="none" stroke="#e4c590" strokeOpacity=".55" strokeWidth="3" />
    <circle className="halo" cx="320" cy="330" r="230" fill="url(#hotel-halo)" />
    {[[70, 268], [160, 268], [480, 268], [570, 268], [70, 396], [160, 396], [480, 396], [570, 396]].map(([x, y], i) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(.46)`}><path className="lamp" style={{ "--i": (i * 3) % 7 }} d={ARCH} fill="#f0a24e" /><path d="M-62 20 0-50 62 20M-62 70 0 0 62 70M-62 120 0 50 62 120M-31-60-62-20 31 120M31-60 62-20-31 120" fill="none" stroke="#2a1a17" strokeWidth="7" /></g>)}
    <g transform="translate(320 322) scale(1.24)"><path d={ARCH} fill="#1a0f0c" stroke="#e4c590" strokeWidth="7" /><path d={ARCH} transform="translate(0 12) scale(.82 .9)" fill="url(#hotel-lit)" /></g>
    <g className="float"><path d="M320 226v44" stroke="#3a1c12" strokeWidth="3" /><path d="M306 276l14-12 14 12v24l-14 14-14-14z" fill="#fff0d6" stroke="#3a1c12" strokeWidth="3" /></g>
    <path d="M0 470h640v90H0z" fill="#120a09" /><path d="M254 470h132l56 90H198z" fill="#f0a24e" opacity=".3" />
  </Scene>
);

const posters = { pharmacy: Pharmacy, shop: Shop, school: School, care: Care, hotel: Hotel };
export default posters;
