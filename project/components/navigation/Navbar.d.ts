import React from "react";

export interface NavbarProps {
  /** Logo asset path. Default points at the white logo. */
  logoSrc?: string;
  /** Tenant / organization name shown after a separator. */
  tenant?: string;
  /** Right-aligned action elements. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/** goalbus top bar — dark fill, logo + tenant at left, actions at right. 52px tall. */
export function Navbar(props: NavbarProps): JSX.Element;
