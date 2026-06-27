import React from "react";

export interface EyebrowProps {
  children: React.ReactNode;
  /** Override color — defaults to bright teal. Use muted grey for sub-eyebrows. */
  color?: string;
  style?: React.CSSProperties;
}

/** Uppercase teal kicker label above hero titles & section headers. */
export function Eyebrow(props: EyebrowProps): JSX.Element;
