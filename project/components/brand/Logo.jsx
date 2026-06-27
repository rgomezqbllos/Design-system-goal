import React from "react";

const DEFAULT_SRC = {
  // goalsystems — the company
  white: "assets/goal-logo-white.png",
  anthracite: "assets/goal-logo-anthracite.png",
  color: "assets/goal-logo.svg",
  // goalbus — the product/tool (use these whenever referring to the goalbus tool)
  "goalbus-white": "assets/goalbus-white.png",
  "goalbus-anthracite": "assets/goalbus-anthracite.png",
  // small "g" symbol — secondary visual signature (favicon, avatar, splash, loader, footer, corners)
  "small-white": "assets/goal-small-white.svg",
  "small-anthracite": "assets/goal-small-anthracite.svg",
  // Demo Day — the event (anthracite = light mark for dark bg; white = dark mark for light bg)
  "demoday-anthracite": "assets/demoday-anthracite.svg",
  "demoday-white": "assets/demoday-white.svg",
};

/**
 * Logo — renders an original goalsystems / goalbus / Demo Day logo file. Never recreate the
 * wordmark with text. `white`/`anthracite` = the goalsystems company mark; `goalbus-white`/
 * `goalbus-anthracite` = the goalbus product mark (use these whenever you mean the tool);
 * `*-white` for dark backgrounds, `*-anthracite` for light. Pass `src` to override. Header
 * height 56px, inline 20px. See Design.md §1.1. */
export function Logo({ kind = "white", height = 56, src, alt = "goalsystems", style, ...rest }) {
  return (
    <img
      src={src || DEFAULT_SRC[kind]}
      alt={alt}
      style={{ height: `${height}px`, width: "auto", display: "block", ...style }}
      {...rest}
    />
  );
}
