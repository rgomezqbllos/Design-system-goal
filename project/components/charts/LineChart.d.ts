import React from "react";

export interface ChartPoint { x: number; y: number; }

export interface ChartSeries {
  label: string;
  color?: string;
  data: ChartPoint[];
}

/**
 * @startingPoint section="Charts" subtitle="Multi-series line / area chart" viewport="700x300"
 */
export interface LineChartProps {
  series: ChartSeries[];
  width?: number;
  height?: number;
  /** Fill area under each line. Default false. */
  area?: boolean;
  xFormatter?: (v: number) => string;
  yFormatter?: (v: number) => string;
  style?: React.CSSProperties;
}

/** Multi-series line (or area) chart. SVG-based, uses --gs-chart-* series tokens. */
export function LineChart(props: LineChartProps): JSX.Element;
