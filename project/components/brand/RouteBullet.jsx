import React from "react";

/**
 * RouteBullet — the "transit stop" detail row. Circular node + vertical connector line,
 * an uppercase teal label and a large white value. Group several inside a relatively
 * positioned container; the connector links them. See Design.md §5.1. */
export function RouteBullet({ label, value, last = false, style, ...rest }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "flex-start",
        gap: "var(--gs-gap-node-text)",
        paddingBottom: last ? 0 : "var(--gs-gap-bullets)",
        ...style,
      }}
      {...rest}
    >
      {/* Connector line */}
      {!last && (
        <span
          style={{
            position: "absolute",
            left: "13px",
            top: "28px",
            bottom: "0",
            width: "2px",
            background: "linear-gradient(180deg, #6DFFE7 0%, #29CBB5 100%)",
            opacity: 0.55,
          }}
        />
      )}
      {/* Node */}
      <span
        style={{
          flex: "none",
          width: "28px",
          height: "28px",
          borderRadius: "999px",
          border: "2px solid var(--gs-accent-bright)",
          background: "var(--gs-bg-card)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1,
        }}
      >
        <span style={{ width: "9px", height: "9px", borderRadius: "999px", background: "var(--gs-accent-bright)" }} />
      </span>
      {/* Text */}
      <div>
        <div
          style={{
            fontFamily: "var(--gs-font)",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "var(--gs-track-eyebrow)",
            textTransform: "uppercase",
            color: "var(--gs-accent-bright)",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: "var(--gs-font)",
            fontSize: "var(--gs-size-data)",
            fontWeight: 700,
            color: "var(--gs-text-primary)",
            marginTop: "4px",
            lineHeight: 1.1,
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
