import React from "react";

const C = ["var(--gs-chart-1)","var(--gs-chart-2)","var(--gs-chart-3)","var(--gs-chart-4)","var(--gs-chart-5)"];

/**
 * LineChart — multi-series time/value line chart with optional area fill.
 * SVG-based, uses design-system tokens. Hover dot shows tooltip.
 */
export function LineChart({
  series = [],       // [{ label, color?, data: [{ x, y }] }]
  width = 560,
  height = 260,
  area = false,
  xFormatter = (v) => v,
  yFormatter = (v) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v),
  style,
  ...rest
}) {
  const pad = { t: 16, r: 16, b: 40, l: 48 };
  const W = width - pad.l - pad.r;
  const H = height - pad.t - pad.b;

  const allX = series.flatMap(s => s.data.map(d => d.x));
  const allY = series.flatMap(s => s.data.map(d => d.y));
  const xMin = Math.min(...allX), xMax = Math.max(...allX);
  const yMax = Math.max(...allY) * 1.15 || 10;

  const sx = (x) => ((x - xMin) / ((xMax - xMin) || 1)) * W;
  const sy = (y) => H - (y / yMax) * H;

  const [tip, setTip] = React.useState(null);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => yMax * f);
  const uniqX = [...new Set(allX)].sort((a, b) => a - b);
  const xStep = Math.max(1, Math.ceil(uniqX.length / 6));

  return (
    <div style={{ position: "relative", display: "inline-block", ...style }} {...rest}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
        style={{ fontFamily: "var(--gs-font)", display: "block", overflow: "visible" }}>
        <g transform={`translate(${pad.l},${pad.t})`}>

          {/* Y gridlines + labels */}
          {yTicks.map((v, i) => (
            <g key={i}>
              <line x1={0} y1={sy(v)} x2={W} y2={sy(v)} stroke="var(--gs-chart-grid)" strokeWidth={1} />
              <text x={-8} y={sy(v)} textAnchor="end" dominantBaseline="middle" fontSize={10} fill="var(--gs-chart-label)">
                {yFormatter(Math.round(v))}
              </text>
            </g>
          ))}

          {/* X axis */}
          <line x1={0} y1={H} x2={W} y2={H} stroke="var(--gs-chart-axis)" strokeWidth={1} />

          {/* X tick labels */}
          {uniqX.filter((_, i) => i % xStep === 0).map((x, i) => (
            <text key={i} x={sx(x)} y={H + 14} textAnchor="middle" fontSize={10} fill="var(--gs-chart-label)">
              {xFormatter(x)}
            </text>
          ))}

          {/* Series */}
          {series.map((s, si) => {
            const color = s.color || C[si % C.length];
            const pts = [...s.data].sort((a, b) => a.x - b.x);
            const polyPts = pts.map(d => `${sx(d.x)},${sy(d.y)}`).join(" ");
            const areaD = `M${sx(pts[0].x)},${H} ` + pts.map(d => `L${sx(d.x)},${sy(d.y)}`).join(" ") + ` L${sx(pts[pts.length - 1].x)},${H} Z`;
            return (
              <g key={si}>
                {area && <path d={areaD} fill={color} fillOpacity={0.12} />}
                <polyline points={polyPts} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                {pts.map((d, di) => (
                  <circle key={di} cx={sx(d.x)} cy={sy(d.y)} r={4}
                    fill={color} stroke="var(--gs-bg-deep)" strokeWidth={2}
                    onMouseEnter={(e) => setTip({ label: s.label, x: d.x, y: d.y, color, ex: e.clientX, ey: e.clientY })}
                    onMouseMove={(e) => setTip(t => t ? { ...t, ex: e.clientX, ey: e.clientY } : null)}
                    onMouseLeave={() => setTip(null)}
                    style={{ cursor: "default" }}
                  />
                ))}
              </g>
            );
          })}

          {/* Legend */}
          {series.length > 1 && series.map((s, si) => (
            <g key={si} transform={`translate(${si * 120}, ${H + 28})`}>
              <circle cx={5} cy={4} r={4} fill={s.color || C[si % C.length]} />
              <text x={14} y={8} fontSize={10} fill="var(--gs-chart-label)">{s.label}</text>
            </g>
          ))}
        </g>
      </svg>

      {/* Floating tooltip */}
      {tip && (
        <div style={{
          position: "fixed", left: tip.ex + 12, top: tip.ey - 48, zIndex: 100, pointerEvents: "none",
          background: "var(--gs-tooltip-bg)", border: "1px solid var(--gs-tooltip-border)",
          borderRadius: "var(--gs-tooltip-radius)", padding: "8px 12px",
          boxShadow: "var(--gs-tooltip-shadow)", minWidth: "90px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "999px", background: tip.color, flex: "none" }} />
            <span style={{ fontSize: "11px", color: "var(--gs-text-muted)" }}>{tip.label}</span>
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--gs-text-primary)" }}>{tip.y}</div>
          <div style={{ fontSize: "10px", color: "var(--gs-text-muted)", marginTop: "2px" }}>x = {tip.x}</div>
        </div>
      )}
    </div>
  );
}
