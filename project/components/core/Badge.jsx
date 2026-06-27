import React from "react";

/**
 * Pill badge with optional leading dot. Used for "Demo Day" event tags and status pills.
 * Outline teal on a faint teal wash. See Design.md §5.3. */
export function Badge({ children, dot = true, tone = "accent", style, ...rest }) {
  const tones = {
    accent: { color: "var(--gs-accent-bright)", border: "var(--gs-accent-base)", dotColor: "var(--gs-accent-bright)" },
    ok: { color: "var(--gs-status-ok)", border: "var(--gs-status-ok)", dotColor: "var(--gs-status-ok)" },
    warn: { color: "var(--gs-status-warn)", border: "var(--gs-status-warn)", dotColor: "var(--gs-status-warn)" },
    error: { color: "var(--gs-status-error)", border: "var(--gs-status-error)", dotColor: "var(--gs-status-error)" },
  };
  const t = tones[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "6px 16px",
        borderRadius: "var(--gs-radius-pill)",
        border: `1px solid ${t.border}`,
        background: "var(--gs-accent-wash)",
        color: t.color,
        fontFamily: "var(--gs-font)",
        fontSize: "13px",
        fontWeight: 700,
        letterSpacing: "var(--gs-track-label)",
        textTransform: "uppercase",
        ...style,
      }}
      {...rest}
    >
      {dot && (
        <span style={{ width: "6px", height: "6px", borderRadius: "999px", background: t.dotColor }} />
      )}
      {children}
    </span>
  );
}
