import React from "react";

export interface BarDatum {
  label: string;
  /** Single value for simple charts */
  value?: number;
  /** Multiple values for grouped charts */
  values?: number[];
}

export interface BarSeries { label: string; color?: string; }

export interface BarChartProps {
  data: BarDatum[];
  series?: BarSeries[];
  orientation?: "vertical" | "horizontal";
  width?: number;
  height?: number;
  yFormatter?: (v: number) => string;
  style?: React.CSSProperties;
}

/** Vertical or horizontal bar chart, single or grouped series. SVG-based. */
export function BarChart(props: BarChartProps): JSX.Element;
