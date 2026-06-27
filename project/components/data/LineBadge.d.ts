import React from "react";

export interface LineBadgeProps {
  /** Line/route code, e.g. "L4_R1". */
  children: React.ReactNode;
  /** Override fill color (e.g. a per-line color). Default teal. */
  color?: string;
  style?: React.CSSProperties;
}

/** Compact solid-teal line/route identifier with dark text. */
export function LineBadge(props: LineBadgeProps): JSX.Element;
