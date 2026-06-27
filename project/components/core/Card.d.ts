import React from "react";

export interface CardProps {
  children: React.ReactNode;
  /** CSS padding shorthand. Default "16px 20px". */
  padding?: string;
  /** When true, border highlights teal on hover. */
  interactive?: boolean;
  style?: React.CSSProperties;
}

/** Dark navy surface card with hairline border and 4px radius for goalbus UI. */
export function Card(props: CardProps): JSX.Element;
