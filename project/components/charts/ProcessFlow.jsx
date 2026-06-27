import React from "react";

const STATUS_COLOR = {
  default:  "var(--gs-accent-base)",
  ok:       "var(--gs-status-ok)",
  warn:     "var(--gs-status-warn)",
  error:    "var(--gs-status-error)",
  muted:    "var(--gs-line-vert)",
};

/**
 * ProcessFlow — horizontal linear flow diagram: numbered step boxes connected by arrows.
 * Use for onboarding flows, data pipelines, and operational process documentation.
 */
export function ProcessFlow({
  steps = [],      // [{ id, label, sublabel?, status?: "default"|"ok"|"warn"|"error"|"muted" }]
  width = 640,
  height = 140,
  style,
  ...rest
}) {
  const n = steps.length;
  if (!n) return null;

  const pad = { x: 24, y: 24 };
  const W = width - pad.x * 2;
  const H = height - pad.y * 2;
  const nodeW = Math.min(120, (W - (n - 1) * 32) / n);
  const nodeH = Math.min(64, H);
  const gap = (W - nodeW * n) / Math.max(n - 1, 1);
  const cy = pad.y + H / 2;

  return (
    <div style={{ position: "relative", display: "inline-block", ...style }} {...rest}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
        style={{ fontFamily: "var(--gs-font)", display: "block", overflow: "visible" }}>

        {steps.map((step, i) => {
          const x = pad.x + i * (nodeW + gap);
          const y = cy - nodeH / 2;
          const color = STATUS_COLOR[step.status || "default"];
          const nextX = x + nodeW;
          const arrowX = nextX + gap / 2;

          return (
            <g key={step.id || i}>
              {/* Connector arrow */}
              {i < n - 1 && (
                <g>
                  <line x1={nextX + 4} y1={cy} x2={nextX + gap - 4} y2={cy}
                    stroke="var(--gs-chart-axis)" strokeWidth={1.5} strokeDasharray="3 3" />
                  <polygon
                    points={`${nextX + gap - 2},${cy - 5} ${nextX + gap + 6},${cy} ${nextX + gap - 2},${cy + 5}`}
                    fill="var(--gs-chart-axis)"
                  />
                </g>
              )}

              {/* Node box */}
              <rect x={x} y={y} width={nodeW} height={nodeH}
                rx={4} fill="var(--gs-bg-card)"
                stroke={color} strokeWidth={1.5}
              />

              {/* Step number */}
              <circle cx={x + 16} cy={y + 16} r={9} fill={color} />
              <text x={x + 16} y={y + 16} textAnchor="middle" dominantBaseline="middle"
                fontSize={10} fontWeight={700} fill="var(--gs-bg-deep)">
                {i + 1}
              </text>

              {/* Label */}
              <text x={x + nodeW / 2} y={y + nodeH / 2 + (step.sublabel ? -7 : 0)}
                textAnchor="middle" dominantBaseline="middle"
                fontSize={12} fontWeight={700} fill="var(--gs-text-primary)">
                {step.label}
              </text>

              {/* Sublabel */}
              {step.sublabel && (
                <text x={x + nodeW / 2} y={y + nodeH / 2 + 11}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize={10} fill="var(--gs-chart-label)">
                  {step.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
