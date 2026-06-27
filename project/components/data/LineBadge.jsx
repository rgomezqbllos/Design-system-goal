import React from "react";

/**
 * LineBadge — compact solid-teal identifier for transit lines/routes, e.g. "L4_R1".
 * Dark text on teal, 4px radius. See Design.md §9.3. */
export function LineBadge({ children, color = "var(--gs-accent-base)", style, ...rest }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: color,
        color: "var(--gs-bg-deep)",
        fontFamily: "var(--gs-font)",
        fontSize: "12px",
        fontWeight: 700,
        letterSpacing: "0.5px",
        padding: "2px 8px",
        borderRadius: "var(--gs-radius-sm)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
