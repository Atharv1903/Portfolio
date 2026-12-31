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

const Estate = () => (
  <Scene id="estate" from="#20324a" mid="#e0603a" to="#2a0f18">
    <circle className="halo" cx="320" cy="250" r="250" fill="url(#estate-halo)" /><circle cx="320" cy="236" r="92" fill="#fff0d6" />
    {[[0, 300, 90], [78, 250, 74], [440, 236, 84], [512, 290, 128], [150, 326, 70], [392, 316, 60]].map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height="300" fill="#4a1526" opacity=".72" />)}
    <path d="M320 178l104 88h-22v130H238V266h-22z" fill="#1c0c16" /><path d="M320 178l104 88h-22v130h-82z" fill="#0f0810" />
    {[[262, 284], [346, 284]].map(([x, y]) => <rect key={x} className="lamp" x={x} y={y} width="36" height="36" rx="2" fill="#ffc48f" />)}
    <path d="M302 396v-50h36v50z" fill="#ff4d2e" /><path d="M0 396h640v164H0z" fill="#14090f" />
    <path className="ecg" pathLength="100" d="M20 348C160 330 210 210 320 190S520 120 624 70" fill="none" stroke="#fff6e6" strokeWidth="5" strokeLinecap="round" />
    {[[90, 318], [190, 262], [320, 168], [430, 172], [540, 92]].map(([x, y], i) => <circle key={x} className="lamp" style={{ "--i": i }} cx={x} cy={y} r="8" fill="#7fe0f0" />)}
  </Scene>
);

const Hotel = () => (
  <Scene id="hotel" from="#120e2a" mid="#4a1d4f" to="#140a18">
    <circle className="halo" cx="430" cy="110" r="190" fill="url(#hotel-halo)" /><circle cx="430" cy="110" r="38" fill="#fff0d6" />
    {[[60, 80], [150, 40], [240, 96], [560, 60], [600, 170], [100, 170], [510, 210]].map(([x, y], i) => <circle key={x} className="lamp" style={{ "--i": i }} cx={x} cy={y} r="2.6" fill="#fff" />)}
    <path d="M110 250h110v210H110zM420 250h110v210H420z" fill="#2c1236" /><path d="M214 176h212v284H214z" fill="#3b1741" /><path d="M200 176l120-62 120 62z" fill="url(#hotel-lit)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} className="lamp" style={{ "--i": (i * 5) % 7 }} d={`M${238 + (i % 4) * 44} ${238 + Math.floor(i / 4) * 58}v-20a14 14 0 0 1 28 0v20z`} fill="#ffb877" />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} className="lamp" style={{ "--i": (i * 3) % 7 }} x={(i % 4 < 2 ? 128 : 438) + (i % 2) * 44} y={274 + Math.floor(i / 4) * 56} width="26" height="32" fill="#e8784e" />)}
    <path d="M286 460v-54a34 34 0 0 1 68 0v54z" fill="#fff0d6" /><path d="M0 460h640v100H0z" fill="#12070f" /><path d="M286 460h68l70 100H216z" fill="#ff8a5c" opacity=".35" />
  </Scene>
);

const Paw = ({ t, fill }) => <g transform={t} fill={fill}><ellipse cx="-58" cy="-26" rx="21" ry="30" transform="rotate(-24 -58 -26)" /><ellipse cx="-21" cy="-62" rx="22" ry="33" transform="rotate(-7 -21 -62)" /><ellipse cx="21" cy="-62" rx="22" ry="33" transform="rotate(7 21 -62)" /><ellipse cx="58" cy="-26" rx="21" ry="30" transform="rotate(24 58 -26)" /><path d="M0-14c30 0 58 34 58 60 0 30-30 28-58 20-28 8-58 10-58-20 0-26 28-60 58-60z" /></g>;
const Puppy = () => (
  <Scene id="puppy" from="#ff8a5c" mid="#e2412c" to="#3a0d18">
    <circle className="halo" cx="320" cy="215" r="260" fill="url(#puppy-halo)" />
    {["translate(90 430) rotate(28) scale(.5)", "translate(150 300) rotate(18) scale(.46)", "translate(96 160) rotate(32) scale(.5)", "translate(530 120) rotate(-20) scale(.5)", "translate(490 270) rotate(24) scale(.46)", "translate(560 400) rotate(12) scale(.5)"].map((t, i) => <g key={t} className="lamp" style={{ "--i": i }}><Paw t={t} fill="#7a1526" /></g>)}
    <g className="beat"><Paw t="translate(326 232) scale(1.18)" fill="#5a0f1f" /><Paw t="translate(320 222) scale(1.18)" fill="#fff0d6" /></g>
  </Scene>
);

const posters = { school: School, care: Care, estate: Estate, hotel: Hotel, puppy: Puppy };
export default posters;
