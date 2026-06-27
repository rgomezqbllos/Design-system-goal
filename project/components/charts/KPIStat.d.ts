import React from "react";

export interface KPIStatItem {
  /** Icon element — use GBIcon or inline SVG */
  icon?: React.ReactNode;
  /** Main numeric value, e.g. 43 or "79%" */
  value: string | number;
  /** Unit suffix shown smaller, e.g. "h", "KM" */
  unit?: string;
  label: string;
  clickable?: boolean;
  onClick?: () => void;
}

export interface KPIStatProps {
  stats: KPIStatItem[];
  background?: string;
  style?: React.CSSProperties;
}

/**
 * @startingPoint section="Charts" subtitle="KPI metric strip with icons" viewport="700x120"
 * Horizontal strip of KPI metrics as seen in the goalbus Solution view.
 */
export function KPIStat(props: KPIStatProps): JSX.Element;
