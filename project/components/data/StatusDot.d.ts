import React from "react";

export interface StatusDotProps {
  tone?: "ok" | "warn" | "error" | "muted";
  /** Optional text label after the dot. */
  label?: string;
  /** Dot diameter in px. Default 8. */
  size?: number;
  style?: React.CSSProperties;
}

/** Small colored status indicator with optional label. */
export function StatusDot(props: StatusDotProps): JSX.Element;
