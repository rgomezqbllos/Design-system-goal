import React from "react";

/**
 * @startingPoint section="Brand" subtitle="Identity transit-map graphic" viewport="560x440"
 * Props for the NetworkMap identity graphic.
 */
export interface NetworkMapProps {
  width?: number;
  height?: number;
  /** Must stay ≤ 0.5 per brand rules. */
  opacity?: number;
  style?: React.CSSProperties;
}

/** Abstract transit-map graphic — the goalbus identity element. Position top-right, opacity 0.5. */
export function NetworkMap(props: NetworkMapProps): JSX.Element;
