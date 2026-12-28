import type { Locale } from "@kelianc/shared";

/**
 * « Un monde à bâtir » — original generative dusk landscape, drawn from
 * Kélian's haiku. Inline SVG, no dependency, fully deterministic: all
 * randomness comes from a seeded PRNG evaluated once at module load, so the
 * artwork renders identically everywhere (no Math.random at render time).
 *
 * Meaning of the elements:
 * - layered mountain ridges (sum of sines + seeded jitter, smoothed): a world
 *   built methodically, code as craft;
 * - a large calm setting sun with a soft glow: « un homme apaisé »;
 * - five music staff lines across the sky doubling as lines of code, with
 *   notes drifting slowly upward: opera singing, piano, code that reads like
 *   a sentence;
 * - stars scattered as code punctuation ({ } ; : < > /): programming as
 *   second nature;
 * - a tiny lit laptop with one blinking LED on a front ridge: the old-laptop
 *   home server (Nextcloud, Immich, ClipCascade, kelianc.eu);
 * - a dark foreground band with a shimmering sun reflection: calm, fusion
 *   with nature.
 *
 * All motion is very slow and subtle, and fully disabled under
 * prefers-reduced-motion (see styles.css).
 */

/** Deterministic PRNG (mulberry32). */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Pt = [number, number];

const W = 800;
const H = 1000;

