import React from "react";

/**
 * Navbar — goalbus top bar. Dark fill, hairline bottom border, logo at left followed by a
 * tenant separator + tenant name. Right-side `children` for actions. See Design.md §5.8. */
export function Navbar({ logoSrc = "assets/goal-logo-white.png", tenant, children, style, ...rest }) {
  return (
    <header
      style={{
        height: "var(--gs-navbar-h)",
        padding: "0 20px",
        background: "var(--gs-bg-card)",
        borderBottom: "1px solid var(--gs-line-nav)",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        fontFamily: "var(--gs-font)",
        ...style,
      }}
      {...rest}
    >
      <img src={logoSrc} alt="goalsystems" style={{ height: "20px", width: "auto", display: "block" }} />
      {tenant && (
        <>
          <span style={{ width: "1px", height: "20px", background: "rgba(157,178,188,0.30)" }} />
          <span style={{ fontSize: "13px", color: "var(--gs-text-muted)" }}>{tenant}</span>
        </>
      )}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
        {children}
      </div>
    </header>
  );
}
