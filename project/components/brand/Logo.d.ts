import React from "react";

export interface LogoProps {
  /** Which logo file. goalsystems company (the full "goal" wordmark): white (dark bg) / anthracite (light bg) / color. goalbus product/tool: goalbus-white (dark bg) / goalbus-anthracite (light bg). Small "g" symbol (secondary signature): small-white (dark bg) / small-anthracite (light bg). Demo Day event: demoday-anthracite (dark bg) / demoday-white (light bg). */
  kind?: "white" | "anthracite" | "color" | "goalbus-white" | "goalbus-anthracite" | "small-white" | "small-anthracite" | "demoday-anthracite" | "demoday-white";
  /** Pixel height. Header min 56, inline 20. */
  height?: number;
  /** Override the asset path (point at where you copied the asset). */
  src?: string;
  alt?: string;
  style?: React.CSSProperties;
}

/** Renders an original goalsystems / goalbus / Demo Day logo file — never a text recreation. */
export function Logo(props: LogoProps): JSX.Element;
