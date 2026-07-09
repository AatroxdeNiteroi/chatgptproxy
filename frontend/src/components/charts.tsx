import { motion } from "framer-motion";

/** Stepped bar chart — used for the Omnivamp heal breakpoints. */
export function StepBars({
  data,
  active,
  max,
}: {
  data: { label: string; value: number; highlight?: boolean }[];
  active: number;
  max: number;
}) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 150 }}>
      {data.map((d, i) => {
        const h = (d.value / max) * 100;
        const isActive = i === active;
        return (
          <div
            key={i}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, height: "100%", justifyContent: "flex-end" }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 13,
                fontWeight: 600,
                color: isActive ? "var(--accent-2)" : d.highlight ? "var(--accent)" : "var(--dim)",
              }}
            >
              {d.value}
            </span>
            <motion.div
              initial={false}
              animate={{ height: `${h}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              style={{
                width: "100%",
                borderRadius: "var(--radius)",
                background: isActive
                  ? "linear-gradient(180deg, var(--accent-2), var(--accent-dark))"
                  : d.highlight
                  ? "color-mix(in srgb, var(--accent) 40%, var(--bg-3))"
                  : "var(--bg-3)",
                boxShadow: isActive ? "0 0 18px color-mix(in srgb, var(--accent) 55%, transparent)" : "none",
                border: isActive ? "1px solid var(--accent)" : "1px solid var(--rule)",
              }}
            />
            <span style={{ fontSize: 11, letterSpacing: "0.1em", color: isActive ? "var(--bone)" : "var(--faint)" }}>
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Smooth area/line chart with a moving marker — Sword Decimation curve. */
export function LineChart({
  points,
  markerX,
  yKey,
  height = 150,
}: {
  points: { x: number; y: number }[];
  markerX: number;
  yKey?: string;
  height?: number;
}) {
  const W = 300;
  const H = height;
  const pad = 6;
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys, 0);
  const maxY = Math.max(...ys);
  const sx = (x: number) => pad + ((x - minX) / (maxX - minX || 1)) * (W - pad * 2);
  const sy = (y: number) => H - pad - ((y - minY) / (maxY - minY || 1)) * (H - pad * 2);

  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ");
  const area = `${line} L${sx(maxX)},${H - pad} L${sx(minX)},${H - pad} Z`;
  const mx = sx(markerX);
  // interpolate y at markerX
  let my = sy(minY);
  for (let i = 1; i < points.length; i++) {
    if (markerX <= points[i].x) {
      const a = points[i - 1];
      const b = points[i];
      const t = (markerX - a.x) / (b.x - a.x || 1);
      my = sy(a.y + (b.y - a.y) * t);
      break;
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height }} aria-hidden="true">
      <defs>
        <linearGradient id={`fill-${yKey}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#fill-${yKey})`} />
      <path d={line} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
      <line x1={mx} y1={pad} x2={mx} y2={H - pad} stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx={mx} cy={my} r="5" fill="var(--accent-2)" stroke="var(--bg-0)" strokeWidth="2" />
    </svg>
  );
}

/** Animated posture bar with segment ticks for hits-to-break. */
export function PostureBar({
  perHit,
  postureMax,
  hits,
}: {
  perHit: number;
  postureMax: number;
  hits: number | null;
}) {
  const segs = hits ?? 0;
  return (
    <div>
      <div
        style={{
          position: "relative",
          height: 26,
          border: "1px solid var(--rule)",
          borderRadius: "var(--radius)",
          background: "var(--bg-1)",
          overflow: "hidden",
          display: "flex",
        }}
      >
        {segs > 0 &&
          Array.from({ length: segs }).map((_, i) => {
            const fillPct = Math.min(perHit, postureMax - i * perHit) / postureMax;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.06 }}
                style={{
                  width: `${fillPct * 100}%`,
                  borderRight: "1px solid var(--bg-0)",
                  background:
                    i === segs - 1
                      ? "repeating-linear-gradient(45deg, var(--accent-dark), var(--accent-dark) 6px, var(--accent) 6px, var(--accent) 12px)"
                      : "linear-gradient(90deg, var(--accent-dark), var(--accent))",
                }}
              />
            );
          })}
        {segs === 0 && (
          <div style={{ alignSelf: "center", paddingLeft: 12, color: "var(--faint)", fontSize: 13 }}>
            Sem Stagger — a barra nunca enche
          </div>
        )}
      </div>
    </div>
  );
}
