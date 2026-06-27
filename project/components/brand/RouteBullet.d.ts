import React from "react";

export interface RouteBulletProps {
  /** Uppercase teal category, e.g. "FECHA", "HORA", "LUGAR". */
  label: string;
  /** Large white value, e.g. "Miércoles 22 de julio". */
  value: React.ReactNode;
  /** True for the final bullet — hides the connector below it. */
  last?: boolean;
  style?: React.CSSProperties;
}

/** Transit-stop detail row: circular node + connector, teal label, large white value. */
export function RouteBullet(props: RouteBulletProps): JSX.Element;
