import React from "react";

/**
 * Surface card for goalbus UI — dark navy fill, hairline border, 4px radius.
 * See Design.md §5.5. */
export function Card({ children, padding = "16px 20px", interactive = false, style, ...rest }) {
  return (
    <div
      style={{
        background: "var(--gs-bg-card)",
        borderRadius: "var(--gs-radius-sm)",
        border: "1px solid var(--gs-line-card)",
        padding,
        transition: "border-color 120ms ease",
        cursor: interactive ? "pointer" : "default",
        ...style,
      }}
      onMouseEnter={interactive ? (e) => (e.currentTarget.style.borderColor = "var(--gs-accent-base)") : undefined}
      onMouseLeave={interactive ? (e) => (e.currentTarget.style.borderColor = "var(--gs-line-card)") : undefined}
      {...rest}
    >
      {children}
    </div>
  );
}
