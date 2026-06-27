import React from "react";

function lerp(a, b, t) { return a + (b - a) * t; }

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function interpolateColor(t, fromHex, toHex) {
  const [r1, g1, b1] = hexToRgb(fromHex);
  const [r2, g2, b2] = hexToRgb(toHex);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r},${g},${b})`;
}

/**
 * Heatmap — 2D grid of colored cells, value-encoded from empty to full accent color.
 * Use for occupancy by hour/day, conflict matrices, or schedule density views.
 */
export function Heatmap({
  data = [],           // 2D array: data[row][col] = number
  xLabels = [],
  yLabels = [],
  width = 480,
  height = 240,
  colorFrom = "#0C102C",
  colorTo = "#6DFFE7",
  showValues = false,
  style,
  ...rest
}) {
  const [tip, setTip] = React.useState(null);

  const rows = data.length, cols = data[0]?.length || 0;
  if (!rows || !cols) return null;

  const padL = yLabels.length ? 80 : 8;
  const padB = xLabels.length ? 32 : 8;
  const padT = 8, padR = 8;

  const W = width - padL - padR;
  const H = height - padT - padB;
  const cellW = W / cols;
  const cellH = H / rows;

  const allVals = data.flat();
  const maxVal = Math.max(...allVals) || 1;
  const minVal = Math.min(...allVals);

  const norm = (v) => (v - minVal) / (maxVal - minVal || 1);

  return (
    <div style={{ position: "relative", display: "inline-block", ...style }} {...rest}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
        style={{ fontFamily: "var(--gs-font)", display: "block" }}>

        {/* Y labels */}
        {yLabels.map((label, ri) => (
          <text key={ri}
            x={padL - 8}
            y={padT + ri * cellH + cellH / 2}
            textAnchor="end" dominantBaseline="middle"
            fontSize={10} fill="var(--gs-chart-label)">
            {label}
          </text>
        ))}

        {/* X labels */}
        {xLabels.map((label, ci) => (
          <text key={ci}
            x={padL + ci * cellW + cellW / 2}
            y={padT + H + 16}
            textAnchor="middle" dominantBaseline="middle"
            fontSize={10} fill="var(--gs-chart-label)">
            {label}
          </text>
        ))}

        {/* Cells */}
        {data.map((row, ri) =>
          row.map((val, ci) => {
            const t = norm(val);
            const fill = interpolateColor(t, colorFrom, colorTo);
            const x = padL + ci * cellW;
            const y = padT + ri * cellH;
            return (
              <g key={`${ri}-${ci}`}>
                <rect
                  x={x + 1} y={y + 1}
                  width={cellW - 2} height={cellH - 2}
                  rx={2} fill={fill} fillOpacity={t < 0.05 ? 0.3 : 1}
                  onMouseEnter={(e) => setTip({ val, ri, ci, label: `${yLabels[ri] || ri}·${xLabels[ci] || ci}`, ex: e.clientX, ey: e.clientY })}
                  onMouseMove={(e) => setTip(t2 => t2 ? { ...t2, ex: e.clientX, ey: e.clientY } : null)}
                  onMouseLeave={() => setTip(null)}
                  style={{ cursor: "default" }}
                />
                {showValues && cellH > 18 && (
                  <text x={x + cellW / 2} y={y + cellH / 2}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize={Math.min(10, cellH / 2.5)}
                    fill={t > 0.5 ? "#00001B" : "var(--gs-chart-label)"}>
                    {val}
                  </text>
                )}
              </g>
            );
          })
        )}

        {/* Grid overlay */}
        {Array.from({ length: rows + 1 }, (_, i) => (
          <line key={`h${i}`}
            x1={padL} y1={padT + i * cellH}
            x2={padL + W} y2={padT + i * cellH}
            stroke="var(--gs-bg-deep)" strokeWidth={1.5}
          />
        ))}
        {Array.from({ length: cols + 1 }, (_, i) => (
          <line key={`v${i}`}
            x1={padL + i * cellW} y1={padT}
            x2={padL + i * cellW} y2={padT + H}
            stroke="var(--gs-bg-deep)" strokeWidth={1.5}
          />
        ))}
      </svg>

      {tip && (
        <div style={{
          position: "fixed", left: tip.ex + 12, top: tip.ey - 44, zIndex: 100, pointerEvents: "none",
          background: "var(--gs-tooltip-bg)", border: "1px solid var(--gs-tooltip-border)",
          borderRadius: "var(--gs-tooltip-radius)", padding: "8px 12px", boxShadow: "var(--gs-tooltip-shadow)",
        }}>
          <div style={{ fontSize: "11px", color: "var(--gs-text-muted)", marginBottom: "3px" }}>{tip.label}</div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--gs-text-primary)" }}>{tip.val}</div>
        </div>
      )}
    </div>
  );
}
