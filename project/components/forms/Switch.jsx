import React from "react";

/**
 * Switch — goalbus toggle. Teal track when on, muted track off, white thumb.
 * Controlled via `checked` + `onChange`. See Design.md §5.7. */
export function Switch({ checked = false, onChange, disabled = false, style, ...rest }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange && onChange(!checked)}
      style={{
        width: "40px",
        height: "22px",
        borderRadius: "999px",
        border: "none",
        padding: 0,
        position: "relative",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        background: checked ? "var(--gs-accent-base)" : "rgba(157,178,188,0.25)",
        transition: "background 140ms ease",
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "21px" : "3px",
          width: "16px",
          height: "16px",
          borderRadius: "999px",
          background: "var(--gs-text-primary)",
          transition: "left 140ms ease",
        }}
      />
    </button>
  );
}
