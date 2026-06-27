import React from "react";

/**
 * Eyebrow / kicker label. Bright teal, uppercase, wide tracking. Sits above hero titles
 * and section headers. See Design.md §3.1. */
export function Eyebrow({ children, color = "var(--gs-accent-bright)", style, ...rest }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "var(--gs-font)",
        fontWeight: 700,
        fontSize: "var(--gs-size-eyebrow)",
        letterSpacing: "var(--gs-track-eyebrow)",
        textTransform: "uppercase",
        color,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
