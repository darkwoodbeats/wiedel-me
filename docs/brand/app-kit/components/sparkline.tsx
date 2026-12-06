// A small price line, oldest to newest, in the brand's light: magenta when the price rose, cyan when it fell.

export function Sparkline({ points, width = 120, height = 32, id }: { points: number[]; width?: number; height?: number; id: string }) {
  if (points.length < 2) return <span className="hud">new</span>;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const step = width / (points.length - 1);
  const xy = points.map((p, i) => [i * step, height - 5 - ((p - min) / span) * (height - 10)] as const);
  const first = points[0];
  const last = points[points.length - 1];
  const color = last > first ? "#ff5cc0" : last < first ? "#62f2ff" : "rgb(228 218 255 / 0.42)";
  const line = xy.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <svg viewBox={`-3 0 ${width + 6} ${height}`} width={width} height={height} aria-hidden className="overflow-visible">
      <defs>
        <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${line} ${width},${height}`} fill={`url(#fill-${id})`} />
      <polyline points={line} fill="none" stroke={color} strokeWidth={1.6} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
      <rect x={xy[xy.length - 1][0] - 2.5} y={xy[xy.length - 1][1] - 2.5} width={5} height={5} fill={color} />
    </svg>
  );
}
