import React from "react";

/**
 * GanttChart v3 — vehicle / driver scheduling Gantt chart for goalbus.
 *
 * Block types:
 *   service  → solid arrow-flanged block, just lineCode label
 *   deadhead → plain outlined rectangle (no arrow, no fill) — matches real suite
 *
 * Junction labels: time + stopCode rendered in the label zone below each row track.
 * Header: hour labels + tick marks (hour + 30-min intervals).
 *
 * See Design.md §9.3
 */
export function GanttChart({
  rows        = [],
  blocks      = [],
  timeStart   = 5,
  timeEnd     = 23,
  rowHeight   = 80,
  labelWidth  = 148,
  labels      = {},
  style,
  ...rest
}) {
  const L = { rowHeader: "Vehicle", deadheadTitle: "Empty trip", ...labels };
  const [tip, setTip] = React.useState(null);
  const span = timeEnd - timeStart;

  const fmt = (h) => {
    const hh = Math.floor(h) % 24;
    const mm = Math.round((h - Math.floor(h)) * 60);
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  };
  const toPct  = (h) => (h - timeStart) / span * 100;
  const toLeft = (h) => `${toPct(h)}%`;

  const ticks = [];
  for (let h = Math.ceil(timeStart); h <= timeEnd; h++) ticks.push(h);

  const halfTicks = [];
  for (let h = timeStart + 0.5; h < timeEnd; h += 0.5) {
    if (h !== Math.floor(h)) halfTicks.push(h);
  }

  const HEADER_H    = 36;
  const TRACK_TOP   = 10;
  const LABEL_H     = 28;
  const BLOCK_BOTTOM = LABEL_H;
  const LABEL_TOP   = rowHeight - LABEL_H + 4;
  const AW          = 11;

  const arrowPath = (dir) => dir === "left"
    ? `polygon(${AW}px 0, 100% 0, 100% 100%, ${AW}px 100%, 0 50%)`
    : `polygon(0 0, calc(100% - ${AW}px) 0, 100% 50%, calc(100% - ${AW}px) 100%, 0 100%)`;

  return (
    <div style={{ fontFamily: "var(--gs-font)", userSelect: "none", position: "relative", ...style }} {...rest}>

      {/* ── Header ── */}
      <div style={{ display: "flex" }}>
        <div style={{
          width: labelWidth, flex: "none",
          height: HEADER_H,
          background: "var(--gs-bg-card)",
          borderBottom: "1px solid var(--gs-line-row)",
          borderRight: "1px solid var(--gs-line-row)",
          display: "flex", alignItems: "center", padding: "0 16px",
        }}>
          <span style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2.5px", color: "var(--gs-text-muted)" }}>
            {L.rowHeader}
          </span>
        </div>
        <div style={{ flex: 1, height: HEADER_H, background: "var(--gs-bg-card)", borderBottom: "1px solid var(--gs-line-row)", position: "relative", overflow: "hidden" }}>
          {ticks.map(h => (
            <React.Fragment key={h}>
              <span style={{
                position: "absolute", left: toLeft(h), transform: "translateX(-50%)",
                top: 0, height: HEADER_H - 10, display: "flex", alignItems: "center",
                fontSize: "11px", color: "var(--gs-chart-label)", fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap", fontWeight: 600,
              }}>{fmt(h)}</span>
              <div style={{ position: "absolute", left: toLeft(h), bottom: 0, width: "1px", height: 8, background: "rgba(157,178,188,0.35)" }} />
            </React.Fragment>
          ))}
          {halfTicks.map(h => (
            <div key={h} style={{ position: "absolute", left: toLeft(h), bottom: 0, width: "1px", height: 4, background: "rgba(157,178,188,0.18)" }} />
          ))}
        </div>
      </div>

      {/* ── Rows ── */}
      {rows.map((row, ri) => {
        const rb = blocks.filter(b => b.rowId === row.id);
        const junctions = new Map();
        rb.forEach(b => {
          if (b.type !== "deadhead") {
            if (!junctions.has(b.start)) junctions.set(b.start, b.startStopCode);
            if (!junctions.has(b.end))   junctions.set(b.end,   b.endStopCode);
          }
        });
        return (
          <div key={row.id} style={{
            display: "flex", height: rowHeight,
            background: ri % 2 ? "rgba(157,178,188,0.02)" : "transparent",
            borderBottom: "1px solid var(--gs-line-row)",
          }}>
            {/* Label panel */}
            <div style={{
              width: labelWidth, flex: "none",
              borderRight: "1px solid var(--gs-line-row)",
              padding: "0 14px 0 16px",
              display: "flex", flexDirection: "column", justifyContent: "center", gap: "3px",
            }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--gs-text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.label}</div>
              {row.sublabel && <div style={{ fontSize: "11px", color: "var(--gs-text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.sublabel}</div>}
            </div>

            {/* Track */}
            <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
              {ticks.map(h => (
                <div key={h} style={{ position: "absolute", left: toLeft(h), top: 0, bottom: 0, width: "1px", background: "var(--gs-chart-grid)" }} />
              ))}

              {rb.map((b, bi) => {
                const isDH  = b.type === "deadhead";
                const left  = toPct(b.start);
                const w     = toPct(b.end) - toPct(b.start);
                const color = b.color || "var(--gs-gantt-block)";
                const dir   = b.direction === "left" ? "left" : "right";
                const gap   = w < 3 ? 1 : 2;
                const pos   = {
                  position: "absolute",
                  left:   `calc(${left}% + ${gap}px)`,
                  width:  `calc(${w}% - ${gap * 2}px)`,
                  top:    `${TRACK_TOP}px`,
                  bottom: `${BLOCK_BOTTOM}px`,
                };
                const ev = {
                  onMouseEnter: e => setTip({ b, isDH, ex: e.clientX, ey: e.clientY }),
                  onMouseMove:  e => setTip(t => t ? { ...t, ex: e.clientX, ey: e.clientY } : null),
                  onMouseLeave: ()=> setTip(null),
                };

                // Deadhead: plain outlined rect — border color matches adjacent service blocks
                if (isDH) return (
                  <div key={bi} {...ev} style={{
                    ...pos,
                    border: `1.5px solid ${b.color || "var(--gs-gantt-block)"}`,
                    borderRadius: "2px",
                    opacity: 0.5,
                    cursor: "default",
                  }} />
                );

                // Service: solid arrow block
                return (
                  <div key={bi} {...ev} style={{
                    ...pos,
                    background: color,
                    clipPath: arrowPath(dir),
                    display: "flex", alignItems: "center",
                    paddingLeft:  dir === "left"  ? `${AW + 8}px` : "9px",
                    paddingRight: dir === "right" ? `${AW + 8}px` : "9px",
                    overflow: "hidden", cursor: "default",
                  }}>
                    <span style={{ fontSize: "12px", fontWeight: 800, color: "var(--gs-gantt-block-text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {b.lineCode || b.label}
                    </span>
                  </div>
                );
              })}

              {/* Junction labels */}
              {[...junctions.entries()].map(([t, stopCode]) => {
                const pct = toPct(t);
                return (
                  <div key={`jct-${t}`} style={{
                    position: "absolute", left: `${pct}%`, top: `${LABEL_TOP}px`,
                    transform: "translateX(-50%)",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: "1px",
                    pointerEvents: "none", zIndex: 3,
                  }}>
                    <span style={{ fontSize: "9px", fontWeight: 600, color: "var(--gs-text-muted)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", lineHeight: 1.2 }}>{fmt(t)}</span>
                    {stopCode && <span style={{ fontSize: "9px", color: "rgba(157,178,188,0.45)", whiteSpace: "nowrap", lineHeight: 1.2 }}>{stopCode}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Tooltip */}
      {tip && (
        <div style={{
          position: "fixed", left: tip.ex + 14, top: tip.ey - 44, zIndex: 100, pointerEvents: "none",
          background: "var(--gs-tooltip-bg)", border: "1px solid var(--gs-tooltip-border)",
          borderRadius: "var(--gs-tooltip-radius)", padding: "8px 12px",
          boxShadow: "var(--gs-tooltip-shadow)",
        }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: tip.isDH ? "rgba(109,255,231,0.8)" : "var(--gs-text-primary)" }}>
            {tip.isDH ? (tip.b.label || L.deadheadTitle) : (tip.b.label || tip.b.lineCode)}
          </div>
          <div style={{ fontSize: "11px", color: "var(--gs-text-muted)", marginTop: "3px" }}>
            {fmt(tip.b.start)} – {fmt(tip.b.end)}
          </div>
          {(tip.b.startStopCode || tip.b.endStopCode) && (
            <div style={{ fontSize: "10px", color: "rgba(157,178,188,0.6)", marginTop: "2px" }}>
              {[tip.b.startStopCode, tip.b.endStopCode].filter(Boolean).join(" → ")}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
