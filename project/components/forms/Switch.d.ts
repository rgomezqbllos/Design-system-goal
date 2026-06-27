import React from "react";

export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  style?: React.CSSProperties;
}

/** goalbus toggle — teal track on, muted off, white thumb. Controlled. */
export function Switch(props: SwitchProps): JSX.Element;
