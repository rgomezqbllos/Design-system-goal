import React from "react";

export interface BadgeProps {
  children: React.ReactNode;
  /** Show the leading dot. Default true. */
  dot?: boolean;
  /** Semantic tone. accent = teal event pill; ok/warn/error = status. */
  tone?: "accent" | "ok" | "warn" | "error";
  style?: React.CSSProperties;
}

/** Uppercase pill badge with leading dot — Demo Day event tags and status pills. */
export function Badge(props: BadgeProps): JSX.Element;
