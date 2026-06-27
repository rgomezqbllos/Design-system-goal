import React from "react";

/**
 * Sparkline — minimal inline trend line with no axes or labels.
 * Use inside KPI cards, table cells, or stat rows to show trend direction.
 */
export function Sparkline({
  data = [],          // array of numbers, or [{x,y}]
  width = 80,
  height = 32,
  color = "var(--gs-chart-1)",
  area = true,
  strokeWidth = 1.5,
  style,
  ...rest
}) {
  if (!data.length) return null;

  // Normalize to [{x,y}]
  const pts = data.map((d, i) => typeof d === "number" ? { x: i, y: d } : d);
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  const yMin = Math.min(...ys), yMax = Math.max(...ys);
  const pad = 2;

  const sx = (x) => pad + ((x - xMin) / ((xMax - xMin) || 1)) * (width - pad * 2);
  const sy = (y) => (height - pad) - ((y - yMin) / ((yMax - yMin) || 1)) * (height - pad * 2);

  const sorted = [...pts].sort((a, b) => a.x - b.x);
  const polyPts = sorted.map(p => `${sx(p.x)},${sy(p.y)}`).join(" ");
  const areaD = `M${sx(sorted[0].x)},${height - pad} ` +
    sorted.map(p => `L${sx(p.x)},${sy(p.y)}`).join(" ") +
    ` L${sx(sorted[sorted.length - 1].x)},${height - pad} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: "inline-block", verticalAlign: "middle", ...style }}
      {...rest}
    >
      {area && <path d={areaD} fill={color} fillOpacity={0.15} />}
      <polyline
        points={polyPts}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
