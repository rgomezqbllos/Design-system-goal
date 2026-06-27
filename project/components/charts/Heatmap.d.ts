import React from "react";

export interface HeatmapProps {
  /** 2D array: data[row][col] = numeric value */
  data: number[][];
  xLabels?: string[];
  yLabels?: string[];
  width?: number;
  height?: number;
  /** CSS color for zero/min cells */
  colorFrom?: string;
  /** CSS color for max cells */
  colorTo?: string;
  /** Show numeric value inside each cell */
  showValues?: boolean;
  style?: React.CSSProperties;
}

/** 2D heatmap grid — value-encoded color from empty to full accent. Hover shows tooltip. */
export function Heatmap(props: HeatmapProps): JSX.Element;
