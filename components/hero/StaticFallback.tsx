"use client";

import { useEffect, useRef, useState } from "react";
import { CAMERA } from "./config";
import styles from "./OutrunHero.module.css";

type V3 = [number, number, number];

/**
 * The same cube-in-sphere, drawn once as a static SVG for browsers without WebGL.
 * It uses plain math instead of three.js so this file stays tiny.
 *
 * It is also the poster the WebGL scene fades in over (HeroCanvasLoader): on a slow phone three.js
 * takes seconds to arrive, and without it the top of the hero is black until then. So it draws
 * the scene's horizon and grid floor too, placed from the same slot the 3D camera frames the
 * sphere into, so the real scene lands where the poster already was.
 */
const DRAWING = (() => {
  // For a unit sphere the inscribed cube's half side is 1/√3, which is also each component of the unit diagonal.
  const h = 1 / Math.sqrt(3);
  const up: V3 = [h, h, h];
  const a: V3 = [1 / Math.SQRT2, -1 / Math.SQRT2, 0];
  const b: V3 = [
    up[1] * a[2] - up[2] * a[1],
    up[2] * a[0] - up[0] * a[2],
    up[0] * a[1] - up[1] * a[0],
  ];
  const dot = (p: V3, q: V3) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  const spin = 0.95;
  const pitch = -0.2;

  // Stand the cube on a corner, spin it about the vertical, then tilt for a slightly low viewpoint.
  const project = (v: V3): V3 => {
    const x = dot(v, a);
    const y = dot(v, up);
    const z = dot(v, b);
    const x2 = x * Math.cos(spin) - z * Math.sin(spin);
    const z2 = x * Math.sin(spin) + z * Math.cos(spin);
    const y3 = y * Math.cos(pitch) - z2 * Math.sin(pitch);
    const z3 = y * Math.sin(pitch) + z2 * Math.cos(pitch);
    return [x2, -y3, z3];
  };

  const faces: { corners: V3[]; normal: V3 }[] = [];
  for (let axis = 0; axis < 3; axis++) {
    for (const sign of [-1, 1]) {
      const [u, w] = [0, 1, 2].filter((i) => i !== axis);
      const corners = (
        [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ] as const
      ).map(([cu, cw]) => {
        const v: V3 = [0, 0, 0];
        v[axis] = sign * h;
        v[u] = cu * h;
        v[w] = cw * h;
        return project(v);
      });
      const n: V3 = [0, 0, 0];
      n[axis] = sign;
      faces.push({ corners, normal: project(n) });
    }
  }

  return faces
    .filter((f) => f.normal[2] > 0)
    .map((f) => ({
      points: f.corners,
      shade: 0.045 + Math.max(0, -f.normal[1]) * 0.08 + Math.max(0, -f.normal[0]) * 0.035,
    }));
})();

interface Box {
  cx: number;
  cy: number;
  r: number;
  /** The hero's own size. */
  w: number;
  h: number;
}

/** Where the 3D scene's horizon sits, below the sphere: measured from the scene at desktop and phone sizes. */
const HORIZON_BELOW_CENTER = 1.17;
/** Grid rows, by depth: each row sits at 1/depth of the way from the horizon to the bottom edge. */
const ROW_DEPTHS = [22, 15, 11, 8.5, 6.6, 5.2, 4.1, 3.2, 2.5, 1.95, 1.5, 1.15, 0.9];
/** Grid columns either side of the vanishing point. */
const COLUMNS = 10;

