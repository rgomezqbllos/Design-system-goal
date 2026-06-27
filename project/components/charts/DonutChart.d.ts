import React from "react";

export interface DonutSlice {
  label: string;
  value: number;
  color?: string;
}

export interface DonutChartProps {
  data: DonutSlice[];
  /** Diameter in px. Default 220. */
  size?: number;
  /** Inner hole radius as fraction of outer. Default 0.58 (donut). Use 0 for pie. */
  innerRadius?: number;
  /** Large text in center hole */
  centerLabel?: string;
  /** Small sub-text below centerLabel */
  centerSub?: string;
  style?: React.CSSProperties;
}

/** Segmented donut (or pie) chart with center label, hover highlight, and legend. SVG-based. */
export function DonutChart(props: DonutChartProps): JSX.Element;
