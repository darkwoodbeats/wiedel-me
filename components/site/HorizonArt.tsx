import { Orb } from "@/components/hero/StaticFallback";
import styles from "./HorizonArt.module.css";

/** Equalizer bar heights, as a share of the tallest; a fixed pattern so the drawing is the same every visit. */
const BARS = [0.28, 0.42, 0.36, 0.58, 0.5, 0.74, 0.62, 0.9, 0.7, 1, 0.82, 0.66, 0.88, 0.6, 0.72, 0.48, 0.56, 0.38, 0.44, 0.3];
/** Grid rows by depth (1/depth of the way down the floor) and columns either side of the middle. */
const ROWS = [14, 9, 6.2, 4.4, 3.2, 2.35, 1.7, 1.25];
const COLUMNS = 9;

/**
 * The hero's world for the pages that open on plain type (music, the city pages): the horizon's
 * glow and grid floor across the bottom of the opening, and an object standing on it in the space
 * beside the heading. The city pages get the home page's orb; the music page gets an outrun sun
 * with an equalizer rising in front of it; a call to action (CallOut) stands on the floor alone.
 * All static SVG, no WebGL, so it costs next to nothing.
 */
export function HorizonArt({ art }: { art?: "orb" | "wave" }) {
  return (
    <div className={styles.world} aria-hidden="true">
      {art && (
        <div className={styles.object} data-art={art}>
          {art === "orb" ? <OrbArt /> : <WaveArt />}
        </div>
      )}
      <svg className={styles.floor} viewBox="0 0 1000 200" preserveAspectRatio="none">
        <g stroke="#ff2a8c" strokeWidth={1} vectorEffect="non-scaling-stroke">
          {ROWS.map((z) => (
            <line key={z} x1={0} x2={1000} y1={200 / z} y2={200 / z} strokeOpacity={Math.min(0.7, 0.16 + 0.55 / z)} vectorEffect="non-scaling-stroke" />
          ))}
          {Array.from({ length: COLUMNS * 2 + 1 }, (_, i) => i - COLUMNS).map((k) => (
            <line key={k} x1={500} y1={0} x2={500 + k * 150} y2={200} strokeOpacity={0.42} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
      <div className={styles.horizon} />
    </div>
  );
}

/**
 * The same object for phones, in the page's flow above the heading (HorizonArt's own copy is for
 * wide screens, beside the heading), standing on a short horizon of its own, the way the home
 * page's phone hero puts the orb above its horizon.
 */
export function PhoneArt({ art }: { art: "orb" | "wave" }) {
  return (
    <div className={styles.phoneArt} data-art={art} aria-hidden="true">
      {art === "orb" ? <OrbArt idPrefix="horizon-orb-phone" /> : <WaveArt idPrefix="horizon-wave-phone" />}
    </div>
  );
}

function OrbArt({ idPrefix = "horizon-orb" }: { idPrefix?: string }) {
  return (
    <svg viewBox="-1.25 -1.25 2.5 2.5" className={styles.svg}>
      <Orb idPrefix={idPrefix} />
    </svg>
  );
}

/** An outrun sun, cut by dark bands toward its foot, with neon equalizer bars rising in front of it. */
function WaveArt({ idPrefix = "horizon-wave" }: { idPrefix?: string }) {
  const id = (name: string) => `${idPrefix}-${name}`;
  const width = 600;
  const base = 400;
  const gap = 8;
  const barWidth = (width - gap * (BARS.length - 1)) / BARS.length;
  const sunY = base * 0.52;
  const sunR = base * 0.42;
  return (
    <svg viewBox={`0 0 ${width} ${base}`} className={styles.svg}>
      <defs>
        <linearGradient id={id("sun")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc2ea" />
          <stop offset="0.55" stopColor="#ff5cc0" />
          <stop offset="1" stopColor="#ff2a8c" />
        </linearGradient>
        <linearGradient id={id("bar")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#38e8ff" />
          <stop offset="0.7" stopColor="#62f2ff" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        {/* The sun's glow is a gradient, not a filter (STANDARDS: glows are gradients). */}
        <radialGradient id={id("sun-glow")}>
          <stop offset="0.6" stopColor="#ff2a8c" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff2a8c" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("sun-clip")}>
          <circle cx={width / 2} cy={sunY} r={sunR} />
        </clipPath>
      </defs>
      <circle cx={width / 2} cy={sunY} r={sunR * 1.35} fill={`url(#${id("sun-glow")})`} />
      <g clipPath={`url(#${id("sun-clip")})`}>
        <circle cx={width / 2} cy={sunY} r={sunR} fill={`url(#${id("sun")})`} />
        {/* The bands: night-colored stripes that thicken toward the horizon, inside the sun only. */}
        {[0.5, 0.6, 0.69, 0.77, 0.84, 0.9, 0.95].map((y, i) => (
          <rect key={y} x={0} y={base * y} width={width} height={2.5 + i * 2.4} fill="#12051c" />
        ))}
      </g>
      <g className={styles.bars}>
        {BARS.map((h, i) => {
          const height = h * base * 0.5;
          return (
            <rect
              key={i}
              x={i * (barWidth + gap)}
              y={base - height}
              width={barWidth}
              height={height}
              fill={`url(#${id("bar")})`}
              style={{ animationDelay: `${(i * 137) % 900}ms` }}
              className={styles.bar}
            />
          );
        })}
      </g>
    </svg>
  );
}
