import React from "react";

const TONES = {
  ok: "var(--gs-status-ok)",
  warn: "var(--gs-status-warn)",
  error: "var(--gs-status-error)",
  muted: "var(--gs-text-muted)",
};

/**
 * StatusDot — small status indicator with optional label. ok/warn/error/muted tones.
 * See Design.md §2.2. */
export function StatusDot({ tone = "ok", label, size = 8, style, ...rest }) {
  const color = TONES[tone];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", ...style }} {...rest}>
      <span style={{ width: `${size}px`, height: `${size}px`, borderRadius: "999px", background: color, flex: "none" }} />
      {label && (
        <span style={{ fontFamily: "var(--gs-font)", fontSize: "13px", fontWeight: 400, color: tone === "muted" ? "var(--gs-text-muted)" : "var(--gs-text-primary)" }}>
          {label}
        </span>
      )}
    </span>
  );
}
