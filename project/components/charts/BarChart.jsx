import React from "react";

const C = ["var(--gs-chart-1)","var(--gs-chart-2)","var(--gs-chart-3)","var(--gs-chart-4)","var(--gs-chart-5)"];

/**
 * BarChart — vertical or horizontal bar chart with single or grouped series.
 * SVG-based, uses design-system tokens. Hover shows tooltip.
 */
export function BarChart({
  data = [],           // [{ label, values: [n, ...] }]  or [{ label, value: n }]
  series = [],         // [{ label, color? }] — one entry per value index; omit for single series
  orientation = "vertical",   // "vertical" | "horizontal"
  width = 480,
  height = 260,
  yFormatter = (v) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v),
  style,
  ...rest
}) {
  const pad = { t: 16, r: 16, b: 48, l: 52 };
  if (orientation === "horizontal") { pad.l = 110; pad.b = 28; }
  const W = width - pad.l - pad.r;
  const H = height - pad.t - pad.b;

  // Normalize data
  const rows = data.map(d => ({ label: d.label, values: d.values || [d.value] }));
  const nSeries = Math.max(...rows.map(r => r.values.length));
  const allVals = rows.flatMap(r => r.values);
  const yMax = Math.max(...allVals) * 1.12 || 10;
  const sy = (v) => (v / yMax) * (orientation === "vertical" ? H : W);

  const groupW = orientation === "vertical" ? W / rows.length : H / rows.length;
  const barGap = 4;
  const barW = Math.max(4, (groupW - 8) / nSeries - barGap);

  const [tip, setTip] = React.useState(null);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => Math.round(yMax * f));

  return (
    <div style={{ position: "relative", display: "inline-block", ...style }} {...rest}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
        style={{ fontFamily: "var(--gs-font)", display: "block", overflow: "visible" }}>
        <g transform={`translate(${pad.l},${pad.t})`}>

          {orientation === "vertical" ? (
            <>
              {/* Y grid */}
              {yTicks.map((v, i) => (
                <g key={i}>
                  <line x1={0} y1={H - sy(v)} x2={W} y2={H - sy(v)} stroke="var(--gs-chart-grid)" strokeWidth={1} />
                  <text x={-8} y={H - sy(v)} textAnchor="end" dominantBaseline="middle" fontSize={10} fill="var(--gs-chart-label)">{yFormatter(v)}</text>
                </g>
              ))}
              {/* Baseline */}
              <line x1={0} y1={H} x2={W} y2={H} stroke="var(--gs-chart-axis)" strokeWidth={1} />
              {/* Bars */}
              {rows.map((row, ri) => (
                <g key={ri} transform={`translate(${ri * groupW + 4}, 0)`}>
                  <text x={groupW / 2 - 4} y={H + 14} textAnchor="middle" fontSize={10} fill="var(--gs-chart-label)">{row.label}</text>
                  {row.values.map((v, vi) => {
                    const color = (series[vi] && series[vi].color) || C[vi % C.length];
                    const bH = sy(v);
                    const x = vi * (barW + barGap);
                    return (
                      <rect key={vi} x={x} y={H - bH} width={barW} height={bH} fill={color} rx={2}
                        onMouseEnter={(e) => setTip({ label: (series[vi] && series[vi].label) || row.label, value: v, color, ex: e.clientX, ey: e.clientY })}
                        onMouseMove={(e) => setTip(t => t ? { ...t, ex: e.clientX, ey: e.clientY } : null)}
                        onMouseLeave={() => setTip(null)}
                        style={{ cursor: "default", opacity: 0.92 }}
                      />
                    );
                  })}
                </g>
              ))}
            </>
          ) : (
            <>
              {/* Horizontal bars */}
              {rows.map((row, ri) => {
                const y = ri * groupW + 4;
                return (
                  <g key={ri} transform={`translate(0, ${y})`}>
                    <text x={-8} y={groupW / 2 - 4} textAnchor="end" dominantBaseline="middle" fontSize={10} fill="var(--gs-chart-label)">{row.label}</text>
                    {row.values.map((v, vi) => {
                      const color = (series[vi] && series[vi].color) || C[vi % C.length];
                      const bW = sy(v);
                      const yOff = vi * (barW + barGap);
                      return (
                        <rect key={vi} x={0} y={yOff} width={bW} height={barW} fill={color} rx={2}
                          onMouseEnter={(e) => setTip({ label: (series[vi] && series[vi].label) || row.label, value: v, color, ex: e.clientX, ey: e.clientY })}
                          onMouseMove={(e) => setTip(t => t ? { ...t, ex: e.clientX, ey: e.clientY } : null)}
                          onMouseLeave={() => setTip(null)}
                          style={{ cursor: "default", opacity: 0.92 }}
                        />
                      );
                    })}
                  </g>
                );
              })}
              {/* Baseline */}
              <line x1={0} y1={0} x2={0} y2={H} stroke="var(--gs-chart-axis)" strokeWidth={1} />
              {/* X ticks */}
              {yTicks.map((v, i) => (
                <g key={i}>
                  <line x1={sy(v)} y1={0} x2={sy(v)} y2={H} stroke="var(--gs-chart-grid)" strokeWidth={1} />
                  <text x={sy(v)} y={H + 12} textAnchor="middle" fontSize={10} fill="var(--gs-chart-label)">{yFormatter(v)}</text>
                </g>
              ))}
            </>
          )}

          {/* Legend */}
          {series.length > 1 && series.map((s, si) => (
            <g key={si} transform={`translate(${si * 110}, ${H + (orientation === "vertical" ? 32 : 16)})`}>
              <rect x={0} y={0} width={8} height={8} rx={2} fill={s.color || C[si % C.length]} />
              <text x={12} y={8} fontSize={10} fill="var(--gs-chart-label)">{s.label}</text>
            </g>
          ))}
        </g>
      </svg>

      {tip && (
        <div style={{
          position: "fixed", left: tip.ex + 12, top: tip.ey - 44, zIndex: 100, pointerEvents: "none",
          background: "var(--gs-tooltip-bg)", border: "1px solid var(--gs-tooltip-border)",
          borderRadius: "var(--gs-tooltip-radius)", padding: "8px 12px", boxShadow: "var(--gs-tooltip-shadow)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: tip.color, flex: "none" }} />
            <span style={{ fontSize: "11px", color: "var(--gs-text-muted)" }}>{tip.label}</span>
          </div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--gs-text-primary)" }}>{tip.value}</div>
        </div>
      )}
    </div>
  );
}
