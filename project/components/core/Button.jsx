import React from "react";

/**
 * goalsystems CTA button. Primary = solid teal on deep navy. Outline = teal stroke.
 * Labels are always uppercase with letter-spacing. Radius 4px. See Design.md §5.2.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  as = "button",
  ...rest
}) {
  const sizes = {
    sm: { padding: "8px 16px", fontSize: "12px", minHeight: "32px" },
    md: { padding: "11px 28px", fontSize: "13px", minHeight: "40px" },
    lg: { padding: "15px 36px", fontSize: "14px", minHeight: "48px" },
  };

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    fontFamily: "var(--gs-font)",
    fontWeight: 700,
    letterSpacing: "var(--gs-track-label)",
    textTransform: "uppercase",
    borderRadius: "var(--gs-radius-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "background 120ms ease, border-color 120ms ease, opacity 120ms ease",
    whiteSpace: "nowrap",
    ...sizes[size],
  };

  const variants = {
    primary: {
      background: "var(--gs-accent-base)",
      color: "var(--gs-bg-deep)",
      border: "1px solid var(--gs-accent-base)",
    },
    outline: {
      background: "transparent",
      color: "var(--gs-accent-base)",
      border: "1px solid var(--gs-accent-base)",
    },
    ghost: {
      background: "transparent",
      color: "var(--gs-text-muted)",
      border: "1px solid var(--gs-line-vert)",
    },
  };

  const Tag = as;
  return (
    <Tag style={{ ...base, ...variants[variant] }} disabled={Tag === "button" ? disabled : undefined} {...rest}>
      {children}
    </Tag>
  );
}
