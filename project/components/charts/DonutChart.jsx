import React from "react";

const C = ["var(--gs-chart-1)","var(--gs-chart-2)","var(--gs-chart-3)","var(--gs-chart-4)","var(--gs-chart-5)"];

function polarXY(cx, cy, r, angle) {
  return { x: cx + r * Math.sin(angle), y: cy - r * Math.cos(angle) };
}

function slicePath(cx, cy, R, r, a1, a2) {
  const o1 = polarXY(cx, cy, R, a1), o2 = polarXY(cx, cy, R, a2);
  const i1 = polarXY(cx, cy, r, a1), i2 = polarXY(cx, cy, r, a2);
  const large = a2 - a1 > Math.PI ? 1 : 0;
  return [
    `M${o1.x} ${o1.y}`,
    `A${R} ${R} 0 ${large} 1 ${o2.x} ${o2.y}`,
    `L${i2.x} ${i2.y}`,
    `A${r} ${r} 0 ${large} 0 ${i1.x} ${i1.y}`,
    `Z`,
  ].join(" ");
}

/**
 * DonutChart — segmented donut with center label and hover tooltip.
 * SVG-based. Each segment maps to a data item. See token --gs-chart-* for series colors.
 */
export function DonutChart({
  data = [],           // [{ label, value, color? }]
  size = 220,
  innerRadius = 0.58,  // fraction of outer radius
  centerLabel = "",    // large text in hole center
  centerSub = "",      // small sub-text below center label
  style,
  ...rest
}) {
  const [tip, setTip] = React.useState(null);
  const [hovered, setHovered] = React.useState(null);

  const cx = size / 2, cy = size / 2;
  const R = size / 2 - 8;
  const r = R * innerRadius;

  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  let cumAngle = 0;

  const slices = data.map((d, i) => {
    const a1 = cumAngle;
    const a2 = cumAngle + (d.value / total) * 2 * Math.PI;
    cumAngle = a2;
    return { ...d, a1, a2, color: d.color || C[i % C.length], pct: Math.round((d.value / total) * 100) };
  });

  return (
    <div style={{ position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "16px", ...style }} {...rest}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
        style={{ fontFamily: "var(--gs-font)", display: "block" }}>

        {slices.map((s, i) => (
          <path key={i}
            d={slicePath(cx, cy, R, r, s.a1, s.a2)}
            fill={s.color}
            opacity={hovered === null || hovered === i ? (hovered === i ? 1 : 0.85) : 0.45}
            style={{ cursor: "default", transition: "opacity 120ms ease" }}
            onMouseEnter={(e) => { setHovered(i); setTip({ label: s.label, value: s.value, pct: s.pct, color: s.color, ex: e.clientX, ey: e.clientY }); }}
            onMouseMove={(e) => setTip(t => t ? { ...t, ex: e.clientX, ey: e.clientY } : null)}
            onMouseLeave={() => { setHovered(null); setTip(null); }}
          />
        ))}

        {/* Center label */}
        {centerLabel && (
          <>
            <text x={cx} y={cy - (centerSub ? 8 : 0)} textAnchor="middle" dominantBaseline="middle"
              fontSize={28} fontWeight={700} fill="var(--gs-text-primary)" style={{ fontFamily: "var(--gs-font)" }}>
              {centerLabel}
            </text>
            {centerSub && (
              <text x={cx} y={cy + 22} textAnchor="middle" dominantBaseline="middle"
                fontSize={11} fill="var(--gs-chart-label)" style={{ fontFamily: "var(--gs-font)" }}>
                {centerSub}
              </text>
            )}
          </>
        )}
      </svg>

      {/* Legend */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", justifyContent: "center", maxWidth: size + 40 }}>
        {slices.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: s.color, flex: "none" }} />
            <span style={{ fontSize: "12px", color: "var(--gs-chart-label)", fontFamily: "var(--gs-font)" }}>{s.label}</span>
            <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--gs-text-primary)", fontFamily: "var(--gs-font)" }}>{s.pct}%</span>
          </div>
        ))}
      </div>

      {tip && (
        <div style={{
          position: "fixed", left: tip.ex + 12, top: tip.ey - 48, zIndex: 100, pointerEvents: "none",
          background: "var(--gs-tooltip-bg)", border: "1px solid var(--gs-tooltip-border)",
          borderRadius: "var(--gs-tooltip-radius)", padding: "8px 12px", boxShadow: "var(--gs-tooltip-shadow)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: tip.color, flex: "none" }} />
            <span style={{ fontSize: "11px", color: "var(--gs-text-muted)" }}>{tip.label}</span>
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--gs-text-primary)" }}>{tip.value}</div>
          <div style={{ fontSize: "11px", color: "var(--gs-text-muted)", marginTop: "2px" }}>{tip.pct}%</div>
        </div>
      )}
    </div>
  );
}
