import React from "react";

// Base network (regular density) — kept intact; main node stays at 300,150.
const BASE_LINES = [
  { p: "30,150 110,150 220,150 300,150 400,150 490,150", w: 3.5, o: 1 },
  { p: "300,40 300,100 300,150 300,250 300,370", w: 3.5, o: 1 },
  { p: "30,100 110,100 220,100 300,100", w: 2.5, o: 0.85 },
  { p: "300,100 390,100 390,40", w: 2.5, o: 0.85 },
  { p: "400,150 400,260 490,260", w: 2.5, o: 0.75 },
  { p: "220,150 220,260 140,260", w: 2, o: 0.65 },
];
const BASE_INTERCHANGE = [
  { x: 110, y: 150, r: 5 }, { x: 220, y: 150, r: 5 }, { x: 400, y: 150, r: 5 },
  { x: 300, y: 250, r: 5 }, { x: 110, y: 100, r: 4 }, { x: 220, y: 100, r: 4 },
  { x: 390, y: 100, r: 4 }, { x: 400, y: 260, r: 4 }, { x: 220, y: 260, r: 4 },
  { x: 300, y: 100, r: 7 }, { x: 300, y: 150, r: 9 },
];
const BASE_TERMINALS = [
  { x: 30, y: 150, r: 7 }, { x: 300, y: 40, r: 7 }, { x: 390, y: 40, r: 7 },
  { x: 30, y: 100, r: 6 }, { x: 300, y: 370, r: 7 }, { x: 140, y: 260, r: 6 },
  { x: 490, y: 260, r: 6 },
];

// Extra population for "dense" — all 90°, harmonic, empty intersections + solid terminals.
const DENSE_LINES = [
  { p: "110,100 110,210", w: 2, o: 0.6 },
  { p: "220,100 220,150", w: 2, o: 0.6 },
  { p: "30,210 110,210 220,210 400,210", w: 2.5, o: 0.7 },
  { p: "400,150 400,320 220,320", w: 2, o: 0.55 },
  { p: "460,40 460,150", w: 2, o: 0.6 },
  { p: "30,210 30,150", w: 2, o: 0.55 },
];
const DENSE_INTERCHANGE = [
  { x: 110, y: 210, r: 4 }, { x: 220, y: 210, r: 4 }, { x: 400, y: 210, r: 4 },
  { x: 220, y: 320, r: 4 }, { x: 460, y: 150, r: 4 },
];
const DENSE_TERMINALS = [
  { x: 30, y: 210, r: 6 }, { x: 400, y: 320, r: 6 }, { x: 460, y: 40, r: 6 },
];

/**
 * NetworkMap — the identity graphic of goalbus. Abstract transit map (90° lines, empty
 * interchange nodes, solid mint terminals) inspired by Transmilenio. ALWAYS top-right,
 * opacity ≤ 0.5, partially off-canvas. Never centered, never more opaque.
 * `density="dense"` adds more lines/nodes for pieces where the network is the star
 * (covers, Demo Day, closing). See Design.md §6. */
export function NetworkMap({ width = 520, height = 420, opacity = 0.5, density = "regular", style, ...rest }) {
  const lines = density === "dense" ? [...BASE_LINES, ...DENSE_LINES] : BASE_LINES;
  const interchange = density === "dense" ? [...BASE_INTERCHANGE, ...DENSE_INTERCHANGE] : BASE_INTERCHANGE;
  const terminals = density === "dense" ? [...BASE_TERMINALS, ...DENSE_TERMINALS] : BASE_TERMINALS;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 520 420"
      fill="none"
      style={{ opacity, ...style }}
      aria-hidden="true"
      {...rest}
    >
      {lines.map((l, i) => (
        <polyline key={"l" + i} points={l.p} fill="none" stroke="#29CBB5" strokeWidth={l.w} strokeLinecap="round" strokeLinejoin="round" opacity={l.o} />
      ))}
      {interchange.map((n, i) => (
        <circle key={"n" + i} cx={n.x} cy={n.y} r={n.r} fill="#0C102C" stroke="#29CBB5" strokeWidth={n.r >= 7 ? 3 : n.r >= 5 ? 2.5 : 2} />
      ))}
      {terminals.map((t, i) => (
        <circle key={"t" + i} cx={t.x} cy={t.y} r={t.r} fill="#6DFFE7" />
      ))}
    </svg>
  );
}