/** Smooth path through points (Catmull-Rom converted to cubic beziers). */
function smoothPath(pts: Pt[]): string {
  const first = pts[0];
  if (!first) return "";
  let d = `M ${first[0].toFixed(1)} ${first[1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i];
    const p2 = pts[i + 1];
    if (!p1 || !p2) continue;
    const p0 = pts[i - 1] ?? p1;
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** Ridge line: sum of sines + seeded jitter, sampled across the width. */
function ridge(rand: () => number, baseY: number, amp: number, phase: number): Pt[] {
  const pts: Pt[] = [];
  const f1 = 0.004 + rand() * 0.003;
  const f2 = 0.011 + rand() * 0.006;
  for (let x = 0; x <= W; x += 40) {
    const y =
      baseY +
      Math.sin(x * f1 + phase) * amp +
      Math.sin(x * f2 + phase * 2.3) * amp * 0.35 +
      (rand() - 0.5) * amp * 0.22;
    pts.push([x, y]);
  }
  return pts;
}

function ridgeYAt(pts: Pt[], x: number): number {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (!a || !b) continue;
    if (x >= a[0] && x <= b[0]) {
      const t = (x - a[0]) / (b[0] - a[0]);
      return a[1] + t * (b[1] - a[1]);
    }
  }
  const last = pts[pts.length - 1];
  return last ? last[1] : 0;
}

interface Ridge {
  d: string;
  fill: string;
  opacity: number;
}

interface Glyph {
  x: number;
  y: number;
  char: string;
  size: number;
  dur: number;
  delay: number;
}

// --- Deterministic scene, generated once at module load --------------------

const rand = mulberry32(20260228);

const ridgePts: Pt[][] = [
  ridge(rand, 545, 55, 0.7),
  ridge(rand, 635, 75, 2.1),
  ridge(rand, 735, 65, 4.2),
  ridge(rand, 880, 26, 1.3),
];

const ridgeStyles = [
  { fill: "#4a3a6e", opacity: 0.85 },
  { fill: "#33274f", opacity: 0.95 },
  { fill: "#221a38", opacity: 1 },
  { fill: "#0d0b1a", opacity: 1 },
];

const ridges: Ridge[] = ridgePts.map((pts, i) => {
  const style = ridgeStyles[i] ?? { fill: "#0d0b1a", opacity: 1 };
  return {
    d: `${smoothPath(pts)} L ${W} ${H} L 0 ${H} Z`,
    fill: style.fill,
    opacity: style.opacity,
  };
});

const SUN = { x: 545, y: 505, r: 82 };

const STAFF_Y = [196, 218, 240, 262, 284];

const NOTE_CHARS = ["♪", "♫", "♪", "♫"];
const notes: Glyph[] = NOTE_CHARS.map((char, i) => ({
  x: 120 + rand() * 560,
  y: (STAFF_Y[i % STAFF_Y.length] ?? 196) - 6 - rand() * 10,
  char,
  size: 20 + rand() * 8,
  dur: 22 + rand() * 8,
  delay: -rand() * 20,
}));

const STAR_CHARS = ["{", "}", ";", ":", "<", ">", "/"];
const stars: Glyph[] = Array.from({ length: 16 }, () => ({
  x: 40 + rand() * (W - 80),
  y: 50 + rand() * 330,
  char: STAR_CHARS[Math.floor(rand() * STAR_CHARS.length)] ?? "{",
  size: 11 + rand() * 8,
  dur: 4 + rand() * 5,
  delay: -rand() * 8,
}));

const LAPTOP_X = 232;
// Place the laptop on the third ridge, using its actual generated points.
const laptopBaseY = ridgeYAt(ridgePts[2] ?? [], LAPTOP_X) - 2;

const COPY = {
  fr: {
    title: "Un monde à bâtir — illustration générée par un algorithme",
    desc: "Paysage de crépuscule généré par un algorithme : montagnes en couches, grand soleil couchant, cinq lignes de portée portant des notes qui montent comme des étoiles, étoiles en ponctuation de code, et un petit ordinateur portable allumé sur une crête. Haïku : « Un monde à bâtir, / Fusion avec la nature — / Un homme apaisé. »",
  },
  en: {
    title: "A world to build — illustration generated by an algorithm",
    desc: "A dusk landscape generated by an algorithm: layered mountains, a large calm setting sun, five music staff lines carrying notes that drift upward like stars, stars made of code punctuation, and a tiny lit laptop on a ridge. Haiku: “A world to build, / fusion with nature — / a man at peace.”",
  },
} as const;

export default function HeroArtwork({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  return (
    <svg
      className="hero-artwork"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-labelledby="hero-artwork-title hero-artwork-desc"
    >
      <title id="hero-artwork-title">{copy.title}</title>
      <desc id="hero-artwork-desc">{copy.desc}</desc>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14112b" />
          <stop offset="45%" stopColor="#2e2350" />
          <stop offset="76%" stopColor="#6b3f5e" />
          <stop offset="100%" stopColor="#e8965a" />
        </linearGradient>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6c177" />
          <stop offset="55%" stopColor="#e8965a" />
          <stop offset="100%" stopColor="#e8965a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6c177" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#f6c177" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="reflection" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6c177" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f6c177" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect x="0" y="0" width={W} height={H} fill="url(#sky)" />

      {/* stars as code punctuation */}
      <g aria-hidden="true" fontFamily="ui-monospace, Menlo, monospace" fill="#f6c177">
        {stars.map((s, i) => (
          <text
            key={i}
            x={s.x}
            y={s.y}
            fontSize={s.size}
            className="twinkle"
            style={{ animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
          >
            {s.char}
          </text>
        ))}
      </g>

      {/* five music staff lines doubling as lines of code */}
      <g aria-hidden="true" stroke="#f6c177" strokeOpacity="0.3" strokeWidth="1">
        {STAFF_Y.map((y) => (
          <line key={y} x1="56" y1={y} x2={W - 56} y2={y} />
        ))}
      </g>

      {/* notes drifting slowly upward like stars */}
      <g aria-hidden="true" fill="#f6c177" fillOpacity="0.85">
        {notes.map((n, i) => (
          <text
            key={i}
            x={n.x}
            y={n.y}
            fontSize={n.size}
            className="note-drift"
            style={{ animationDuration: `${n.dur}s`, animationDelay: `${n.delay}s` }}
          >
            {n.char}
          </text>
        ))}
      </g>

      {/* calm setting sun with soft glow */}
      <circle cx={SUN.x} cy={SUN.y} r={SUN.r * 2.6} fill="url(#sunGlow)" className="glow-pulse" />
      <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#sunGrad)" />

      {/* layered mountain ridges */}
      {ridges.map((r, i) => (
        <path key={i} d={r.d} fill={r.fill} opacity={r.opacity} />
      ))}

      {/* shimmering sun reflection on the dark foreground band */}
      <g aria-hidden="true" className="shimmer">
        <rect x={SUN.x - 30} y="884" width="60" height="116" fill="url(#reflection)" />
        <rect x={SUN.x - 46} y="922" width="92" height="2" fill="#f6c177" opacity="0.35" />
        <rect x={SUN.x - 34} y="952" width="68" height="2" fill="#f6c177" opacity="0.25" />
        <rect x={SUN.x - 52} y="982" width="104" height="2" fill="#f6c177" opacity="0.18" />
      </g>

      {/* tiny lit laptop with one blinking LED on a front ridge */}
      <g aria-hidden="true" transform={`translate(${LAPTOP_X} ${laptopBaseY})`}>
        <rect x="-17" y="-24" width="34" height="22" rx="2" fill="#1a1526" stroke="#3a3050" strokeWidth="1" />
        <rect x="-14" y="-21" width="28" height="16" rx="1" fill="#f6c177" opacity="0.9" />
        <rect x="-21" y="-2" width="42" height="4" rx="1.5" fill="#2a2140" />
        <circle cx="16" cy="0" r="2.4" fill="#7ee0a3" className="led-blink" />
      </g>
    </svg>
  );
}
