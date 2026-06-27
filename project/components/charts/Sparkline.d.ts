import React from "react";

export interface SparklineProps {
  /** Array of numbers or {x,y} points */
  data: (number | { x: number; y: number })[];
  width?: number;
  height?: number;
  color?: string;
  /** Fill area under line. Default true. */
  area?: boolean;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

/** Minimal inline trend indicator — no axes, no labels. Use inside stat rows or table cells. */
export function Sparkline(props: SparklineProps): JSX.Element;
