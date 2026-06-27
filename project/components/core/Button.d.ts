import React from "react";

/**
 * @startingPoint section="Core" subtitle="Primary, outline & ghost CTA buttons" viewport="700x150"
 * Props for the goalsystems CTA button.
 */
export interface ButtonProps {
  /** Button label — kept short; rendered uppercase. */
  children: React.ReactNode;
  /** Visual treatment. primary = solid teal CTA; outline = teal stroke; ghost = muted stroke. */
  variant?: "primary" | "outline" | "ghost";
  /** sm 32px · md 40px · lg 48px. */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  /** Render as a different element (e.g. "a" for links). */
  as?: "button" | "a";
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
}

/** goalsystems CTA button — solid teal primary, teal-stroke outline, muted ghost. */
export function Button(props: ButtonProps): JSX.Element;