export function StaticFallback() {
  const svg = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<Box | null>(null);

  useEffect(() => {
    const host = svg.current?.closest<HTMLElement>("[data-hero]");
    const slot = host?.querySelector<HTMLElement>("[data-hero-slot]");
    if (!host || !slot) return;
    const ro = new ResizeObserver(() => {
      const s = slot.getBoundingClientRect();
      const h = host.getBoundingClientRect();
      setBox({
        cx: s.left - h.left + s.width / 2,
        cy: s.top - h.top + s.height / 2,
        r: (Math.min(s.width, s.height) / 2) * CAMERA.slotFill,
        w: h.width,
        h: h.height,
      });
    });
    ro.observe(host);
    ro.observe(slot);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={svg} className={styles.fallback} aria-hidden="true">
      <defs>
        <linearGradient id="hero-fallback-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff2a8c" stopOpacity="0" />
          <stop offset="1" stopColor="#ff2a8c" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id="hero-fallback-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a0a30" />
          <stop offset="0.35" stopColor="#0a0410" />
          <stop offset="1" stopColor="#030108" />
        </linearGradient>
      </defs>
      {box && <Floor box={box} />}
      {box && (
        <g transform={`translate(${box.cx} ${box.cy}) scale(${box.r})`}>
          <Orb idPrefix="hero-fallback" />
        </g>
      )}
    </svg>
  );
}

/** The horizon's glow and the grid floor running from it to the bottom edge, in the scene's pinks. */
function Floor({ box }: { box: Box }) {
  const horizon = Math.min(box.cy + box.r * HORIZON_BELOW_CENTER, box.h - 40);
  const depth = box.h - horizon;
  const vx = box.w / 2;
  // At the bottom edge the columns are this far apart; they all meet at the vanishing point.
  const spread = Math.max(box.w, 900) * 0.16;
  return (
    <g>
      <rect x={0} y={horizon - box.h * 0.28} width={box.w} height={box.h * 0.28} fill="url(#hero-fallback-sky)" />
      <rect x={0} y={horizon} width={box.w} height={depth} fill="url(#hero-fallback-floor)" />
      <g stroke="#ff2a8c" strokeWidth={1} vectorEffect="non-scaling-stroke">
        {ROW_DEPTHS.map((z) => (
          <line
            key={z}
            x1={0}
            x2={box.w}
            y1={horizon + depth / z}
            y2={horizon + depth / z}
            strokeOpacity={Math.min(0.75, 0.18 + 0.5 / z)}
          />
        ))}
        {Array.from({ length: COLUMNS * 2 + 1 }, (_, i) => i - COLUMNS).map((k) => (
          <line key={k} x1={vx} y1={horizon} x2={vx + k * spread} y2={box.h} strokeOpacity={0.45} />
        ))}
      </g>
      {/* The horizon: a soft pink band, then the hot line along it. */}
      <rect x={0} y={horizon - 6} width={box.w} height={12} fill="#ff2a8c" opacity={0.35} />
      <rect x={0} y={horizon - 1} width={box.w} height={2} fill="#ffc2ea" />
    </g>
  );
}

/** The W mark (public/brand/wiedel-mark.svg), its two polygons scaled to a unit-wide box. */
const MARK = (() => {
  const box = { x: 28.13, y: 72.69, w: 169.21, h: 100.35 };
  const polygons = [
    [67.61, 72.69, 28.13, 72.69, 86.07, 173.04, 105.81, 138.85, 71.07, 78.69],
    [144.01, 72.69, 81.46, 72.69, 139.4, 173.04, 197.34, 72.69],
  ];
  return {
    aspect: box.h / box.w,
    polygons: polygons.map((flat) => {
      const pts: [number, number][] = [];
      for (let i = 0; i < flat.length; i += 2) pts.push([(flat[i] - box.x) / box.w, (flat[i + 1] - box.y) / box.h]);
      return pts;
    }),
  };
})();

type P2 = [number, number];
const sub = (a: P2, b: P2): P2 => [a[0] - b[0], a[1] - b[1]];

/**
 * Maps the mark onto one cube face, as the 3D cube cuts it into its sky-facing faces. The face is
 * a parallelogram on screen, spanned by its two edge vectors from its center.
 *  - A side face (one edge near vertical) carries the mark like a label on the side of a box: its
 *    across runs along the receding edge, its down along the upright one.
 *  - The top face has no upright edge, so, as the 3D cube rolls each mark to read upright, the
 *    mark is turned within the face until its own down lands straight down the screen.
 */
function markOnFace(corners: V3[]) {
  const ring: P2[] = corners.map((c) => [c[0], c[1]]);
  const center: P2 = [ring.reduce((a, c) => a + c[0], 0) / 4, ring.reduce((a, c) => a + c[1], 0) / 4];
  const e1 = sub(ring[1], ring[0]);
  const e2 = sub(ring[3], ring[0]);
  const upright = (v: P2) => Math.abs(v[1]) / Math.hypot(...v);
  const width = 0.52;
  const height = width * MARK.aspect;
  let across: P2;
  let down: P2;
  if (Math.max(upright(e1), upright(e2)) > 0.9) {
    // Side face: down is the upright edge pointing down the screen, across the other pointing right.
    const [v, h] = upright(e1) > upright(e2) ? [e1, e2] : [e2, e1];
    down = v[1] > 0 ? v : [-v[0], -v[1]];
    across = h[0] > 0 ? h : [-h[0], -h[1]];
    across = [across[0] * width, across[1] * width];
    down = [down[0] * height, down[1] * height];
  } else {
    // Top face: in face coordinates, the direction that maps to straight down, and square to it the direction that maps to the right.
    let r = e1;
    let d = e2;
    if (r[0] * d[1] - r[1] * d[0] < 0) [r, d] = [d, r];
    const det = r[0] * d[1] - r[1] * d[0];
    const ql = Math.hypot(-d[0] / det, r[0] / det);
    const q: P2 = [-d[0] / det / ql, r[0] / det / ql];
    const p: P2 = [q[1], -q[0]];
    across = [(r[0] * p[0] + d[0] * p[1]) * width, (r[1] * p[0] + d[1] * p[1]) * width];
    down = [(r[0] * q[0] + d[0] * q[1]) * height, (r[1] * q[0] + d[1] * q[1]) * height];
  }
  const at = (u: number, v: number): P2 => [
    center[0] + across[0] * (u - 0.5) + down[0] * (v - 0.5),
    center[1] + across[1] * (u - 0.5) + down[1] * (v - 0.5),
  ];
  return MARK.polygons.map((poly) => poly.map(([u, v]) => at(u, v).join(",")).join(" "));
}

/** The corners every visible face shares, for the glints the 3D scene shows on the cube's vertices. */
const CORNERS = (() => {
  const seen = new Map<string, P2>();
  for (const face of DRAWING) for (const p of face.points) seen.set(`${p[0].toFixed(3)},${p[1].toFixed(3)}`, [p[0], p[1]]);
  return [...seen.values()];
})();

/** A few points of dust around the bubble, fixed so the drawing is the same every visit. */
const SPARKS: [number, number, number][] = [
  [-1.18, -0.42, 0.012],
  [1.22, -0.7, 0.016],
  [1.08, 0.55, 0.01],
  [-0.92, 0.98, 0.012],
  [0.18, -1.2, 0.01],
];

/**
 * The cube in its glass sphere at unit radius, centered on 0,0: scale it into place with a
 * transform. Drawn richly enough to stand in for the 3D scene: the glass's rim light and
 * highlight, the horizon reflected in its lower half, the cube's faces shaded with lit edges and
 * corner glints, and the W mark cut into every face that shows. Also the city pages' art
 * (site/HorizonArt.tsx). `idPrefix` keeps its gradient ids apart when two are on one page.
 */
export function Orb({ idPrefix }: { idPrefix: string }) {
  const id = (name: string) => `${idPrefix}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  return (
    <>
      <defs>
        <linearGradient id={id("rim")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#62f2ff" />
          <stop offset="0.5" stopColor="#b98cff" />
          <stop offset="1" stopColor="#ff3cb0" />
        </linearGradient>
        {/* The glass: clear in the middle, violet toward the edge, where light grazes it. */}
        <radialGradient id={id("glass")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.9" stopColor="#b98cff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffc2ea" stopOpacity="0.32" />
        </radialGradient>
        {/* The halo outside the rim: a gradient, never a blur (STANDARDS). */}
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.82" stopColor="#ff2a8c" stopOpacity="0" />
          <stop offset="0.9" stopColor="#ff2a8c" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ff2a8c" stopOpacity="0" />
        </radialGradient>
        {/* The horizon seen through the lower glass, pink rising to nothing. */}
        <linearGradient id={id("reflect")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff2a8c" stopOpacity="0" />
          <stop offset="0.55" stopColor="#ff2a8c" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffc2ea" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={id("face")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.09" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("glint")}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#62f2ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#62f2ff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("inside")}>
          <circle r={1} />
        </clipPath>
      </defs>

      <circle r={1.16} fill={url("halo")} />

      {/* Behind the cube, inside the glass: the reflected horizon and a few grid lines. */}
      <g clipPath={url("inside")}>
        <rect x={-1} y={0.28} width={2} height={0.72} fill={url("reflect")} />
        <g stroke="#ff5cc0" strokeOpacity={0.35} strokeWidth={1} vectorEffect="non-scaling-stroke">
          {[0.5, 0.64, 0.8, 0.97].map((y) => (
            <line key={y} x1={-1} x2={1} y1={y} y2={y} vectorEffect="non-scaling-stroke" />
          ))}
          {[-0.9, -0.45, 0, 0.45, 0.9].map((x) => (
            <line key={x} x1={x * 0.25} y1={0.36} x2={x * 1.6} y2={1} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </g>

      {/* The cube: shaded faces, a sheen from above, the W cut into each, lit edges. */}
      {DRAWING.map((face, i) => {
        const points = face.points.map((p) => `${p[0]},${p[1]}`).join(" ");
        return (
          <g key={i}>
            <polygon
              points={points}
              fill={`rgb(${Math.round(face.shade * 255)} ${Math.round(face.shade * 240)} ${Math.round(face.shade * 290)})`}
            />
            <polygon points={points} fill={url("face")} />
            {markOnFace(face.points).map((mark, j) => (
              <polygon
                key={j}
                points={mark}
                fill="#030108"
                fillOpacity={0.85}
                stroke="#62f2ff"
                strokeOpacity={0.4}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              />
            ))}
            <polygon
              points={points}
              fill="none"
              stroke="#62f2ff"
              strokeOpacity={0.55}
              strokeWidth={1.2}
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      {CORNERS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.045} fill={url("glint")} />
      ))}

      {/* The glass over it all: its tint, a long highlight at the upper left, a small one lower right, the rim. */}
      <circle r={1} fill={url("glass")} />
      <path
        d="M -0.78 -0.36 A 0.86 0.86 0 0 1 -0.3 -0.8"
        fill="none"
        stroke="#ffffff"
        strokeOpacity={0.55}
        strokeWidth={2.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <ellipse cx={0.6} cy={0.62} rx={0.07} ry={0.03} transform="rotate(-40 0.6 0.62)" fill="#ffffff" fillOpacity={0.5} />
      <circle r={1} fill="none" stroke={url("rim")} strokeOpacity={0.9} strokeWidth={1.6} vectorEffect="non-scaling-stroke" />

      {SPARKS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#ffc2ea" fillOpacity={0.8} />
      ))}
    </>
  );
}
