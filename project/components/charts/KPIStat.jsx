import React from "react";

/**
 * KPIStat — horizontal strip of KPI metrics as seen in the goalbus solution view.
 * Each stat: icon + large value + unit + label. Hairline separators between items.
 * Accepts any ReactNode as icon — use window.GBIcon or inline SVG.
 */
export function KPIStat({
  stats = [],          // [{ icon?, value, unit?, label, clickable?, onClick? }]
  background = "var(--gs-bg-card)",
  style,
  ...rest
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "stretch",
        background,
        border: "1px solid var(--gs-line-card)",
        borderRadius: "var(--gs-radius-sm)",
        fontFamily: "var(--gs-font)",
        overflow: "hidden",
        ...style,
      }}
      {...rest}
    >
      {stats.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <div style={{ width: "1px", background: "var(--gs-line-vert)", flex: "none", margin: "16px 0" }} />
          )}
          <div
            onClick={s.onClick}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "20px 16px",
              cursor: s.clickable || s.onClick ? "pointer" : "default",
              transition: "background 120ms ease",
              minWidth: "80px",
            }}
            onMouseEnter={s.clickable || s.onClick ? (e) => (e.currentTarget.style.background = "rgba(109,255,231,0.05)") : undefined}
            onMouseLeave={s.clickable || s.onClick ? (e) => (e.currentTarget.style.background = "transparent") : undefined}
          >
            {/* Icon */}
            {s.icon && (
              <div style={{ color: "var(--gs-kpi-icon-color)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {s.icon}
              </div>
            )}

            {/* Value + unit */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "3px" }}>
              <span style={{ fontSize: "var(--gs-kpi-value-size)", fontWeight: 700, color: "var(--gs-text-primary)", lineHeight: 1, letterSpacing: "-1px", fontVariantNumeric: "tabular-nums" }}>
                {s.value}
              </span>
              {s.unit && (
                <span style={{ fontSize: "14px", fontWeight: 400, color: "var(--gs-text-muted)" }}>
                  {s.unit}
                </span>
              )}
            </div>

            {/* Label */}
            <div style={{ fontSize: "var(--gs-kpi-label-size)", color: "var(--gs-text-muted)", textAlign: "center", letterSpacing: "0.5px", lineHeight: 1.3, maxWidth: "100%" }}>
              {s.label}
              {(s.clickable || s.onClick) && (
                <span style={{ marginLeft: "4px", color: "var(--gs-accent-bright)", fontSize: "10px" }}>›</span>
              )}
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
