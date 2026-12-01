type Props = {
  labels: readonly string[];
  values: number[]; // each in [0, 1]
  compare?: number[]; // optional second series (e.g. a saved signature)
  size?: number;
};

/** Lightweight SVG radar chart. No dependencies, renders on the server or client. */
export default function RadarChart({ labels, values, compare, size = 260 }: Props) {
  const c = size / 2;
  const r = c - 42;
  const n = labels.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, v: number) => [c + Math.cos(angle(i)) * r * v, c + Math.sin(angle(i)) * r * v];
  const path = (vals: number[]) =>
    vals.map((v, i) => point(i, Math.max(0.04, v)).map((x) => x.toFixed(1)).join(",")).join(" ");

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="h-auto w-full max-w-[300px]"
      role="img"
      aria-label={`Signature radar: ${labels.map((l, i) => `${l} ${Math.round(values[i] * 100)}%`).join(", ")}`}
    >
      {[0.25, 0.5, 0.75, 1].map((ring) => (
        <polygon
          key={ring}
          points={labels.map((_, i) => point(i, ring).join(",")).join(" ")}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
        />
      ))}
      {labels.map((_, i) => {
        const [x, y] = point(i, 1);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="rgba(255,255,255,0.08)" />;
      })}
      {compare && (
        <polygon
          points={path(compare)}
          fill="rgba(129,140,248,0.12)"
          stroke="rgb(129,140,248)"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
      )}
      <polygon
        points={path(values)}
        fill="rgba(52,211,153,0.18)"
        stroke="rgb(52,211,153)"
        strokeWidth={2}
        strokeLinejoin="round"
        style={{ transition: "all 300ms ease" }}
      />
      {labels.map((label, i) => {
        const [x, y] = point(i, 1.22);
        return (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-white/60"
            style={{ fontSize: 11 }}
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}
