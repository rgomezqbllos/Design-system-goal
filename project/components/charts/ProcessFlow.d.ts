import React from "react";

export interface FlowStep {
  id: string | number;
  label: string;
  sublabel?: string;
  status?: "default" | "ok" | "warn" | "error" | "muted";
}

export interface ProcessFlowProps {
  steps: FlowStep[];
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/** Horizontal linear flow diagram — numbered step boxes connected by dashed arrows. */
export function ProcessFlow(props: ProcessFlowProps): JSX.Element;
