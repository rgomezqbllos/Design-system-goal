import React from "react";

/**
 * @startingPoint section="Charts" subtitle="Vehicle / driver scheduling Gantt" viewport="700x320"
 */
export interface GanttRow {
  id: string | number;
  label: string;
  sublabel?: string;
}

export interface GanttBlock {
  rowId: string | number;
  /** Start time in decimal hours, e.g. 6.5 = 06:30 */
  start: number;
  /** End time in decimal hours */
  end: number;
  label?: string;
  lineCode?: string;
  /** Override block fill — default is --gs-gantt-block (teal) */
  color?: string;
  /**
   * "service" (default) — solid teal block with directional arrow flange.
   * "deadhead" — ghost/translucent outline block; empty/repositioning trip (no arrow).
   */
  type?: "service" | "deadhead";
  /**
   * Direction of travel — controls which end carries the arrow flange.
   * "right" (default) — arrow on right end → outbound / ida →
   * "left"            — arrow on left end  ← return / vuelta ←
   */
  direction?: "right" | "left";
  /** Stop/location code shown in the label zone below the track at block start. */
  startStopCode?: string;
  /** Stop/location code shown in the label zone below the track at block end. */
  endStopCode?: string;
}

/** i18n label overrides — pass any subset to localise */
export interface GanttLabels {
  rowHeader?: string;      // Column header. Default: "Vehicle"
  deadheadTitle?: string;  // Tooltip title for empty trips. Default: "Empty trip"
}

export interface GanttChartProps {
  rows: GanttRow[];
  blocks: GanttBlock[];
  timeStart?: number;
  timeEnd?: number;
  rowHeight?: number;
  labelWidth?: number;
  /** Override any UI string for localisation */
  labels?: GanttLabels;
  style?: React.CSSProperties;
}

/** Vehicle / driver scheduling Gantt chart. Teal service blocks over a time grid. */
export function GanttChart(props: GanttChartProps): JSX.Element;
