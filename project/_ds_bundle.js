/* @ds-bundle: {"format":3,"namespace":"GoalsystemsDesignSystem_5f544d","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"NetworkMap","sourcePath":"components/brand/NetworkMap.jsx"},{"name":"RouteBullet","sourcePath":"components/brand/RouteBullet.jsx"},{"name":"BarChart","sourcePath":"components/charts/BarChart.jsx"},{"name":"DonutChart","sourcePath":"components/charts/DonutChart.jsx"},{"name":"GanttChart","sourcePath":"components/charts/GanttChart.jsx"},{"name":"Heatmap","sourcePath":"components/charts/Heatmap.jsx"},{"name":"HierarchyTree","sourcePath":"components/charts/HierarchyTree.jsx"},{"name":"KPIStat","sourcePath":"components/charts/KPIStat.jsx"},{"name":"LineChart","sourcePath":"components/charts/LineChart.jsx"},{"name":"ProcessFlow","sourcePath":"components/charts/ProcessFlow.jsx"},{"name":"Sparkline","sourcePath":"components/charts/Sparkline.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"LineBadge","sourcePath":"components/data/LineBadge.jsx"},{"name":"StatusDot","sourcePath":"components/data/StatusDot.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Navbar","sourcePath":"components/navigation/Navbar.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"4478c5164ced","components/brand/NetworkMap.jsx":"b8e65af26c4c","components/brand/RouteBullet.jsx":"e5b796b66019","components/charts/BarChart.jsx":"a7e60799453a","components/charts/DonutChart.jsx":"41beff8d6a60","components/charts/GanttChart.jsx":"0641ef0be623","components/charts/Heatmap.jsx":"be3b60024df7","components/charts/HierarchyTree.jsx":"ebb277ea0f3b","components/charts/KPIStat.jsx":"2d3f3f59aa22","components/charts/LineChart.jsx":"5fcbad04069d","components/charts/ProcessFlow.jsx":"5ae42492e791","components/charts/Sparkline.jsx":"0f9d67240ada","components/core/Badge.jsx":"d6938d2e12da","components/core/Button.jsx":"d7d793152a95","components/core/Card.jsx":"b9a13cbf216c","components/core/Eyebrow.jsx":"9eaaaffac946","components/data/DataTable.jsx":"29b4b80a2d7b","components/data/LineBadge.jsx":"775f398b243b","components/data/StatusDot.jsx":"c7a5fb2a4b32","components/forms/Switch.jsx":"6cba7667a2ce","components/navigation/Navbar.jsx":"976ebc26dc4c","ios-frame.jsx":"8b02eb6013ca","slides/slides.jsx":"52a872d639d5","ui_kits/driver-app/driver-app.jsx":"0798c1b4ed3a","ui_kits/goalbus-app/app.jsx":"0db6fe6d1ea9","ui_kits/goalbus-app/icons.jsx":"8e38e69010a6","ui_kits/marketing-site/site.jsx":"3ec88dd040f6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GoalsystemsDesignSystem_5f544d = window.GoalsystemsDesignSystem_5f544d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  "demoday-white": "assets/demoday-white.svg"
};

/**
 * Logo — renders an original goalsystems / goalbus / Demo Day logo file. Never recreate the
 * wordmark with text. `white`/`anthracite` = the goalsystems company mark; `goalbus-white`/
 * `goalbus-anthracite` = the goalbus product mark (use these whenever you mean the tool);
 * `*-white` for dark backgrounds, `*-anthracite` for light. Pass `src` to override. Header
 * height 56px, inline 20px. See Design.md §1.1. */
function Logo({
  kind = "white",
  height = 56,
  src,
  alt = "goalsystems",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src || DEFAULT_SRC[kind],
    alt: alt,
    style: {
      height: `${height}px`,
      width: "auto",
      display: "block",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/NetworkMap.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Base network (regular density) — kept intact; main node stays at 300,150.
const BASE_LINES = [{
  p: "30,150 110,150 220,150 300,150 400,150 490,150",
  w: 3.5,
  o: 1
}, {
  p: "300,40 300,100 300,150 300,250 300,370",
  w: 3.5,
  o: 1
}, {
  p: "30,100 110,100 220,100 300,100",
  w: 2.5,
  o: 0.85
}, {
  p: "300,100 390,100 390,40",
  w: 2.5,
  o: 0.85
}, {
  p: "400,150 400,260 490,260",
  w: 2.5,
  o: 0.75
}, {
  p: "220,150 220,260 140,260",
  w: 2,
  o: 0.65
}];
const BASE_INTERCHANGE = [{
  x: 110,
  y: 150,
  r: 5
}, {
  x: 220,
  y: 150,
  r: 5
}, {
  x: 400,
  y: 150,
  r: 5
}, {
  x: 300,
  y: 250,
  r: 5
}, {
  x: 110,
  y: 100,
  r: 4
}, {
  x: 220,
  y: 100,
  r: 4
}, {
  x: 390,
  y: 100,
  r: 4
}, {
  x: 400,
  y: 260,
  r: 4
}, {
  x: 220,
  y: 260,
  r: 4
}, {
  x: 300,
  y: 100,
  r: 7
}, {
  x: 300,
  y: 150,
  r: 9
}];
const BASE_TERMINALS = [{
  x: 30,
  y: 150,
  r: 7
}, {
  x: 300,
  y: 40,
  r: 7
}, {
  x: 390,
  y: 40,
  r: 7
}, {
  x: 30,
  y: 100,
  r: 6
}, {
  x: 300,
  y: 370,
  r: 7
}, {
  x: 140,
  y: 260,
  r: 6
}, {
  x: 490,
  y: 260,
  r: 6
}];

// Extra population for "dense" — all 90°, harmonic, empty intersections + solid terminals.
const DENSE_LINES = [{
  p: "110,100 110,210",
  w: 2,
  o: 0.6
}, {
  p: "220,100 220,150",
  w: 2,
  o: 0.6
}, {
  p: "30,210 110,210 220,210 400,210",
  w: 2.5,
  o: 0.7
}, {
  p: "400,150 400,320 220,320",
  w: 2,
  o: 0.55
}, {
  p: "460,40 460,150",
  w: 2,
  o: 0.6
}, {
  p: "30,210 30,150",
  w: 2,
  o: 0.55
}];
const DENSE_INTERCHANGE = [{
  x: 110,
  y: 210,
  r: 4
}, {
  x: 220,
  y: 210,
  r: 4
}, {
  x: 400,
  y: 210,
  r: 4
}, {
  x: 220,
  y: 320,
  r: 4
}, {
  x: 460,
  y: 150,
  r: 4
}];
const DENSE_TERMINALS = [{
  x: 30,
  y: 210,
  r: 6
}, {
  x: 400,
  y: 320,
  r: 6
}, {
  x: 460,
  y: 40,
  r: 6
}];

/**
 * NetworkMap — the identity graphic of goalbus. Abstract transit map (90° lines, empty
 * interchange nodes, solid mint terminals) inspired by Transmilenio. ALWAYS top-right,
 * opacity ≤ 0.5, partially off-canvas. Never centered, never more opaque.
 * `density="dense"` adds more lines/nodes for pieces where the network is the star
 * (covers, Demo Day, closing). See Design.md §6. */
function NetworkMap({
  width = 520,
  height = 420,
  opacity = 0.5,
  density = "regular",
  style,
  ...rest
}) {
  const lines = density === "dense" ? [...BASE_LINES, ...DENSE_LINES] : BASE_LINES;
  const interchange = density === "dense" ? [...BASE_INTERCHANGE, ...DENSE_INTERCHANGE] : BASE_INTERCHANGE;
  const terminals = density === "dense" ? [...BASE_TERMINALS, ...DENSE_TERMINALS] : BASE_TERMINALS;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: width,
    height: height,
    viewBox: "0 0 520 420",
    fill: "none",
    style: {
      opacity,
      ...style
    },
    "aria-hidden": "true"
  }, rest), lines.map((l, i) => /*#__PURE__*/React.createElement("polyline", {
    key: "l" + i,
    points: l.p,
    fill: "none",
    stroke: "#29CBB5",
    strokeWidth: l.w,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    opacity: l.o
  })), interchange.map((n, i) => /*#__PURE__*/React.createElement("circle", {
    key: "n" + i,
    cx: n.x,
    cy: n.y,
    r: n.r,
    fill: "#0C102C",
    stroke: "#29CBB5",
    strokeWidth: n.r >= 7 ? 3 : n.r >= 5 ? 2.5 : 2
  })), terminals.map((t, i) => /*#__PURE__*/React.createElement("circle", {
    key: "t" + i,
    cx: t.x,
    cy: t.y,
    r: t.r,
    fill: "#6DFFE7"
  })));
}
Object.assign(__ds_scope, { NetworkMap });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/NetworkMap.jsx", error: String((e && e.message) || e) }); }

// components/brand/RouteBullet.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * RouteBullet — the "transit stop" detail row. Circular node + vertical connector line,
 * an uppercase teal label and a large white value. Group several inside a relatively
 * positioned container; the connector links them. See Design.md §5.1. */
function RouteBullet({
  label,
  value,
  last = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "flex",
      alignItems: "flex-start",
      gap: "var(--gs-gap-node-text)",
      paddingBottom: last ? 0 : "var(--gs-gap-bullets)",
      ...style
    }
  }, rest), !last && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: "13px",
      top: "28px",
      bottom: "0",
      width: "2px",
      background: "linear-gradient(180deg, #6DFFE7 0%, #29CBB5 100%)",
      opacity: 0.55
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "none",
      width: "28px",
      height: "28px",
      borderRadius: "999px",
      border: "2px solid var(--gs-accent-bright)",
      background: "var(--gs-bg-card)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "9px",
      height: "9px",
      borderRadius: "999px",
      background: "var(--gs-accent-bright)"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--gs-font)",
      fontSize: "13px",
      fontWeight: 700,
      letterSpacing: "var(--gs-track-eyebrow)",
      textTransform: "uppercase",
      color: "var(--gs-accent-bright)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--gs-font)",
      fontSize: "var(--gs-size-data)",
      fontWeight: 700,
      color: "var(--gs-text-primary)",
      marginTop: "4px",
      lineHeight: 1.1
    }
  }, value)));
}
Object.assign(__ds_scope, { RouteBullet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/RouteBullet.jsx", error: String((e && e.message) || e) }); }

// components/charts/BarChart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const C = ["var(--gs-chart-1)", "var(--gs-chart-2)", "var(--gs-chart-3)", "var(--gs-chart-4)", "var(--gs-chart-5)"];

/**
 * BarChart — vertical or horizontal bar chart with single or grouped series.
 * SVG-based, uses design-system tokens. Hover shows tooltip.
 */
function BarChart({
  data = [],
  // [{ label, values: [n, ...] }]  or [{ label, value: n }]
  series = [],
  // [{ label, color? }] — one entry per value index; omit for single series
  orientation = "vertical",
  // "vertical" | "horizontal"
  width = 480,
  height = 260,
  yFormatter = v => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v),
  style,
  ...rest
}) {
  const pad = {
    t: 16,
    r: 16,
    b: 48,
    l: 52
  };
  if (orientation === "horizontal") {
    pad.l = 110;
    pad.b = 28;
  }
  const W = width - pad.l - pad.r;
  const H = height - pad.t - pad.b;

  // Normalize data
  const rows = data.map(d => ({
    label: d.label,
    values: d.values || [d.value]
  }));
  const nSeries = Math.max(...rows.map(r => r.values.length));
  const allVals = rows.flatMap(r => r.values);
  const yMax = Math.max(...allVals) * 1.12 || 10;
  const sy = v => v / yMax * (orientation === "vertical" ? H : W);
  const groupW = orientation === "vertical" ? W / rows.length : H / rows.length;
  const barGap = 4;
  const barW = Math.max(4, (groupW - 8) / nSeries - barGap);
  const [tip, setTip] = React.useState(null);
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => Math.round(yMax * f));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "inline-block",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      fontFamily: "var(--gs-font)",
      display: "block",
      overflow: "visible"
    }
  }, /*#__PURE__*/React.createElement("g", {
    transform: `translate(${pad.l},${pad.t})`
  }, orientation === "vertical" ? /*#__PURE__*/React.createElement(React.Fragment, null, yTicks.map((v, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("line", {
    x1: 0,
    y1: H - sy(v),
    x2: W,
    y2: H - sy(v),
    stroke: "var(--gs-chart-grid)",
    strokeWidth: 1
  }), /*#__PURE__*/React.createElement("text", {
    x: -8,
    y: H - sy(v),
    textAnchor: "end",
    dominantBaseline: "middle",
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, yFormatter(v)))), /*#__PURE__*/React.createElement("line", {
    x1: 0,
    y1: H,
    x2: W,
    y2: H,
    stroke: "var(--gs-chart-axis)",
    strokeWidth: 1
  }), rows.map((row, ri) => /*#__PURE__*/React.createElement("g", {
    key: ri,
    transform: `translate(${ri * groupW + 4}, 0)`
  }, /*#__PURE__*/React.createElement("text", {
    x: groupW / 2 - 4,
    y: H + 14,
    textAnchor: "middle",
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, row.label), row.values.map((v, vi) => {
    const color = series[vi] && series[vi].color || C[vi % C.length];
    const bH = sy(v);
    const x = vi * (barW + barGap);
    return /*#__PURE__*/React.createElement("rect", {
      key: vi,
      x: x,
      y: H - bH,
      width: barW,
      height: bH,
      fill: color,
      rx: 2,
      onMouseEnter: e => setTip({
        label: series[vi] && series[vi].label || row.label,
        value: v,
        color,
        ex: e.clientX,
        ey: e.clientY
      }),
      onMouseMove: e => setTip(t => t ? {
        ...t,
        ex: e.clientX,
        ey: e.clientY
      } : null),
      onMouseLeave: () => setTip(null),
      style: {
        cursor: "default",
        opacity: 0.92
      }
    });
  })))) : /*#__PURE__*/React.createElement(React.Fragment, null, rows.map((row, ri) => {
    const y = ri * groupW + 4;
    return /*#__PURE__*/React.createElement("g", {
      key: ri,
      transform: `translate(0, ${y})`
    }, /*#__PURE__*/React.createElement("text", {
      x: -8,
      y: groupW / 2 - 4,
      textAnchor: "end",
      dominantBaseline: "middle",
      fontSize: 10,
      fill: "var(--gs-chart-label)"
    }, row.label), row.values.map((v, vi) => {
      const color = series[vi] && series[vi].color || C[vi % C.length];
      const bW = sy(v);
      const yOff = vi * (barW + barGap);
      return /*#__PURE__*/React.createElement("rect", {
        key: vi,
        x: 0,
        y: yOff,
        width: bW,
        height: barW,
        fill: color,
        rx: 2,
        onMouseEnter: e => setTip({
          label: series[vi] && series[vi].label || row.label,
          value: v,
          color,
          ex: e.clientX,
          ey: e.clientY
        }),
        onMouseMove: e => setTip(t => t ? {
          ...t,
          ex: e.clientX,
          ey: e.clientY
        } : null),
        onMouseLeave: () => setTip(null),
        style: {
          cursor: "default",
          opacity: 0.92
        }
      });
    }));
  }), /*#__PURE__*/React.createElement("line", {
    x1: 0,
    y1: 0,
    x2: 0,
    y2: H,
    stroke: "var(--gs-chart-axis)",
    strokeWidth: 1
  }), yTicks.map((v, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("line", {
    x1: sy(v),
    y1: 0,
    x2: sy(v),
    y2: H,
    stroke: "var(--gs-chart-grid)",
    strokeWidth: 1
  }), /*#__PURE__*/React.createElement("text", {
    x: sy(v),
    y: H + 12,
    textAnchor: "middle",
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, yFormatter(v))))), series.length > 1 && series.map((s, si) => /*#__PURE__*/React.createElement("g", {
    key: si,
    transform: `translate(${si * 110}, ${H + (orientation === "vertical" ? 32 : 16)})`
  }, /*#__PURE__*/React.createElement("rect", {
    x: 0,
    y: 0,
    width: 8,
    height: 8,
    rx: 2,
    fill: s.color || C[si % C.length]
  }), /*#__PURE__*/React.createElement("text", {
    x: 12,
    y: 8,
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, s.label))))), tip && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: tip.ex + 12,
      top: tip.ey - 44,
      zIndex: 100,
      pointerEvents: "none",
      background: "var(--gs-tooltip-bg)",
      border: "1px solid var(--gs-tooltip-border)",
      borderRadius: "var(--gs-tooltip-radius)",
      padding: "8px 12px",
      boxShadow: "var(--gs-tooltip-shadow)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginBottom: "4px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "8px",
      height: "8px",
      borderRadius: "2px",
      background: tip.color,
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "11px",
      color: "var(--gs-text-muted)"
    }
  }, tip.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "14px",
      fontWeight: 700,
      color: "var(--gs-text-primary)"
    }
  }, tip.value)));
}
Object.assign(__ds_scope, { BarChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/BarChart.jsx", error: String((e && e.message) || e) }); }

// components/charts/DonutChart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const C = ["var(--gs-chart-1)", "var(--gs-chart-2)", "var(--gs-chart-3)", "var(--gs-chart-4)", "var(--gs-chart-5)"];
function polarXY(cx, cy, r, angle) {
  return {
    x: cx + r * Math.sin(angle),
    y: cy - r * Math.cos(angle)
  };
}
function slicePath(cx, cy, R, r, a1, a2) {
  const o1 = polarXY(cx, cy, R, a1),
    o2 = polarXY(cx, cy, R, a2);
  const i1 = polarXY(cx, cy, r, a1),
    i2 = polarXY(cx, cy, r, a2);
  const large = a2 - a1 > Math.PI ? 1 : 0;
  return [`M${o1.x} ${o1.y}`, `A${R} ${R} 0 ${large} 1 ${o2.x} ${o2.y}`, `L${i2.x} ${i2.y}`, `A${r} ${r} 0 ${large} 0 ${i1.x} ${i1.y}`, `Z`].join(" ");
}

/**
 * DonutChart — segmented donut with center label and hover tooltip.
 * SVG-based. Each segment maps to a data item. See token --gs-chart-* for series colors.
 */
function DonutChart({
  data = [],
  // [{ label, value, color? }]
  size = 220,
  innerRadius = 0.58,
  // fraction of outer radius
  centerLabel = "",
  // large text in hole center
  centerSub = "",
  // small sub-text below center label
  style,
  ...rest
}) {
  const [tip, setTip] = React.useState(null);
  const [hovered, setHovered] = React.useState(null);
  const cx = size / 2,
    cy = size / 2;
  const R = size / 2 - 8;
  const r = R * innerRadius;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  let cumAngle = 0;
  const slices = data.map((d, i) => {
    const a1 = cumAngle;
    const a2 = cumAngle + d.value / total * 2 * Math.PI;
    cumAngle = a2;
    return {
      ...d,
      a1,
      a2,
      color: d.color || C[i % C.length],
      pct: Math.round(d.value / total * 100)
    };
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "16px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    style: {
      fontFamily: "var(--gs-font)",
      display: "block"
    }
  }, slices.map((s, i) => /*#__PURE__*/React.createElement("path", {
    key: i,
    d: slicePath(cx, cy, R, r, s.a1, s.a2),
    fill: s.color,
    opacity: hovered === null || hovered === i ? hovered === i ? 1 : 0.85 : 0.45,
    style: {
      cursor: "default",
      transition: "opacity 120ms ease"
    },
    onMouseEnter: e => {
      setHovered(i);
      setTip({
        label: s.label,
        value: s.value,
        pct: s.pct,
        color: s.color,
        ex: e.clientX,
        ey: e.clientY
      });
    },
    onMouseMove: e => setTip(t => t ? {
      ...t,
      ex: e.clientX,
      ey: e.clientY
    } : null),
    onMouseLeave: () => {
      setHovered(null);
      setTip(null);
    }
  })), centerLabel && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("text", {
    x: cx,
    y: cy - (centerSub ? 8 : 0),
    textAnchor: "middle",
    dominantBaseline: "middle",
    fontSize: 28,
    fontWeight: 700,
    fill: "var(--gs-text-primary)",
    style: {
      fontFamily: "var(--gs-font)"
    }
  }, centerLabel), centerSub && /*#__PURE__*/React.createElement("text", {
    x: cx,
    y: cy + 22,
    textAnchor: "middle",
    dominantBaseline: "middle",
    fontSize: 11,
    fill: "var(--gs-chart-label)",
    style: {
      fontFamily: "var(--gs-font)"
    }
  }, centerSub))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px 20px",
      justifyContent: "center",
      maxWidth: size + 40
    }
  }, slices.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "6px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "8px",
      height: "8px",
      borderRadius: "999px",
      background: s.color,
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "12px",
      color: "var(--gs-chart-label)",
      fontFamily: "var(--gs-font)"
    }
  }, s.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "12px",
      fontWeight: 700,
      color: "var(--gs-text-primary)",
      fontFamily: "var(--gs-font)"
    }
  }, s.pct, "%")))), tip && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: tip.ex + 12,
      top: tip.ey - 48,
      zIndex: 100,
      pointerEvents: "none",
      background: "var(--gs-tooltip-bg)",
      border: "1px solid var(--gs-tooltip-border)",
      borderRadius: "var(--gs-tooltip-radius)",
      padding: "8px 12px",
      boxShadow: "var(--gs-tooltip-shadow)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginBottom: "4px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "8px",
      height: "8px",
      borderRadius: "999px",
      background: tip.color,
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "11px",
      color: "var(--gs-text-muted)"
    }
  }, tip.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "14px",
      fontWeight: 700,
      color: "var(--gs-text-primary)"
    }
  }, tip.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "var(--gs-text-muted)",
      marginTop: "2px"
    }
  }, tip.pct, "%")));
}
Object.assign(__ds_scope, { DonutChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/DonutChart.jsx", error: String((e && e.message) || e) }); }

// components/charts/GanttChart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GanttChart v3 — vehicle / driver scheduling Gantt chart for goalbus.
 *
 * Block types:
 *   service  → solid arrow-flanged block, just lineCode label
 *   deadhead → plain outlined rectangle (no arrow, no fill) — matches real suite
 *
 * Junction labels: time + stopCode rendered in the label zone below each row track.
 * Header: hour labels + tick marks (hour + 30-min intervals).
 *
 * See Design.md §9.3
 */
function GanttChart({
  rows = [],
  blocks = [],
  timeStart = 5,
  timeEnd = 23,
  rowHeight = 80,
  labelWidth = 148,
  labels = {},
  style,
  ...rest
}) {
  const L = {
    rowHeader: "Vehicle",
    deadheadTitle: "Empty trip",
    ...labels
  };
  const [tip, setTip] = React.useState(null);
  const span = timeEnd - timeStart;
  const fmt = h => {
    const hh = Math.floor(h) % 24;
    const mm = Math.round((h - Math.floor(h)) * 60);
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  };
  const toPct = h => (h - timeStart) / span * 100;
  const toLeft = h => `${toPct(h)}%`;
  const ticks = [];
  for (let h = Math.ceil(timeStart); h <= timeEnd; h++) ticks.push(h);
  const halfTicks = [];
  for (let h = timeStart + 0.5; h < timeEnd; h += 0.5) {
    if (h !== Math.floor(h)) halfTicks.push(h);
  }
  const HEADER_H = 36;
  const TRACK_TOP = 10;
  const LABEL_H = 28;
  const BLOCK_BOTTOM = LABEL_H;
  const LABEL_TOP = rowHeight - LABEL_H + 4;
  const AW = 11;
  const arrowPath = dir => dir === "left" ? `polygon(${AW}px 0, 100% 0, 100% 100%, ${AW}px 100%, 0 50%)` : `polygon(0 0, calc(100% - ${AW}px) 0, 100% 50%, calc(100% - ${AW}px) 100%, 0 100%)`;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--gs-font)",
      userSelect: "none",
      position: "relative",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: labelWidth,
      flex: "none",
      height: HEADER_H,
      background: "var(--gs-bg-card)",
      borderBottom: "1px solid var(--gs-line-row)",
      borderRight: "1px solid var(--gs-line-row)",
      display: "flex",
      alignItems: "center",
      padding: "0 16px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "10px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "2.5px",
      color: "var(--gs-text-muted)"
    }
  }, L.rowHeader)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: HEADER_H,
      background: "var(--gs-bg-card)",
      borderBottom: "1px solid var(--gs-line-row)",
      position: "relative",
      overflow: "hidden"
    }
  }, ticks.map(h => /*#__PURE__*/React.createElement(React.Fragment, {
    key: h
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: toLeft(h),
      transform: "translateX(-50%)",
      top: 0,
      height: HEADER_H - 10,
      display: "flex",
      alignItems: "center",
      fontSize: "11px",
      color: "var(--gs-chart-label)",
      fontVariantNumeric: "tabular-nums",
      whiteSpace: "nowrap",
      fontWeight: 600
    }
  }, fmt(h)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: toLeft(h),
      bottom: 0,
      width: "1px",
      height: 8,
      background: "rgba(157,178,188,0.35)"
    }
  }))), halfTicks.map(h => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      position: "absolute",
      left: toLeft(h),
      bottom: 0,
      width: "1px",
      height: 4,
      background: "rgba(157,178,188,0.18)"
    }
  })))), rows.map((row, ri) => {
    const rb = blocks.filter(b => b.rowId === row.id);
    const junctions = new Map();
    rb.forEach(b => {
      if (b.type !== "deadhead") {
        if (!junctions.has(b.start)) junctions.set(b.start, b.startStopCode);
        if (!junctions.has(b.end)) junctions.set(b.end, b.endStopCode);
      }
    });
    return /*#__PURE__*/React.createElement("div", {
      key: row.id,
      style: {
        display: "flex",
        height: rowHeight,
        background: ri % 2 ? "rgba(157,178,188,0.02)" : "transparent",
        borderBottom: "1px solid var(--gs-line-row)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: labelWidth,
        flex: "none",
        borderRight: "1px solid var(--gs-line-row)",
        padding: "0 14px 0 16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "3px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "13px",
        fontWeight: 700,
        color: "var(--gs-text-primary)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, row.label), row.sublabel && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "11px",
        color: "var(--gs-text-muted)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, row.sublabel)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        position: "relative",
        overflow: "hidden"
      }
    }, ticks.map(h => /*#__PURE__*/React.createElement("div", {
      key: h,
      style: {
        position: "absolute",
        left: toLeft(h),
        top: 0,
        bottom: 0,
        width: "1px",
        background: "var(--gs-chart-grid)"
      }
    })), rb.map((b, bi) => {
      const isDH = b.type === "deadhead";
      const left = toPct(b.start);
      const w = toPct(b.end) - toPct(b.start);
      const color = b.color || "var(--gs-gantt-block)";
      const dir = b.direction === "left" ? "left" : "right";
      const gap = w < 3 ? 1 : 2;
      const pos = {
        position: "absolute",
        left: `calc(${left}% + ${gap}px)`,
        width: `calc(${w}% - ${gap * 2}px)`,
        top: `${TRACK_TOP}px`,
        bottom: `${BLOCK_BOTTOM}px`
      };
      const ev = {
        onMouseEnter: e => setTip({
          b,
          isDH,
          ex: e.clientX,
          ey: e.clientY
        }),
        onMouseMove: e => setTip(t => t ? {
          ...t,
          ex: e.clientX,
          ey: e.clientY
        } : null),
        onMouseLeave: () => setTip(null)
      };

      // Deadhead: plain outlined rect — border color matches adjacent service blocks
      if (isDH) return /*#__PURE__*/React.createElement("div", _extends({
        key: bi
      }, ev, {
        style: {
          ...pos,
          border: `1.5px solid ${b.color || "var(--gs-gantt-block)"}`,
          borderRadius: "2px",
          opacity: 0.5,
          cursor: "default"
        }
      }));

      // Service: solid arrow block
      return /*#__PURE__*/React.createElement("div", _extends({
        key: bi
      }, ev, {
        style: {
          ...pos,
          background: color,
          clipPath: arrowPath(dir),
          display: "flex",
          alignItems: "center",
          paddingLeft: dir === "left" ? `${AW + 8}px` : "9px",
          paddingRight: dir === "right" ? `${AW + 8}px` : "9px",
          overflow: "hidden",
          cursor: "default"
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "12px",
          fontWeight: 800,
          color: "var(--gs-gantt-block-text)",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }
      }, b.lineCode || b.label));
    }), [...junctions.entries()].map(([t, stopCode]) => {
      const pct = toPct(t);
      return /*#__PURE__*/React.createElement("div", {
        key: `jct-${t}`,
        style: {
          position: "absolute",
          left: `${pct}%`,
          top: `${LABEL_TOP}px`,
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1px",
          pointerEvents: "none",
          zIndex: 3
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "9px",
          fontWeight: 600,
          color: "var(--gs-text-muted)",
          fontVariantNumeric: "tabular-nums",
          whiteSpace: "nowrap",
          lineHeight: 1.2
        }
      }, fmt(t)), stopCode && /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "9px",
          color: "rgba(157,178,188,0.45)",
          whiteSpace: "nowrap",
          lineHeight: 1.2
        }
      }, stopCode));
    })));
  }), tip && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: tip.ex + 14,
      top: tip.ey - 44,
      zIndex: 100,
      pointerEvents: "none",
      background: "var(--gs-tooltip-bg)",
      border: "1px solid var(--gs-tooltip-border)",
      borderRadius: "var(--gs-tooltip-radius)",
      padding: "8px 12px",
      boxShadow: "var(--gs-tooltip-shadow)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "13px",
      fontWeight: 700,
      color: tip.isDH ? "rgba(109,255,231,0.8)" : "var(--gs-text-primary)"
    }
  }, tip.isDH ? tip.b.label || L.deadheadTitle : tip.b.label || tip.b.lineCode), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "var(--gs-text-muted)",
      marginTop: "3px"
    }
  }, fmt(tip.b.start), " \u2013 ", fmt(tip.b.end)), (tip.b.startStopCode || tip.b.endStopCode) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "10px",
      color: "rgba(157,178,188,0.6)",
      marginTop: "2px"
    }
  }, [tip.b.startStopCode, tip.b.endStopCode].filter(Boolean).join(" → "))));
}
Object.assign(__ds_scope, { GanttChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/GanttChart.jsx", error: String((e && e.message) || e) }); }

// components/charts/Heatmap.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}
function interpolateColor(t, fromHex, toHex) {
  const [r1, g1, b1] = hexToRgb(fromHex);
  const [r2, g2, b2] = hexToRgb(toHex);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r},${g},${b})`;
}

/**
 * Heatmap — 2D grid of colored cells, value-encoded from empty to full accent color.
 * Use for occupancy by hour/day, conflict matrices, or schedule density views.
 */
function Heatmap({
  data = [],
  // 2D array: data[row][col] = number
  xLabels = [],
  yLabels = [],
  width = 480,
  height = 240,
  colorFrom = "#0C102C",
  colorTo = "#6DFFE7",
  showValues = false,
  style,
  ...rest
}) {
  const [tip, setTip] = React.useState(null);
  const rows = data.length,
    cols = data[0]?.length || 0;
  if (!rows || !cols) return null;
  const padL = yLabels.length ? 80 : 8;
  const padB = xLabels.length ? 32 : 8;
  const padT = 8,
    padR = 8;
  const W = width - padL - padR;
  const H = height - padT - padB;
  const cellW = W / cols;
  const cellH = H / rows;
  const allVals = data.flat();
  const maxVal = Math.max(...allVals) || 1;
  const minVal = Math.min(...allVals);
  const norm = v => (v - minVal) / (maxVal - minVal || 1);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "inline-block",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      fontFamily: "var(--gs-font)",
      display: "block"
    }
  }, yLabels.map((label, ri) => /*#__PURE__*/React.createElement("text", {
    key: ri,
    x: padL - 8,
    y: padT + ri * cellH + cellH / 2,
    textAnchor: "end",
    dominantBaseline: "middle",
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, label)), xLabels.map((label, ci) => /*#__PURE__*/React.createElement("text", {
    key: ci,
    x: padL + ci * cellW + cellW / 2,
    y: padT + H + 16,
    textAnchor: "middle",
    dominantBaseline: "middle",
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, label)), data.map((row, ri) => row.map((val, ci) => {
    const t = norm(val);
    const fill = interpolateColor(t, colorFrom, colorTo);
    const x = padL + ci * cellW;
    const y = padT + ri * cellH;
    return /*#__PURE__*/React.createElement("g", {
      key: `${ri}-${ci}`
    }, /*#__PURE__*/React.createElement("rect", {
      x: x + 1,
      y: y + 1,
      width: cellW - 2,
      height: cellH - 2,
      rx: 2,
      fill: fill,
      fillOpacity: t < 0.05 ? 0.3 : 1,
      onMouseEnter: e => setTip({
        val,
        ri,
        ci,
        label: `${yLabels[ri] || ri}·${xLabels[ci] || ci}`,
        ex: e.clientX,
        ey: e.clientY
      }),
      onMouseMove: e => setTip(t2 => t2 ? {
        ...t2,
        ex: e.clientX,
        ey: e.clientY
      } : null),
      onMouseLeave: () => setTip(null),
      style: {
        cursor: "default"
      }
    }), showValues && cellH > 18 && /*#__PURE__*/React.createElement("text", {
      x: x + cellW / 2,
      y: y + cellH / 2,
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontSize: Math.min(10, cellH / 2.5),
      fill: t > 0.5 ? "#00001B" : "var(--gs-chart-label)"
    }, val));
  })), Array.from({
    length: rows + 1
  }, (_, i) => /*#__PURE__*/React.createElement("line", {
    key: `h${i}`,
    x1: padL,
    y1: padT + i * cellH,
    x2: padL + W,
    y2: padT + i * cellH,
    stroke: "var(--gs-bg-deep)",
    strokeWidth: 1.5
  })), Array.from({
    length: cols + 1
  }, (_, i) => /*#__PURE__*/React.createElement("line", {
    key: `v${i}`,
    x1: padL + i * cellW,
    y1: padT,
    x2: padL + i * cellW,
    y2: padT + H,
    stroke: "var(--gs-bg-deep)",
    strokeWidth: 1.5
  }))), tip && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: tip.ex + 12,
      top: tip.ey - 44,
      zIndex: 100,
      pointerEvents: "none",
      background: "var(--gs-tooltip-bg)",
      border: "1px solid var(--gs-tooltip-border)",
      borderRadius: "var(--gs-tooltip-radius)",
      padding: "8px 12px",
      boxShadow: "var(--gs-tooltip-shadow)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "11px",
      color: "var(--gs-text-muted)",
      marginBottom: "3px"
    }
  }, tip.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "14px",
      fontWeight: 700,
      color: "var(--gs-text-primary)"
    }
  }, tip.val)));
}
Object.assign(__ds_scope, { Heatmap });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/Heatmap.jsx", error: String((e && e.message) || e) }); }

// components/charts/HierarchyTree.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function calcLayout(root, depth = 0, pos = {
  counter: 0
}) {
  const node = {
    ...root,
    depth,
    children: []
  };
  if (root.children && root.children.length) {
    node.children = root.children.map(c => calcLayout(c, depth + 1, pos));
    const firstX = node.children[0].x;
    const lastX = node.children[node.children.length - 1].x;
    node.x = (firstX + lastX) / 2;
  } else {
    node.x = pos.counter++;
  }
  return node;
}
function flattenTree(node, acc = []) {
  acc.push(node);
  node.children.forEach(c => flattenTree(c, acc));
  return acc;
}

/**
 * HierarchyTree — top-down tree diagram for org charts, system hierarchies, and taxonomies.
 * Accepts a recursive `root` object with `children`. SVG-based.
 */
function HierarchyTree({
  root = null,
  // { id, label, sublabel?, children?: [...] }
  nodeW = 100,
  nodeH = 44,
  hGap = 20,
  // horizontal gap between leaf nodes
  vGap = 60,
  // vertical gap between levels
  style,
  ...rest
}) {
  if (!root) return null;
  const tree = calcLayout(root);
  const nodes = flattenTree(tree);

  // Count leaf nodes to size width
  const leafCount = nodes.filter(n => !n.children.length).length;
  const maxDepth = Math.max(...nodes.map(n => n.depth));
  const totalW = leafCount * (nodeW + hGap) - hGap + 40;
  const totalH = (maxDepth + 1) * (nodeH + vGap) - vGap + 40;
  const px = x => 20 + x * (nodeW + hGap);
  const py = d => 20 + d * (nodeH + vGap);
  const cx = x => px(x) + nodeW / 2;
  const cy = d => py(d) + nodeH / 2;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "inline-block",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: totalW,
    height: totalH,
    viewBox: `0 0 ${totalW} ${totalH}`,
    style: {
      fontFamily: "var(--gs-font)",
      display: "block",
      overflow: "visible"
    }
  }, nodes.filter(n => n.children.length).flatMap(n => n.children.map((child, i) => /*#__PURE__*/React.createElement("g", {
    key: `${n.x}-${child.x}`
  }, /*#__PURE__*/React.createElement("line", {
    x1: cx(n.x),
    y1: py(n.depth) + nodeH,
    x2: cx(child.x),
    y2: py(child.depth),
    stroke: "var(--gs-chart-axis)",
    strokeWidth: 1.5
  })))), nodes.map((n, i) => {
    const isRoot = n.depth === 0;
    const x = px(n.x),
      y = py(n.depth);
    return /*#__PURE__*/React.createElement("g", {
      key: n.id || i
    }, /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: nodeW,
      height: nodeH,
      rx: 4,
      fill: isRoot ? "var(--gs-accent-wash)" : "var(--gs-bg-card)",
      stroke: isRoot ? "var(--gs-accent-base)" : "var(--gs-line-card)",
      strokeWidth: isRoot ? 1.5 : 1
    }), /*#__PURE__*/React.createElement("text", {
      x: x + nodeW / 2,
      y: y + nodeH / 2 + (n.sublabel ? -7 : 0),
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontSize: 12,
      fontWeight: isRoot ? 700 : 400,
      fill: isRoot ? "var(--gs-accent-bright)" : "var(--gs-text-primary)"
    }, n.label), n.sublabel && /*#__PURE__*/React.createElement("text", {
      x: x + nodeW / 2,
      y: y + nodeH / 2 + 9,
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontSize: 10,
      fill: "var(--gs-chart-label)"
    }, n.sublabel));
  })));
}
Object.assign(__ds_scope, { HierarchyTree });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/HierarchyTree.jsx", error: String((e && e.message) || e) }); }

// components/charts/KPIStat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * KPIStat — horizontal strip of KPI metrics as seen in the goalbus solution view.
 * Each stat: icon + large value + unit + label. Hairline separators between items.
 * Accepts any ReactNode as icon — use window.GBIcon or inline SVG.
 */
function KPIStat({
  stats = [],
  // [{ icon?, value, unit?, label, clickable?, onClick? }]
  background = "var(--gs-bg-card)",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "stretch",
      background,
      border: "1px solid var(--gs-line-card)",
      borderRadius: "var(--gs-radius-sm)",
      fontFamily: "var(--gs-font)",
      overflow: "hidden",
      ...style
    }
  }, rest), stats.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "1px",
      background: "var(--gs-line-vert)",
      flex: "none",
      margin: "16px 0"
    }
  }), /*#__PURE__*/React.createElement("div", {
    onClick: s.onClick,
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
      padding: "20px 16px",
      cursor: s.clickable || s.onClick ? "pointer" : "default",
      transition: "background 120ms ease",
      minWidth: "80px"
    },
    onMouseEnter: s.clickable || s.onClick ? e => e.currentTarget.style.background = "rgba(109,255,231,0.05)" : undefined,
    onMouseLeave: s.clickable || s.onClick ? e => e.currentTarget.style.background = "transparent" : undefined
  }, s.icon && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-kpi-icon-color)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, s.icon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "3px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--gs-kpi-value-size)",
      fontWeight: 700,
      color: "var(--gs-text-primary)",
      lineHeight: 1,
      letterSpacing: "-1px",
      fontVariantNumeric: "tabular-nums"
    }
  }, s.value), s.unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "14px",
      fontWeight: 400,
      color: "var(--gs-text-muted)"
    }
  }, s.unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--gs-kpi-label-size)",
      color: "var(--gs-text-muted)",
      textAlign: "center",
      letterSpacing: "0.5px",
      lineHeight: 1.3,
      maxWidth: "100%"
    }
  }, s.label, (s.clickable || s.onClick) && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "4px",
      color: "var(--gs-accent-bright)",
      fontSize: "10px"
    }
  }, "\u203A"))))));
}
Object.assign(__ds_scope, { KPIStat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/KPIStat.jsx", error: String((e && e.message) || e) }); }

// components/charts/LineChart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const C = ["var(--gs-chart-1)", "var(--gs-chart-2)", "var(--gs-chart-3)", "var(--gs-chart-4)", "var(--gs-chart-5)"];

/**
 * LineChart — multi-series time/value line chart with optional area fill.
 * SVG-based, uses design-system tokens. Hover dot shows tooltip.
 */
function LineChart({
  series = [],
  // [{ label, color?, data: [{ x, y }] }]
  width = 560,
  height = 260,
  area = false,
  xFormatter = v => v,
  yFormatter = v => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v),
  style,
  ...rest
}) {
  const pad = {
    t: 16,
    r: 16,
    b: 40,
    l: 48
  };
  const W = width - pad.l - pad.r;
  const H = height - pad.t - pad.b;
  const allX = series.flatMap(s => s.data.map(d => d.x));
  const allY = series.flatMap(s => s.data.map(d => d.y));
  const xMin = Math.min(...allX),
    xMax = Math.max(...allX);
  const yMax = Math.max(...allY) * 1.15 || 10;
  const sx = x => (x - xMin) / (xMax - xMin || 1) * W;
  const sy = y => H - y / yMax * H;
  const [tip, setTip] = React.useState(null);
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => yMax * f);
  const uniqX = [...new Set(allX)].sort((a, b) => a - b);
  const xStep = Math.max(1, Math.ceil(uniqX.length / 6));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "inline-block",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      fontFamily: "var(--gs-font)",
      display: "block",
      overflow: "visible"
    }
  }, /*#__PURE__*/React.createElement("g", {
    transform: `translate(${pad.l},${pad.t})`
  }, yTicks.map((v, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("line", {
    x1: 0,
    y1: sy(v),
    x2: W,
    y2: sy(v),
    stroke: "var(--gs-chart-grid)",
    strokeWidth: 1
  }), /*#__PURE__*/React.createElement("text", {
    x: -8,
    y: sy(v),
    textAnchor: "end",
    dominantBaseline: "middle",
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, yFormatter(Math.round(v))))), /*#__PURE__*/React.createElement("line", {
    x1: 0,
    y1: H,
    x2: W,
    y2: H,
    stroke: "var(--gs-chart-axis)",
    strokeWidth: 1
  }), uniqX.filter((_, i) => i % xStep === 0).map((x, i) => /*#__PURE__*/React.createElement("text", {
    key: i,
    x: sx(x),
    y: H + 14,
    textAnchor: "middle",
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, xFormatter(x))), series.map((s, si) => {
    const color = s.color || C[si % C.length];
    const pts = [...s.data].sort((a, b) => a.x - b.x);
    const polyPts = pts.map(d => `${sx(d.x)},${sy(d.y)}`).join(" ");
    const areaD = `M${sx(pts[0].x)},${H} ` + pts.map(d => `L${sx(d.x)},${sy(d.y)}`).join(" ") + ` L${sx(pts[pts.length - 1].x)},${H} Z`;
    return /*#__PURE__*/React.createElement("g", {
      key: si
    }, area && /*#__PURE__*/React.createElement("path", {
      d: areaD,
      fill: color,
      fillOpacity: 0.12
    }), /*#__PURE__*/React.createElement("polyline", {
      points: polyPts,
      fill: "none",
      stroke: color,
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), pts.map((d, di) => /*#__PURE__*/React.createElement("circle", {
      key: di,
      cx: sx(d.x),
      cy: sy(d.y),
      r: 4,
      fill: color,
      stroke: "var(--gs-bg-deep)",
      strokeWidth: 2,
      onMouseEnter: e => setTip({
        label: s.label,
        x: d.x,
        y: d.y,
        color,
        ex: e.clientX,
        ey: e.clientY
      }),
      onMouseMove: e => setTip(t => t ? {
        ...t,
        ex: e.clientX,
        ey: e.clientY
      } : null),
      onMouseLeave: () => setTip(null),
      style: {
        cursor: "default"
      }
    })));
  }), series.length > 1 && series.map((s, si) => /*#__PURE__*/React.createElement("g", {
    key: si,
    transform: `translate(${si * 120}, ${H + 28})`
  }, /*#__PURE__*/React.createElement("circle", {
    cx: 5,
    cy: 4,
    r: 4,
    fill: s.color || C[si % C.length]
  }), /*#__PURE__*/React.createElement("text", {
    x: 14,
    y: 8,
    fontSize: 10,
    fill: "var(--gs-chart-label)"
  }, s.label))))), tip && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: tip.ex + 12,
      top: tip.ey - 48,
      zIndex: 100,
      pointerEvents: "none",
      background: "var(--gs-tooltip-bg)",
      border: "1px solid var(--gs-tooltip-border)",
      borderRadius: "var(--gs-tooltip-radius)",
      padding: "8px 12px",
      boxShadow: "var(--gs-tooltip-shadow)",
      minWidth: "90px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginBottom: "4px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "8px",
      height: "8px",
      borderRadius: "999px",
      background: tip.color,
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "11px",
      color: "var(--gs-text-muted)"
    }
  }, tip.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "14px",
      fontWeight: 700,
      color: "var(--gs-text-primary)"
    }
  }, tip.y), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "10px",
      color: "var(--gs-text-muted)",
      marginTop: "2px"
    }
  }, "x = ", tip.x)));
}
Object.assign(__ds_scope, { LineChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/LineChart.jsx", error: String((e && e.message) || e) }); }

// components/charts/ProcessFlow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STATUS_COLOR = {
  default: "var(--gs-accent-base)",
  ok: "var(--gs-status-ok)",
  warn: "var(--gs-status-warn)",
  error: "var(--gs-status-error)",
  muted: "var(--gs-line-vert)"
};

/**
 * ProcessFlow — horizontal linear flow diagram: numbered step boxes connected by arrows.
 * Use for onboarding flows, data pipelines, and operational process documentation.
 */
function ProcessFlow({
  steps = [],
  // [{ id, label, sublabel?, status?: "default"|"ok"|"warn"|"error"|"muted" }]
  width = 640,
  height = 140,
  style,
  ...rest
}) {
  const n = steps.length;
  if (!n) return null;
  const pad = {
    x: 24,
    y: 24
  };
  const W = width - pad.x * 2;
  const H = height - pad.y * 2;
  const nodeW = Math.min(120, (W - (n - 1) * 32) / n);
  const nodeH = Math.min(64, H);
  const gap = (W - nodeW * n) / Math.max(n - 1, 1);
  const cy = pad.y + H / 2;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      display: "inline-block",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      fontFamily: "var(--gs-font)",
      display: "block",
      overflow: "visible"
    }
  }, steps.map((step, i) => {
    const x = pad.x + i * (nodeW + gap);
    const y = cy - nodeH / 2;
    const color = STATUS_COLOR[step.status || "default"];
    const nextX = x + nodeW;
    const arrowX = nextX + gap / 2;
    return /*#__PURE__*/React.createElement("g", {
      key: step.id || i
    }, i < n - 1 && /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
      x1: nextX + 4,
      y1: cy,
      x2: nextX + gap - 4,
      y2: cy,
      stroke: "var(--gs-chart-axis)",
      strokeWidth: 1.5,
      strokeDasharray: "3 3"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: `${nextX + gap - 2},${cy - 5} ${nextX + gap + 6},${cy} ${nextX + gap - 2},${cy + 5}`,
      fill: "var(--gs-chart-axis)"
    })), /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: nodeW,
      height: nodeH,
      rx: 4,
      fill: "var(--gs-bg-card)",
      stroke: color,
      strokeWidth: 1.5
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x + 16,
      cy: y + 16,
      r: 9,
      fill: color
    }), /*#__PURE__*/React.createElement("text", {
      x: x + 16,
      y: y + 16,
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontSize: 10,
      fontWeight: 700,
      fill: "var(--gs-bg-deep)"
    }, i + 1), /*#__PURE__*/React.createElement("text", {
      x: x + nodeW / 2,
      y: y + nodeH / 2 + (step.sublabel ? -7 : 0),
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontSize: 12,
      fontWeight: 700,
      fill: "var(--gs-text-primary)"
    }, step.label), step.sublabel && /*#__PURE__*/React.createElement("text", {
      x: x + nodeW / 2,
      y: y + nodeH / 2 + 11,
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontSize: 10,
      fill: "var(--gs-chart-label)"
    }, step.sublabel));
  })));
}
Object.assign(__ds_scope, { ProcessFlow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/ProcessFlow.jsx", error: String((e && e.message) || e) }); }

// components/charts/Sparkline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Sparkline — minimal inline trend line with no axes or labels.
 * Use inside KPI cards, table cells, or stat rows to show trend direction.
 */
function Sparkline({
  data = [],
  // array of numbers, or [{x,y}]
  width = 80,
  height = 32,
  color = "var(--gs-chart-1)",
  area = true,
  strokeWidth = 1.5,
  style,
  ...rest
}) {
  if (!data.length) return null;

  // Normalize to [{x,y}]
  const pts = data.map((d, i) => typeof d === "number" ? {
    x: i,
    y: d
  } : d);
  const xs = pts.map(p => p.x),
    ys = pts.map(p => p.y);
  const xMin = Math.min(...xs),
    xMax = Math.max(...xs);
  const yMin = Math.min(...ys),
    yMax = Math.max(...ys);
  const pad = 2;
  const sx = x => pad + (x - xMin) / (xMax - xMin || 1) * (width - pad * 2);
  const sy = y => height - pad - (y - yMin) / (yMax - yMin || 1) * (height - pad * 2);
  const sorted = [...pts].sort((a, b) => a.x - b.x);
  const polyPts = sorted.map(p => `${sx(p.x)},${sy(p.y)}`).join(" ");
  const areaD = `M${sx(sorted[0].x)},${height - pad} ` + sorted.map(p => `L${sx(p.x)},${sy(p.y)}`).join(" ") + ` L${sx(sorted[sorted.length - 1].x)},${height - pad} Z`;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      display: "inline-block",
      verticalAlign: "middle",
      ...style
    }
  }, rest), area && /*#__PURE__*/React.createElement("path", {
    d: areaD,
    fill: color,
    fillOpacity: 0.15
  }), /*#__PURE__*/React.createElement("polyline", {
    points: polyPts,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
Object.assign(__ds_scope, { Sparkline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/charts/Sparkline.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pill badge with optional leading dot. Used for "Demo Day" event tags and status pills.
 * Outline teal on a faint teal wash. See Design.md §5.3. */
function Badge({
  children,
  dot = true,
  tone = "accent",
  style,
  ...rest
}) {
  const tones = {
    accent: {
      color: "var(--gs-accent-bright)",
      border: "var(--gs-accent-base)",
      dotColor: "var(--gs-accent-bright)"
    },
    ok: {
      color: "var(--gs-status-ok)",
      border: "var(--gs-status-ok)",
      dotColor: "var(--gs-status-ok)"
    },
    warn: {
      color: "var(--gs-status-warn)",
      border: "var(--gs-status-warn)",
      dotColor: "var(--gs-status-warn)"
    },
    error: {
      color: "var(--gs-status-error)",
      border: "var(--gs-status-error)",
      dotColor: "var(--gs-status-error)"
    }
  };
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "6px 16px",
      borderRadius: "var(--gs-radius-pill)",
      border: `1px solid ${t.border}`,
      background: "var(--gs-accent-wash)",
      color: t.color,
      fontFamily: "var(--gs-font)",
      fontSize: "13px",
      fontWeight: 700,
      letterSpacing: "var(--gs-track-label)",
      textTransform: "uppercase",
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "6px",
      height: "6px",
      borderRadius: "999px",
      background: t.dotColor
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * goalsystems CTA button. Primary = solid teal on deep navy. Outline = teal stroke.
 * Labels are always uppercase with letter-spacing. Radius 4px. See Design.md §5.2.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  as = "button",
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 16px",
      fontSize: "12px",
      minHeight: "32px"
    },
    md: {
      padding: "11px 28px",
      fontSize: "13px",
      minHeight: "40px"
    },
    lg: {
      padding: "15px 36px",
      fontSize: "14px",
      minHeight: "48px"
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    fontFamily: "var(--gs-font)",
    fontWeight: 700,
    letterSpacing: "var(--gs-track-label)",
    textTransform: "uppercase",
    borderRadius: "var(--gs-radius-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "background 120ms ease, border-color 120ms ease, opacity 120ms ease",
    whiteSpace: "nowrap",
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: "var(--gs-accent-base)",
      color: "var(--gs-bg-deep)",
      border: "1px solid var(--gs-accent-base)"
    },
    outline: {
      background: "transparent",
      color: "var(--gs-accent-base)",
      border: "1px solid var(--gs-accent-base)"
    },
    ghost: {
      background: "transparent",
      color: "var(--gs-text-muted)",
      border: "1px solid var(--gs-line-vert)"
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      ...base,
      ...variants[variant]
    },
    disabled: Tag === "button" ? disabled : undefined
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Surface card for goalbus UI — dark navy fill, hairline border, 4px radius.
 * See Design.md §5.5. */
function Card({
  children,
  padding = "16px 20px",
  interactive = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: "var(--gs-bg-card)",
      borderRadius: "var(--gs-radius-sm)",
      border: "1px solid var(--gs-line-card)",
      padding,
      transition: "border-color 120ms ease",
      cursor: interactive ? "pointer" : "default",
      ...style
    },
    onMouseEnter: interactive ? e => e.currentTarget.style.borderColor = "var(--gs-accent-base)" : undefined,
    onMouseLeave: interactive ? e => e.currentTarget.style.borderColor = "var(--gs-line-card)" : undefined
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow / kicker label. Bright teal, uppercase, wide tracking. Sits above hero titles
 * and section headers. See Design.md §3.1. */
function Eyebrow({
  children,
  color = "var(--gs-accent-bright)",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-block",
      fontFamily: "var(--gs-font)",
      fontWeight: 700,
      fontSize: "var(--gs-size-eyebrow)",
      letterSpacing: "var(--gs-track-eyebrow)",
      textTransform: "uppercase",
      color,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DataTable — goalbus data grid. Transparent rows over dark, hairline dividers, uppercase
 * muted column headers, 40px rows. Pass `columns` and `rows`; cells render their raw value
 * unless a `render` is supplied per column. See Design.md §5.6. */
function DataTable({
  columns,
  rows,
  selectedColumn,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("table", _extends({
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontFamily: "var(--gs-font)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    style: {
      textAlign: c.align || "left",
      padding: "0 16px",
      height: "34px",
      fontSize: "12px",
      fontWeight: 700,
      letterSpacing: "var(--gs-track-col)",
      textTransform: "uppercase",
      color: "var(--gs-text-muted)",
      borderBottom: "1px solid var(--gs-line-row)",
      background: c.key === selectedColumn ? "var(--gs-accent-wash-strong)" : "transparent",
      width: c.width,
      whiteSpace: "nowrap"
    }
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, i) => /*#__PURE__*/React.createElement("tr", {
    key: row.id ?? i
  }, columns.map(c => /*#__PURE__*/React.createElement("td", {
    key: c.key,
    style: {
      textAlign: c.align || "left",
      padding: "0 16px",
      height: "var(--gs-row-h)",
      fontSize: "14px",
      fontWeight: 400,
      color: "var(--gs-text-primary)",
      borderBottom: "1px solid var(--gs-line-row)",
      background: c.key === selectedColumn ? "var(--gs-accent-wash-strong)" : "transparent",
      whiteSpace: "nowrap"
    }
  }, c.render ? c.render(row[c.key], row) : row[c.key]))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/LineBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * LineBadge — compact solid-teal identifier for transit lines/routes, e.g. "L4_R1".
 * Dark text on teal, 4px radius. See Design.md §9.3. */
function LineBadge({
  children,
  color = "var(--gs-accent-base)",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      background: color,
      color: "var(--gs-bg-deep)",
      fontFamily: "var(--gs-font)",
      fontSize: "12px",
      fontWeight: 700,
      letterSpacing: "0.5px",
      padding: "2px 8px",
      borderRadius: "var(--gs-radius-sm)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { LineBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/LineBadge.jsx", error: String((e && e.message) || e) }); }

// components/data/StatusDot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  ok: "var(--gs-status-ok)",
  warn: "var(--gs-status-warn)",
  error: "var(--gs-status-error)",
  muted: "var(--gs-text-muted)"
};

/**
 * StatusDot — small status indicator with optional label. ok/warn/error/muted tones.
 * See Design.md §2.2. */
function StatusDot({
  tone = "ok",
  label,
  size = 8,
  style,
  ...rest
}) {
  const color = TONES[tone];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "999px",
      background: color,
      flex: "none"
    }
  }), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--gs-font)",
      fontSize: "13px",
      fontWeight: 400,
      color: tone === "muted" ? "var(--gs-text-muted)" : "var(--gs-text-primary)"
    }
  }, label));
}
Object.assign(__ds_scope, { StatusDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatusDot.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — goalbus toggle. Teal track when on, muted track off, white thumb.
 * Controlled via `checked` + `onChange`. See Design.md §5.7. */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: "40px",
      height: "22px",
      borderRadius: "999px",
      border: "none",
      padding: 0,
      position: "relative",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.45 : 1,
      background: checked ? "var(--gs-accent-base)" : "rgba(157,178,188,0.25)",
      transition: "background 140ms ease",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "3px",
      left: checked ? "21px" : "3px",
      width: "16px",
      height: "16px",
      borderRadius: "999px",
      background: "var(--gs-text-primary)",
      transition: "left 140ms ease"
    }
  }));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Navbar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Navbar — goalbus top bar. Dark fill, hairline bottom border, logo at left followed by a
 * tenant separator + tenant name. Right-side `children` for actions. See Design.md §5.8. */
function Navbar({
  logoSrc = "assets/goal-logo-white.png",
  tenant,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      height: "var(--gs-navbar-h)",
      padding: "0 20px",
      background: "var(--gs-bg-card)",
      borderBottom: "1px solid var(--gs-line-nav)",
      display: "flex",
      alignItems: "center",
      gap: "16px",
      fontFamily: "var(--gs-font)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "goalsystems",
    style: {
      height: "20px",
      width: "auto",
      display: "block"
    }
  }), tenant && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "1px",
      height: "20px",
      background: "rgba(157,178,188,0.30)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "13px",
      color: "var(--gs-text-muted)"
    }
  }, tenant)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "12px"
    }
  }, children));
}
Object.assign(__ds_scope, { Navbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Navbar.jsx", error: String((e && e.message) || e) }); }

// ios-frame.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports (to window): IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard
//
// Usage — wrap your screen content in <IOSDevice> to get the bezel, status bar
// and home indicator (props: title, dark, keyboard):
//
//   <IOSDevice title="Settings">
//     ...your screen content...
//   </IOSDevice>
//   <IOSDevice dark title="Search" keyboard>…</IOSDevice>
/* END USAGE */

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    },
    "data-comment-anchor": "86c643f9b9-div-23-5"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 48,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 11,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 126,
      height: 37,
      borderRadius: 24,
      background: '#000',
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(IOSStatusBar, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
    title: title,
    dark: dark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: 34,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingBottom: 8,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 139,
      height: 5,
      borderRadius: 100,
      background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
    }
  })));
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ios-frame.jsx", error: String((e && e.message) || e) }); }

// slides/slides.jsx
try { (() => {
/* goalsystems / Demo Day slide templates (1920×1080). Built from Design.md §9.2.
 * Each slide is a fixed-canvas React component composing DS primitives. Exposes window.GBSlides. */

const SDS = window.GoalsystemsDesignSystem_5f544d;
const {
  Eyebrow,
  Badge,
  Button,
  NetworkMap,
  LineBadge,
  StatusDot
} = SDS;
const SIcon = window.GBIcon;
const W = 1920,
  H = 1080;
const stage = extra => ({
  position: "relative",
  width: W + "px",
  height: H + "px",
  overflow: "hidden",
  fontFamily: "var(--gs-font)",
  color: "var(--gs-text-primary)",
  ...extra
});
const gradientBg = {
  backgroundColor: "#00001B",
  backgroundImage: "var(--gs-bg-gradient)"
};
const flatBg = {
  background: "var(--gs-bg-deep)"
};
function Logo({
  logoSrc,
  h = 44
}) {
  return /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "goalsystems",
    style: {
      height: h + "px",
      width: "auto",
      flex: "none",
      alignSelf: "flex-start",
      display: "block"
    }
  });
}

// "Demo Day" is always the vector mark, never live text. demoday-anthracite.svg = light mark (dark bg).
function DemoDayMark({
  src,
  h = 56
}) {
  return /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "Demo Day",
    style: {
      height: h + "px",
      width: "auto",
      flex: "none",
      alignSelf: "flex-start",
      display: "block"
    }
  });
}

/* ── Title / section cover ── */
function TitleSlide({
  logoSrc = "../../assets/goal-logo-white.png",
  demodaySrc = "../../assets/demoday-anthracite.svg"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: stage(gradientBg)
  }, /*#__PURE__*/React.createElement(NetworkMap, {
    style: {
      position: "absolute",
      top: -60,
      right: -40
    },
    width: 760,
    height: 620
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: "96px 110px",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    logoSrc: logoSrc,
    h: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement(DemoDayMark, {
    src: demodaySrc,
    h: 64
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "32px 0 0",
      fontSize: "120px",
      lineHeight: 0.98,
      fontWeight: 700,
      letterSpacing: "-3px"
    }
  }, "goalbus en vivo", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "28px 0 0",
      maxWidth: "900px",
      fontSize: "30px",
      lineHeight: 1.4,
      color: "var(--gs-text-muted)"
    }
  }, "Planificaci\xF3n, programaci\xF3n y operaci\xF3n del transporte p\xFAblico \u2014 de principio a fin.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      gap: "48px",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(SlideDetail, {
    label: "Fecha",
    value: "Mi\xE9rcoles 22 de julio"
  }), /*#__PURE__*/React.createElement(SlideDetail, {
    label: "Hora",
    value: "9:00 a.m."
  }), /*#__PURE__*/React.createElement(SlideDetail, {
    label: "Lugar",
    value: "Bogot\xE1 \xB7 Colombia"
  }))));
}
function SlideDetail({
  label,
  value
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-accent-bright)",
      fontSize: "16px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "3px"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-text-primary)",
      fontSize: "34px",
      fontWeight: 700,
      marginTop: "8px"
    }
  }, value));
}

/* ── Content slide (flat bg) ── */
function ContentSlide({
  logoSrc = "../../assets/goal-logo-white.png"
}) {
  const points = [{
    icon: "route",
    t: "Planificación de red",
    d: "Diseño de líneas y recorridos con datos de demanda reales."
  }, {
    icon: "calendar",
    t: "Programación de horarios",
    d: "Turnos y frecuencias con detección de conflictos antes de publicar."
  }, {
    icon: "bus",
    t: "Operación en tiempo real",
    d: "Supervisión de flota e incidencias dentro de rango de servicio."
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: stage(flatBg)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: "96px 110px",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Una sola plataforma"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "18px 0 0",
      fontSize: "64px",
      fontWeight: 700,
      letterSpacing: "-2px",
      lineHeight: 1.05
    }
  }, "Del plano de red a la operaci\xF3n diaria", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, ".")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "76px",
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "40px"
    }
  }, points.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.t
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: "64px",
      height: "64px",
      borderRadius: "8px",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--gs-accent-wash)",
      border: "1px solid var(--gs-accent-base)"
    }
  }, /*#__PURE__*/React.createElement(SIcon, {
    name: p.icon,
    size: 30,
    color: "var(--gs-accent-bright)"
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "26px 0 0",
      fontSize: "32px",
      fontWeight: 700,
      letterSpacing: "-0.5px"
    }
  }, p.t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "14px 0 0",
      fontSize: "24px",
      lineHeight: 1.45,
      color: "var(--gs-text-muted)"
    }
  }, p.d)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    logoSrc: logoSrc,
    h: 36
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "20px"
    }
  }, "Demo Day \xB7 goalbus"))));
}

/* ── Metric / big number slide ── */
function MetricSlide({
  logoSrc = "../../assets/goal-logo-white.png"
}) {
  const stats = [{
    v: "120+",
    l: "ciudades operadas"
  }, {
    v: "38.000",
    l: "vehículos programados"
  }, {
    v: "1,4 M",
    l: "viajes diarios"
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: stage(flatBg)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: "96px 110px",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "En cifras"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "18px 0 0",
      fontSize: "60px",
      fontWeight: 700,
      letterSpacing: "-2px"
    }
  }, "La escala de la operaci\xF3n", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, ".")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      marginBottom: "auto",
      display: "flex",
      gap: "0"
    }
  }, stats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      paddingLeft: i ? "56px" : 0,
      borderLeft: i ? "1px solid var(--gs-line-vert)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "108px",
      fontWeight: 700,
      letterSpacing: "-4px",
      lineHeight: 1,
      color: i === 1 ? "var(--gs-accent-bright)" : "var(--gs-text-primary)"
    }
  }, s.v), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "18px",
      fontSize: "26px",
      color: "var(--gs-text-muted)"
    }
  }, s.l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    logoSrc: logoSrc,
    h: 36
  }))));
}

/* ── Product demo / screenshot slide ── */
function DemoSlide({
  logoSrc = "../../assets/goal-logo-white.png",
  goalbusSrc = "../../assets/goalbus-white.png"
}) {
  const rows = [{
    l: "L4_R1",
    s: "06:00",
    st: {
      tone: "ok",
      label: "Publicado"
    }
  }, {
    l: "L4_R1",
    s: "06:14",
    st: {
      tone: "warn",
      label: "Solape"
    }
  }, {
    l: "L7_R3",
    s: "06:18",
    st: {
      tone: "ok",
      label: "Publicado"
    }
  }, {
    l: "L2_R5",
    s: "06:25",
    st: {
      tone: "error",
      label: "Sin conductor"
    }
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: stage(gradientBg)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: "96px 110px",
      display: "flex",
      alignItems: "center",
      gap: "72px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "560px",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "60px",
      fontWeight: 700,
      letterSpacing: "-2px",
      lineHeight: 1.05
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, "Long"), "Distance"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "24px 0 0",
      fontSize: "26px",
      lineHeight: 1.45,
      color: "var(--gs-text-muted)"
    }
  }, "Construye y publica la programaci\xF3n de una l\xEDnea completa. Los conflictos de veh\xEDculo y conductor se marcan antes de publicar."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "44px"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    logoSrc: logoSrc,
    h: 36
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      borderRadius: "12px",
      overflow: "hidden",
      border: "1px solid var(--gs-line-card)",
      background: "#070920",
      boxShadow: "var(--gs-shadow-screenshot)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "56px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "0 22px",
      background: "var(--gs-bg-card)",
      borderBottom: "1px solid var(--gs-line-nav)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: goalbusSrc,
    alt: "goalbus",
    style: {
      height: "22px"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: "1px",
      height: "20px",
      background: "rgba(157,178,188,0.3)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "18px"
    }
  }, "Programaci\xF3n \xB7 L\xEDnea 4"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "ok",
    dot: false
  }, "en vivo"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 26px"
    }
  }, rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
      padding: "18px 4px",
      borderBottom: i < rows.length - 1 ? "1px solid var(--gs-line-row)" : "none"
    }
  }, /*#__PURE__*/React.createElement(LineBadge, null, r.l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "22px",
      fontVariantNumeric: "tabular-nums"
    }
  }, r.s), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(StatusDot, {
    tone: r.st.tone,
    label: r.st.label
  }))))))));
}

/* ── Closing / invitation slide ── */
function ClosingSlide({
  logoSrc = "../../assets/goal-logo-white.png"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: stage(gradientBg)
  }, /*#__PURE__*/React.createElement(NetworkMap, {
    style: {
      position: "absolute",
      top: -50,
      right: -30
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: "110px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Te invitamos a la demo en vivo"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "26px 0 0",
      fontSize: "88px",
      fontWeight: 700,
      letterSpacing: "-3px",
      lineHeight: 1.02
    }
  }, "Conversemos sobre tu red", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, ".")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "56px",
      display: "flex",
      gap: "72px",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "26px",
      fontWeight: 700,
      letterSpacing: "-0.5px"
    }
  }, "Ander Telleria"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-accent-bright)",
      fontSize: "16px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "2px",
      marginTop: "6px"
    }
  }, "Managing Director")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "26px",
      fontWeight: 700,
      letterSpacing: "-0.5px"
    }
  }, "Rafael G\xF3mez"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-accent-bright)",
      fontSize: "16px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "2px",
      marginTop: "6px"
    }
  }, "Onboarding Architect")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      color: "var(--gs-accent-bright)",
      fontSize: "24px"
    }
  }, "rgomez@goalsystems.com")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "72px",
      paddingTop: "28px",
      borderTop: "1px solid var(--gs-line-soft)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    logoSrc: logoSrc,
    h: 40
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "20px"
    }
  }, "goalsystems.com"))));
}
window.GBSlides = {
  TitleSlide,
  ContentSlide,
  MetricSlide,
  DemoSlide,
  ClosingSlide
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/slides.jsx", error: String((e && e.message) || e) }); }

// ui_kits/driver-app/driver-app.jsx
try { (() => {
/* goalbus Driver App — conductor companion
 * Cloned from real app screenshots, June 2026.
 * Screens: Dashboard · Calendario · Solicitudes · Mensajes
 * Exposes window.GBDriverApp
 */

const C = {
  bg: '#090D1B',
  header: '#111827',
  card: '#131E2F',
  cardBorder: 'rgba(255,255,255,0.08)',
  teal: '#29CBB5',
  tealBright: '#6DFFE7',
  white: '#F3F7F8',
  muted: '#9DB2BC',
  warn: '#F59E0B',
  error: '#EF4444',
  green: '#29CBB5',
  divider: 'rgba(255,255,255,0.09)'
};
const F = "system-ui, -apple-system, 'Segoe UI', sans-serif";

/* ─── Icons (inline SVG) ─── */
function Icon({
  name,
  size = 22,
  color = C.muted,
  style
}) {
  const s = {
    width: size,
    height: size,
    display: 'block',
    ...style
  };
  const paths = {
    home: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "1.8",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M3 9.5L12 3l9 6.5V21H15v-5h-6v5H3V9.5z",
      strokeLinejoin: "round"
    })),
    calendar: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "1.8",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "4",
      width: "18",
      height: "18",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 2v4M8 2v4M3 10h18"
    })),
    plus: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "1.8",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 8v8M8 12h8"
    })),
    messages: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "1.8",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8 10h8M8 14h5"
    })),
    back: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "2",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M15 18l-6-6 6-6"
    })),
    info: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "1.8",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 8v1M12 11v5"
    })),
    chevron: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "2",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9 18l6-6-6-6"
    })),
    chevronD: /*#__PURE__*/React.createElement("svg", {
      style: s,
      fill: "none",
      stroke: color,
      strokeWidth: "2",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M6 9l6 6 6-6"
    }))
  };
  return paths[name] || null;
}

/* ─── Top Bar ─── */
function TopBar({
  back,
  title
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.header,
      padding: '48px 20px 14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontFamily: F
    }
  }, back ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "back",
    size: 22,
    color: C.white
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.white,
      fontSize: 20,
      fontWeight: 700
    }
  }, title)) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.white,
      fontSize: 16,
      fontWeight: 700,
      letterSpacing: -0.3
    }
  }, "goal", /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.teal
    }
  }, "bus")), !back && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: C.teal,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#00001B',
      fontSize: 13,
      fontWeight: 700,
      fontFamily: F
    }
  }, "AA")));
}

/* ─── Bottom Nav ─── */
function BottomNav({
  active,
  onTab
}) {
  const tabs = [{
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'home'
  }, {
    id: 'calendario',
    label: 'Calendario',
    icon: 'calendar'
  }, {
    id: 'solicitudes',
    label: 'Solicitudes',
    icon: 'plus'
  }, {
    id: 'mensajes',
    label: 'Mensajes',
    icon: 'messages',
    badge: true
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.bg,
      borderTop: `1px solid ${C.divider}`,
      display: 'flex',
      fontFamily: F,
      paddingBottom: 16
    }
  }, tabs.map(t => {
    const isActive = active === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onTab(t.id),
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        padding: '10px 0 4px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        borderTop: `2px solid ${isActive ? C.teal : 'transparent'}`,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: t.icon,
      size: 22,
      color: isActive ? C.teal : C.muted
    }), t.badge && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 0,
        right: -2,
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: C.teal,
        border: `2px solid ${C.bg}`
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: isActive ? C.teal : C.muted,
        fontWeight: isActive ? 700 : 400
      }
    }, t.label));
  }));
}

/* ─── Dashboard Screen ─── */
function DashboardScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      background: C.bg,
      fontFamily: F
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 320,
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(160deg, #0C1830 0%, #040811 60%)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      opacity: 0.18
    },
    viewBox: "0 0 390 160",
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "60",
    width: "350",
    height: "90",
    rx: "14",
    fill: "#29CBB5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "34",
    y: "38",
    width: "240",
    height: "30",
    rx: "6",
    fill: "#29CBB5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "36",
    y: "66",
    width: "44",
    height: "34",
    rx: "4",
    fill: "#090D1B",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "90",
    y: "66",
    width: "44",
    height: "34",
    rx: "4",
    fill: "#090D1B",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "144",
    y: "66",
    width: "44",
    height: "34",
    rx: "4",
    fill: "#090D1B",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "198",
    y: "66",
    width: "44",
    height: "34",
    rx: "4",
    fill: "#090D1B",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "270",
    y: "70",
    width: "80",
    height: "26",
    rx: "4",
    fill: "#090D1B",
    opacity: ".6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "70",
    cy: "152",
    r: "20",
    fill: "#1C2341"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "310",
    cy: "152",
    r: "20",
    fill: "#1C2341"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to bottom, transparent 30%, rgba(9,13,27,0.95) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 24,
      left: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: C.muted,
      marginBottom: 4
    }
  }, "jueves, 25 junio"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32,
      fontWeight: 700,
      color: C.white,
      letterSpacing: -1
    }
  }, "\xA1Hola, Alan!"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: C.white,
      marginBottom: 14
    }
  }, "\xDAltimos mensajes"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      paddingBottom: 4
    }
  }, [{
    title: '¡La solicitud de intercambio ha sido aprobada!',
    body: 'Su solicitud de intercambio entre 10 jun y 10 jun ha sido aprobada.',
    from: 'alan.albers@otto.com',
    time: '11:55'
  }, {
    title: 'Solicitud de intercambio para revisión',
    body: 'Alex Angus ha aceptado la solicitud de intercambio en…',
    from: 'alan.albers@otto.com',
    time: '11:45'
  }].map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      minWidth: 220,
      background: C.card,
      border: `1px solid ${C.teal}`,
      borderRadius: 10,
      padding: '14px 16px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: C.white,
      lineHeight: 1.4,
      marginBottom: 6
    }
  }, m.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: C.muted,
      lineHeight: 1.45,
      marginBottom: 8
    }
  }, m.body), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: C.muted
    }
  }, m.from, " \xB7 ", m.time))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 24px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      padding: '13px',
      background: 'rgba(157,178,188,0.12)',
      border: '1px solid rgba(157,178,188,0.2)',
      borderRadius: 10,
      color: C.muted,
      fontSize: 15,
      fontWeight: 600,
      fontFamily: F,
      cursor: 'pointer'
    }
  }, "Entrada")));
}

/* ─── Calendar Screen ─── */
const CAL_DAYS = [
// week, [day, indicator: null/"?"/"dot"/"dot-y"/"dot-dark"/"circle"/"sel"]
[19, [{
  d: 4,
  i: '?'
}, {
  d: 5,
  i: '?'
}, {
  d: 6,
  i: '?'
}, {
  d: 7,
  i: '?'
}, {
  d: 8,
  i: '?'
}, {
  d: 9,
  i: '?'
}, {
  d: 10,
  i: '?'
}]], [20, [{
  d: 11,
  i: 'dot'
}, {
  d: 12,
  i: 'dot-y'
}, {
  d: 13,
  i: 'dot-dark'
}, {
  d: 14,
  i: 'sel'
}, {
  d: 15,
  i: 'circle'
}, {
  d: 16,
  i: 'dot'
}, {
  d: 17,
  i: 'circle'
}]], [21, [{
  d: 18,
  i: 'circle'
}, {
  d: 19,
  i: 'circle'
}, {
  d: 20,
  i: 'circle'
}, {
  d: 21,
  i: 'dot'
}, {
  d: 22,
  i: 'dot'
}, {
  d: 23,
  i: 'dot'
}, {
  d: 24,
  i: 'dot'
}]]];
const WEEK_DAYS = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'];
function CalDot({
  type
}) {
  if (!type || type === '?') return /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: C.muted
    }
  }, type || '');
  if (type === 'dot') return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: C.tealBright
    }
  });
  if (type === 'dot-y') return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: C.warn
    }
  });
  if (type === 'dot-dark') return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.25)'
    }
  });
  if (type === 'circle') return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      border: `1.5px solid ${C.tealBright}`
    }
  });
  return null;
}
function CalendarScreen({
  onDetail
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      background: C.bg,
      fontFamily: F
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 20px 8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 28,
      fontWeight: 700,
      color: C.white
    }
  }, "mayo 2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      color: C.muted,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 16,
    color: C.muted
  }), /*#__PURE__*/React.createElement("span", null, "Leyenda"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '32px repeat(7,1fr)',
      padding: '0 16px',
      borderBottom: `1px solid ${C.divider}`
    }
  }, /*#__PURE__*/React.createElement("div", null), WEEK_DAYS.map(d => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      textAlign: 'center',
      fontSize: 12,
      color: C.muted,
      padding: '4px 0'
    }
  }, d))), CAL_DAYS.map(([wk, days]) => /*#__PURE__*/React.createElement("div", {
    key: wk,
    style: {
      display: 'grid',
      gridTemplateColumns: '32px repeat(7,1fr)',
      padding: '0 16px',
      borderBottom: `1px solid ${C.divider}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 11,
      color: 'rgba(157,178,188,0.4)',
      fontWeight: 700
    }
  }, wk), days.map(({
    d,
    i
  }) => {
    const isSel = i === 'sel';
    return /*#__PURE__*/React.createElement("div", {
      key: d,
      onClick: () => isSel && onDetail(),
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 0',
        cursor: isSel ? 'pointer' : 'default'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: isSel ? 36 : 'auto',
        height: isSel ? 42 : 'auto',
        border: isSel ? `2px solid ${C.tealBright}` : 'none',
        borderRadius: isSel ? 18 : 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        color: C.white,
        fontWeight: isSel ? 700 : 400
      }
    }, d), /*#__PURE__*/React.createElement(CalDot, {
      type: isSel ? 'dot' : i
    })));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      padding: '8px 0',
      borderBottom: `1px solid ${C.divider}`,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronD",
    size: 18,
    color: C.muted
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 20,
      top: -18,
      width: 44,
      height: 44,
      borderRadius: '50%',
      background: C.teal,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#00001B',
      fontSize: 26,
      lineHeight: 1,
      marginTop: -2
    }
  }, "+"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: C.white,
      marginBottom: 16
    }
  }, "14 may 2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      border: `2px solid rgba(157,178,188,0.4)`,
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 60,
      borderLeft: `2px dashed ${C.tealBright}`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      border: `2px solid rgba(157,178,188,0.4)`,
      background: 'transparent'
    }
  })), /*#__PURE__*/React.createElement("div", {
    onClick: onDetail,
    style: {
      flex: 1,
      background: C.card,
      border: `1px solid ${C.cardBorder}`,
      borderRadius: 10,
      padding: '12px 14px',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: C.tealBright
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: C.white
    }
  }, "Night")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: C.muted,
      lineHeight: 1.6
    }
  }, "Empieza: 21:49 @ West Depot Parking", /*#__PURE__*/React.createElement("br", null), "Termina: 01:33 @ West Depot Parking", /*#__PURE__*/React.createElement("br", null), "Tipo Veh\xEDculo: Standard"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron",
    size: 18,
    color: C.muted
  }))))));
}

/* ─── Detalle de las tareas ─── */
const TRIPS = [{
  time: '21:49 - 21:54',
  label: 'Inicio de servicio',
  from: 'West Depot Parking',
  to: null,
  badge: null
}, {
  time: '21:54 - 22:00',
  label: '-',
  from: 'West Depot Parking',
  fromT: '21:54',
  to: 'Hertzallee-3109',
  toT: '22:00',
  badge: 'VACÍO'
}, {
  time: '22:00 - 22:46',
  label: '-',
  from: 'Hertzallee-3109',
  fromT: '22:00',
  to: 'Johannesstift-2873',
  toT: '22:46',
  badge: '8604',
  badgeSolid: true
}, {
  time: '23:02 - 23:03',
  label: '-',
  from: 'Johannesstift-2873',
  fromT: '23:02',
  to: 'DRK-Kliniken Westend-3515',
  toT: '23:03',
  badge: 'VACÍO'
}];
function TaskDetail({
  onBack
}) {
  const [tab, setTab] = React.useState('eventos');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      background: C.bg,
      fontFamily: F
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    back: true,
    title: "Detalle de las tareas"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: C.white,
      lineHeight: 1.7,
      marginBottom: 16
    }
  }, "Night - 21:49 a 01:33", /*#__PURE__*/React.createElement("br", null), "Desde West Depot Parking hasta West Depot Parking", /*#__PURE__*/React.createElement("br", null), "West Depot", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.muted
    }
  }, "Tiempo efectivo: 03:44")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 16
    }
  }, ['eventos', 'general'].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setTab(t),
    style: {
      padding: '8px 20px',
      borderRadius: 999,
      background: tab === t ? C.teal : 'transparent',
      border: `1.5px solid ${tab === t ? C.teal : 'rgba(255,255,255,0.25)'}`,
      color: tab === t ? '#00001B' : C.white,
      fontSize: 14,
      fontWeight: 700,
      fontFamily: F,
      cursor: 'pointer',
      textTransform: 'capitalize'
    }
  }, t.charAt(0).toUpperCase() + t.slice(1)))), TRIPS.map((tr, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: C.card,
      border: `1px solid ${C.cardBorder}`,
      borderRadius: 12,
      padding: '14px 16px',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: C.white
    }
  }, tr.time), tr.badge && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      padding: '3px 10px',
      borderRadius: 4,
      background: tr.badgeSolid ? C.teal : 'transparent',
      border: tr.badgeSolid ? 'none' : `1.5px solid ${C.teal}`,
      color: tr.badgeSolid ? '#00001B' : C.teal
    }
  }, tr.badge)), !tr.to ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: C.white,
      fontWeight: 700
    }
  }, tr.from) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      border: `2px solid rgba(157,178,188,0.35)`,
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      width: 1,
      borderLeft: `2px dashed rgba(157,178,188,0.25)`,
      margin: '4px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      border: `2px solid rgba(157,178,188,0.35)`,
      background: 'transparent'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      paddingBottom: 10,
      borderBottom: `1px solid ${C.divider}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: C.white
    }
  }, tr.from), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: C.muted
    }
  }, tr.fromT)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      paddingTop: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: C.white
    }
  }, tr.to), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: C.muted
    }
  }, tr.toT))))))));
}

/* ─── Solicitudes Screen ─── */
const REQUESTS = [{
  type: 'Annual Leave',
  status: 'Pendiente',
  statusColor: C.warn,
  reqDate: '9 jun 2026',
  start: '10 jun 2026',
  end: '10 jun 2026'
}, {
  type: 'Annual Leave',
  status: 'Rechazada',
  statusColor: '#EF4444',
  reqDate: '4 jun 2026',
  start: '8 jun 2026',
  end: '15 jun 2026',
  by: 'user.consultant@otto.com'
}, {
  type: 'Parental Leave',
  status: 'Aprobada',
  statusColor: C.green,
  reqDate: '3 jun 2026',
  start: '3 jun 2026',
  end: '3 jun 2026',
  by: 'user.consultant@otto.com'
}, {
  type: 'Annual Leave',
  status: 'Aprobada',
  statusColor: C.green,
  reqDate: '14 may 2026',
  start: '19 may 2026',
  end: '20 may 2026',
  by: 'user.consultant@otto.com'
}, {
  type: 'Parental Leave',
  status: 'Rechazada',
  statusColor: '#EF4444',
  reqDate: '1 jun 2026',
  start: '16 may 2026',
  end: '16 may 2026',
  by: 'user.consultant@otto.com'
}, {
  type: 'Annual Leave',
  status: 'Aprobada',
  statusColor: C.green,
  reqDate: '20 mar 2026',
  start: '25 mar 2026',
  end: '25 mar 2026'
}];
function SolicitudesScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      background: C.bg,
      fontFamily: F
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      fontWeight: 700,
      color: C.white,
      marginBottom: 16
    }
  }, "Hist\xF3rico de Solicitudes"), REQUESTS.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderBottom: `1px solid ${C.divider}`,
      padding: '16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: C.white
    }
  }, r.type), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: r.statusColor
    }
  }, r.status)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: C.muted,
      lineHeight: 1.7
    }
  }, "D\xEDa de solicitud: ", r.reqDate, /*#__PURE__*/React.createElement("br", null), "Comienza: ", r.start, /*#__PURE__*/React.createElement("br", null), "Finaliza: ", r.end, r.by && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), "\xDAltima gesti\xF3n por ", r.by))))));
}

/* ─── Mensajes Screen ─── */
function MensajesScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      background: C.bg,
      fontFamily: F
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      fontWeight: 700,
      color: C.white,
      marginBottom: 16
    }
  }, "Mensajes"), [{
    title: '¡La solicitud de intercambio ha sido aprobada!',
    body: 'Su solicitud de intercambio entre 10 jun y 10 jun ha sido aprobada.',
    from: 'alan.albers@otto.com',
    time: '11:55',
    unread: true
  }, {
    title: 'Solicitud de intercambio para revisión',
    body: 'Alex Angus ha aceptado la solicitud de intercambio en turno nocturno.',
    from: 'alan.albers@otto.com',
    time: '11:45',
    unread: true
  }, {
    title: 'Cambio de turno confirmado',
    body: 'Tu turno del 12 jun ha sido reasignado correctamente.',
    from: 'goalbus-system',
    time: '09:12',
    unread: false
  }].map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderBottom: `1px solid ${C.divider}`,
      padding: '14px 0',
      display: 'flex',
      gap: 12
    }
  }, m.unread && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: C.teal,
      flexShrink: 0,
      marginTop: 6
    }
  }), !m.unread && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: C.white,
      lineHeight: 1.4,
      marginBottom: 4
    }
  }, m.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: C.muted,
      lineHeight: 1.45,
      marginBottom: 6
    }
  }, m.body), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'rgba(157,178,188,0.55)'
    }
  }, m.from, " \xB7 ", m.time))))));
}

/* ─── Root ─── */
function GBDriverApp() {
  const [tab, setTab] = React.useState('calendario');
  const [showDetail, setShowDetail] = React.useState(false);
  if (showDetail) return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 390,
      height: 844,
      display: 'flex',
      flexDirection: 'column',
      background: C.bg,
      borderRadius: 48,
      overflow: 'hidden',
      boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
      fontFamily: F
    }
  }, /*#__PURE__*/React.createElement(TaskDetail, {
    onBack: () => setShowDetail(false)
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 390,
      height: 844,
      display: 'flex',
      flexDirection: 'column',
      background: C.bg,
      borderRadius: 48,
      overflow: 'hidden',
      boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
      fontFamily: F
    }
  }, /*#__PURE__*/React.createElement(TopBar, null), tab === 'dashboard' && /*#__PURE__*/React.createElement(DashboardScreen, null), tab === 'calendario' && /*#__PURE__*/React.createElement(CalendarScreen, {
    onDetail: () => setShowDetail(true)
  }), tab === 'solicitudes' && /*#__PURE__*/React.createElement(SolicitudesScreen, null), tab === 'mensajes' && /*#__PURE__*/React.createElement(MensajesScreen, null), /*#__PURE__*/React.createElement(BottomNav, {
    active: tab,
    onTab: setTab
  }));
}
window.GBDriverApp = GBDriverApp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/driver-app/driver-app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goalbus-app/app.jsx
try { (() => {
/* goalbus operations app — UI kit shell.
 * Composes design-system primitives (Navbar, DataTable, LineBadge, StatusDot, Switch,
 * Button, Badge, NetworkMap, Card) + GBIcon. Exposes window.GBApp. */

const DS = window.GoalsystemsDesignSystem_5f544d;
const {
  Navbar,
  Button,
  Badge,
  DataTable,
  LineBadge,
  StatusDot,
  Switch,
  NetworkMap,
  Card
} = DS;
const Icon = window.GBIcon;
const NAV = [{
  id: "dashboard",
  icon: "dashboard",
  label: "Dashboard"
}, {
  id: "programacion",
  icon: "calendar",
  label: "Programación"
}, {
  id: "mapa",
  icon: "map",
  label: "Mapa de red"
}, {
  id: "operacion",
  icon: "bus",
  label: "Operación"
}, {
  id: "reportes",
  icon: "chart",
  label: "Reportes"
}, {
  id: "ajustes",
  icon: "settings",
  label: "Ajustes"
}];
const TRIPS = [{
  id: 1,
  linea: "L4_R1",
  salida: "06:00",
  llegada: "06:48",
  vehiculo: "BUS-2241",
  conductor: "M. Rodríguez",
  headway: "8 min",
  estado: {
    tone: "ok",
    label: "Publicado"
  }
}, {
  id: 2,
  linea: "L4_R1",
  salida: "06:08",
  llegada: "06:57",
  vehiculo: "BUS-2188",
  conductor: "J. Castaño",
  headway: "8 min",
  estado: {
    tone: "ok",
    label: "Publicado"
  }
}, {
  id: 3,
  linea: "L4_R1",
  salida: "06:14",
  llegada: "07:05",
  vehiculo: "BUS-2241",
  conductor: "L. Pérez",
  headway: "6 min",
  estado: {
    tone: "warn",
    label: "Solape vehículo"
  }
}, {
  id: 4,
  linea: "L4_R1",
  salida: "06:24",
  llegada: "07:12",
  vehiculo: "BUS-2310",
  conductor: "A. Quintero",
  headway: "10 min",
  estado: {
    tone: "ok",
    label: "Publicado"
  }
}, {
  id: 5,
  linea: "L4_R1",
  salida: "06:30",
  llegada: "07:21",
  vehiculo: "BUS-2055",
  conductor: "—",
  headway: "6 min",
  estado: {
    tone: "error",
    label: "Sin conductor"
  }
}, {
  id: 6,
  linea: "L4_R1",
  salida: "06:38",
  llegada: "07:29",
  vehiculo: "BUS-2188",
  conductor: "C. Mejía",
  headway: "8 min",
  estado: {
    tone: "ok",
    label: "Publicado"
  }
}, {
  id: 7,
  linea: "L4_R1",
  salida: "06:46",
  llegada: "07:37",
  vehiculo: "BUS-2310",
  conductor: "S. Ortega",
  headway: "8 min",
  estado: {
    tone: "ok",
    label: "Publicado"
  }
}];
const LINES = [{
  code: "L4_R1",
  name: "Portal Norte → Centro",
  vehiculos: 24,
  color: "#29CBB5"
}, {
  code: "L7_R3",
  name: "Suba → Calle 100",
  vehiculos: 18,
  color: "#6DFFE7"
}, {
  code: "L2_R5",
  name: "Usme → Av. Caracas",
  vehiculos: 30,
  color: "#F59E0B"
}, {
  code: "L9_R1",
  name: "Dorado → Aeropuerto",
  vehiculos: 12,
  color: "#9db2bc"
}];
function Sidebar({
  active,
  onNav
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      width: "232px",
      flex: "none",
      background: "#070920",
      borderRight: "1px solid var(--gs-line-nav)",
      padding: "16px 12px",
      display: "flex",
      flexDirection: "column",
      gap: "4px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 12px 18px",
      color: "var(--gs-text-muted)",
      fontSize: "11px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "2px"
    }
  }, "Centro de control"), NAV.map(n => {
    const on = n.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      onClick: () => onNav(n.id),
      style: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10px 12px",
        border: "none",
        borderRadius: "var(--gs-radius-sm)",
        cursor: "pointer",
        background: on ? "var(--gs-accent-wash)" : "transparent",
        color: on ? "var(--gs-accent-bright)" : "var(--gs-text-muted)",
        fontFamily: "var(--gs-font)",
        fontSize: "14px",
        fontWeight: on ? 700 : 400,
        textAlign: "left",
        transition: "background 120ms ease, color 120ms ease"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n.icon,
      size: 18,
      color: on ? "var(--gs-accent-bright)" : "var(--gs-text-muted)"
    }), n.label);
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      padding: "12px",
      borderTop: "1px solid var(--gs-line-nav)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "12px",
      color: "var(--gs-text-muted)"
    }
  }, "Versi\xF3n de horario"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "14px",
      color: "var(--gs-text-primary)",
      fontWeight: 700,
      marginTop: "2px"
    }
  }, "Invierno 2026 \xB7 v2.4")));
}
function PageHead({
  title,
  sub,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      marginBottom: "20px",
      gap: "20px"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      color: "var(--gs-text-primary)",
      fontSize: "26px",
      fontWeight: 700,
      letterSpacing: "-0.5px"
    }
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "6px",
      color: "var(--gs-text-muted)",
      fontSize: "14px"
    }
  }, sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px"
    }
  }, children));
}
function FilterBar() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "18px",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "0 12px",
      height: "34px",
      background: "var(--gs-bg-card)",
      border: "1px solid var(--gs-line-card)",
      borderRadius: "var(--gs-radius-sm)",
      color: "var(--gs-text-muted)",
      fontSize: "13px",
      minWidth: "220px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15
  }), "Buscar viaje, veh\xEDculo o conductor"), ["Día hábil", "06:00 – 09:00", "Sentido norte"].map((f, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      height: "34px",
      padding: "0 12px",
      background: "var(--gs-bg-card)",
      border: "1px solid var(--gs-line-card)",
      borderRadius: "var(--gs-radius-sm)",
      color: "var(--gs-text-primary)",
      fontSize: "13px"
    }
  }, f, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 14,
    color: "var(--gs-text-muted)"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "var(--gs-text-muted)",
      fontSize: "13px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "filter",
    size: 15
  }), " 7 de 142 viajes"));
}
function ScheduleView({
  selectedId,
  onSelect
}) {
  const columns = [{
    key: "linea",
    label: "Línea",
    render: v => /*#__PURE__*/React.createElement(LineBadge, null, v)
  }, {
    key: "salida",
    label: "Salida",
    align: "right"
  }, {
    key: "llegada",
    label: "Llegada",
    align: "right"
  }, {
    key: "headway",
    label: "Intervalo",
    align: "right"
  }, {
    key: "vehiculo",
    label: "Vehículo"
  }, {
    key: "conductor",
    label: "Conductor",
    render: v => v === "—" ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gs-status-error)"
      }
    }, "Sin asignar") : v
  }, {
    key: "estado",
    label: "Estado",
    render: v => /*#__PURE__*/React.createElement(StatusDot, {
      tone: v.tone,
      label: v.label
    })
  }];
  // Custom rows with selection — wrap DataTable cells via clickable overlay rows.
  return /*#__PURE__*/React.createElement(Card, {
    padding: "6px 8px",
    style: {
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: "420px",
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontFamily: "var(--gs-font)"
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    style: {
      position: "sticky",
      top: 0,
      zIndex: 1,
      textAlign: c.align || "left",
      padding: "0 14px",
      height: "38px",
      fontSize: "12px",
      fontWeight: 700,
      letterSpacing: "var(--gs-track-col)",
      textTransform: "uppercase",
      color: "var(--gs-text-muted)",
      background: "var(--gs-bg-card)",
      borderBottom: "1px solid var(--gs-line-row)",
      whiteSpace: "nowrap"
    }
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, TRIPS.map(row => {
    const sel = row.id === selectedId;
    return /*#__PURE__*/React.createElement("tr", {
      key: row.id,
      onClick: () => onSelect(row.id),
      style: {
        cursor: "pointer",
        background: sel ? "var(--gs-accent-wash)" : "transparent"
      }
    }, columns.map(c => /*#__PURE__*/React.createElement("td", {
      key: c.key,
      style: {
        textAlign: c.align || "left",
        padding: "0 14px",
        height: "var(--gs-row-h)",
        fontSize: "14px",
        color: "var(--gs-text-primary)",
        borderBottom: "1px solid var(--gs-line-row)",
        borderLeft: c.key === "linea" && sel ? "2px solid var(--gs-accent-base)" : "2px solid transparent",
        whiteSpace: "nowrap"
      }
    }, c.render ? c.render(row[c.key], row) : row[c.key])));
  })))));
}
function DetailPanel({
  trip,
  onPublish,
  autoPublish,
  setAutoPublish
}) {
  if (!trip) {
    return /*#__PURE__*/React.createElement(Card, {
      padding: "24px",
      style: {
        height: "100%"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--gs-text-muted)",
        fontSize: "14px"
      }
    }, "Selecciona un viaje para ver el detalle y resolver conflictos."));
  }
  const conflict = trip.estado.tone !== "ok";
  return /*#__PURE__*/React.createElement(Card, {
    padding: "0",
    style: {
      height: "100%",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 20px",
      borderBottom: "1px solid var(--gs-line-row)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement(LineBadge, null, trip.linea), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-text-primary)",
      fontWeight: 700,
      fontSize: "16px"
    }
  }, "Viaje ", trip.salida)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "6px",
      color: "var(--gs-text-muted)",
      fontSize: "13px"
    }
  }, "Portal Norte \u2192 Centro \xB7 sentido norte")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 20px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Row, {
    label: "Salida",
    value: trip.salida,
    icon: "clock"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "Llegada",
    value: trip.llegada,
    icon: "clock"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "Veh\xEDculo",
    value: trip.vehiculo,
    icon: "bus"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "Conductor",
    value: trip.conductor === "—" ? "Sin asignar" : trip.conductor,
    icon: "route",
    danger: trip.conductor === "—"
  }), conflict && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "12px",
      padding: "14px 16px",
      borderRadius: "var(--gs-radius-sm)",
      background: trip.estado.tone === "error" ? "rgba(239,68,68,0.10)" : "rgba(245,158,11,0.10)",
      border: `1px solid ${trip.estado.tone === "error" ? "rgba(239,68,68,0.4)" : "rgba(245,158,11,0.4)"}`
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 18,
    color: trip.estado.tone === "error" ? "var(--gs-status-error)" : "var(--gs-status-warn)",
    style: {
      flex: "none",
      marginTop: "1px"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-text-primary)",
      fontWeight: 700,
      fontSize: "14px"
    }
  }, trip.estado.label), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "13px",
      marginTop: "3px",
      lineHeight: 1.4
    }
  }, trip.estado.tone === "error" ? "Este viaje no tiene conductor asignado en la franja seleccionada." : "El vehículo se solapa con el viaje de las 06:00. Ajusta el intervalo o reasigna.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 20px",
      borderTop: "1px solid var(--gs-line-row)",
      display: "flex",
      flexDirection: "column",
      gap: "14px"
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      color: "var(--gs-text-muted)",
      fontSize: "13px"
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: autoPublish,
    onChange: setAutoPublish
  }), " Publicar autom\xE1ticamente al resolver"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    style: {
      flex: 1
    }
  }, "Descartar"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    style: {
      flex: 1
    },
    onClick: onPublish
  }, "Publicar"))));
}
function Row({
  label,
  value,
  icon,
  danger
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      color: "var(--gs-text-muted)",
      fontSize: "13px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16
  }), " ", label), /*#__PURE__*/React.createElement("span", {
    style: {
      color: danger ? "var(--gs-status-error)" : "var(--gs-text-primary)",
      fontSize: "14px",
      fontWeight: 700
    }
  }, value));
}
function MapView() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 300px",
      gap: "16px",
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "0",
    style: {
      position: "relative",
      overflow: "hidden",
      minHeight: "460px",
      background: "#070920"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "var(--gs-bg-gradient)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%,-50%) scale(1.6)"
    }
  }, /*#__PURE__*/React.createElement(NetworkMap, {
    opacity: 0.9
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "20px",
      top: "18px",
      color: "var(--gs-text-primary)",
      fontWeight: 700,
      fontSize: "16px"
    }
  }, "Red Transmilenio \xB7 tiempo real"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "20px",
      bottom: "18px",
      display: "flex",
      gap: "16px"
    }
  }, /*#__PURE__*/React.createElement(Legend, {
    color: "#6DFFE7",
    label: "Terminal"
  }), /*#__PURE__*/React.createElement(Legend, {
    color: "#29CBB5",
    label: "Troncal"
  }), /*#__PURE__*/React.createElement(Legend, {
    color: "#0C102C",
    label: "Intercambio",
    ring: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "12px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "2px"
    }
  }, "L\xEDneas activas"), LINES.map(l => /*#__PURE__*/React.createElement(Card, {
    key: l.code,
    interactive: true,
    padding: "14px 16px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(LineBadge, {
    color: l.color
  }, l.code), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "13px"
    }
  }, l.vehiculos, " veh.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "8px",
      color: "var(--gs-text-primary)",
      fontSize: "14px"
    }
  }, l.name)))));
}
function Legend({
  color,
  label,
  ring
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "var(--gs-text-muted)",
      fontSize: "12px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "10px",
      height: "10px",
      borderRadius: "999px",
      background: color,
      border: ring ? "2px solid #29CBB5" : "none"
    }
  }), label);
}
function EmptyView({
  label
}) {
  return /*#__PURE__*/React.createElement(Card, {
    padding: "48px",
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "420px",
      gap: "12px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "dashboard",
    size: 28,
    color: "var(--gs-text-muted)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "15px"
    }
  }, label, " \u2014 vista de muestra"));
}
function Toast({
  show,
  message
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      bottom: "24px",
      left: "50%",
      transform: `translateX(-50%) translateY(${show ? "0" : "20px"})`,
      opacity: show ? 1 : 0,
      transition: "opacity 200ms ease, transform 200ms ease",
      pointerEvents: "none",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 18px",
      borderRadius: "var(--gs-radius-sm)",
      background: "var(--gs-bg-card)",
      border: "1px solid var(--gs-accent-base)",
      boxShadow: "var(--gs-shadow-pop)",
      color: "var(--gs-text-primary)",
      fontSize: "14px",
      fontFamily: "var(--gs-font)",
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    color: "var(--gs-accent-bright)"
  }), " ", message);
}
function GBApp({
  logoSrc = "../../assets/goalbus-white.png"
}) {
  const [active, setActive] = React.useState("programacion");
  const [selectedId, setSelectedId] = React.useState(3);
  const [autoPublish, setAutoPublish] = React.useState(true);
  const [toast, setToast] = React.useState(false);
  const trip = TRIPS.find(t => t.id === selectedId);
  const publish = () => {
    setToast(true);
    window.clearTimeout(window.__gbToast);
    window.__gbToast = window.setTimeout(() => setToast(false), 2400);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "var(--gs-bg-app)",
      fontFamily: "var(--gs-font)"
    }
  }, /*#__PURE__*/React.createElement(Navbar, {
    logoSrc: logoSrc,
    tenant: "Transmilenio S.A."
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "var(--gs-text-muted)",
      fontSize: "13px",
      marginRight: "4px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 16
  })), /*#__PURE__*/React.createElement(Badge, {
    tone: "ok",
    dot: false
  }, "3 cambios"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost"
  }, "Descartar"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary",
    onClick: publish
  }, "Publicar programaci\xF3n")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(Sidebar, {
    active: active,
    onNav: setActive
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      padding: "26px 28px",
      overflowY: "auto",
      minWidth: 0
    }
  }, active === "programacion" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHead, {
    title: "Programaci\xF3n \xB7 L\xEDnea 4",
    sub: "Portal Norte \u2192 Centro \xB7 d\xEDa h\xE1bil \xB7 franja 06:00 \u2013 09:00"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 15
  }), " Nuevo viaje")), /*#__PURE__*/React.createElement(FilterBar, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 340px",
      gap: "16px",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement(ScheduleView, {
    selectedId: selectedId,
    onSelect: setSelectedId
  }), /*#__PURE__*/React.createElement(DetailPanel, {
    trip: trip,
    onPublish: publish,
    autoPublish: autoPublish,
    setAutoPublish: setAutoPublish
  }))), active === "mapa" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHead, {
    title: "Mapa de red",
    sub: "Estado de la red en tiempo real \xB7 84 veh\xEDculos en servicio"
  }), /*#__PURE__*/React.createElement(MapView, null)), active !== "programacion" && active !== "mapa" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHead, {
    title: NAV.find(n => n.id === active).label,
    sub: "M\xF3dulo goalbus"
  }), /*#__PURE__*/React.createElement(EmptyView, {
    label: NAV.find(n => n.id === active).label
  })))), /*#__PURE__*/React.createElement(Toast, {
    show: toast,
    message: "Programaci\xF3n publicada \xB7 L\xEDnea 4"
  }));
}
window.GBApp = GBApp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goalbus-app/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goalbus-app/icons.jsx
try { (() => {
/* goalbus UI kit — icon set.
 * NOTE: goalsystems brand does not define an icon system. These are Lucide icon paths
 * (24×24, 2px stroke, round caps) — a flagged substitution. Swap for the brand set when available. */

const PATHS = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  settings: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  bus: '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>'
};
function Icon({
  name,
  size = 18,
  color = "currentColor",
  strokeWidth = 2,
  style
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style,
    dangerouslySetInnerHTML: {
      __html: PATHS[name] || ""
    }
  });
}
window.GBIcon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goalbus-app/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/site.jsx
try { (() => {
/* goalsystems marketing site — homepage recreation. Built from Design.md brand spec.
 * Composes DS primitives. Exposes window.GBSite. */

const MDS = window.GoalsystemsDesignSystem_5f544d;
const {
  Button,
  Eyebrow,
  Badge,
  Card,
  NetworkMap,
  LineBadge,
  StatusDot
} = MDS;
const MIcon = window.GBIcon;
function SiteNav({
  logoSrc
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 20,
      height: "72px",
      padding: "0 48px",
      display: "flex",
      alignItems: "center",
      gap: "40px",
      background: "rgba(0,0,27,0.72)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--gs-line-nav)",
      fontFamily: "var(--gs-font)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "goalsystems",
    style: {
      height: "26px"
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "28px",
      marginLeft: "8px"
    }
  }, ["Plataforma", "Soluciones", "Casos", "Compañía"].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "14px",
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "14px"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--gs-text-primary)",
      fontSize: "14px",
      textDecoration: "none"
    }
  }, "Iniciar sesi\xF3n"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary"
  }, "Solicitar demo")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      overflow: "hidden",
      padding: "100px 48px 88px",
      backgroundColor: "#00001B",
      backgroundImage: "var(--gs-bg-gradient)"
    }
  }, /*#__PURE__*/React.createElement(NetworkMap, {
    style: {
      position: "absolute",
      top: -50,
      right: -40
    },
    width: 620,
    height: 500
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 1,
      maxWidth: "820px"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Tecnolog\xEDa para transporte masivo"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "16px 0 0",
      fontSize: "76px",
      lineHeight: 1.04,
      fontWeight: 700,
      letterSpacing: "-3px",
      color: "var(--gs-text-primary)"
    }
  }, "Planificamos, programamos y operamos el transporte p\xFAblico de principio a fin", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "24px 0 0",
      maxWidth: "620px",
      fontSize: "22px",
      lineHeight: 1.4,
      fontWeight: 400,
      color: "var(--gs-text-muted)"
    }
  }, "goalbus es la plataforma de goalsystems para dise\xF1ar redes, construir horarios y supervisar la operaci\xF3n en tiempo real \u2014 con la m\xE1s alta tecnolog\xEDa para la eficiencia econ\xF3mica y operativa."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "14px",
      marginTop: "32px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg"
  }, "Ver la demo en vivo"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "lg"
  }, "Conocer la plataforma"))));
}
function StatBand() {
  const stats = [{
    v: "120+",
    l: "ciudades operadas"
  }, {
    v: "38.000",
    l: "vehículos programados"
  }, {
    v: "1,4 M",
    l: "viajes diarios"
  }, {
    v: "99,9 %",
    l: "disponibilidad de servicio"
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "0 48px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "0",
      borderTop: "1px solid var(--gs-line-soft)",
      borderBottom: "1px solid var(--gs-line-soft)"
    }
  }, stats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: "36px 28px",
      borderLeft: i ? "1px solid var(--gs-line-vert)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "44px",
      fontWeight: 700,
      letterSpacing: "-2px",
      color: "var(--gs-text-primary)"
    }
  }, s.v), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "8px",
      fontSize: "14px",
      color: "var(--gs-text-muted)"
    }
  }, s.l)))));
}
function Capabilities() {
  const caps = [{
    icon: "route",
    t: "Planificación",
    d: "Diseña la red, las líneas y los recorridos con datos de demanda reales. Optimiza cobertura y costo."
  }, {
    icon: "calendar",
    t: "Programación",
    d: "Construye horarios y turnos. Detecta solapes de vehículo y conductor antes de publicar."
  }, {
    icon: "bus",
    t: "Operación",
    d: "Supervisa la flota en tiempo real, gestiona incidencias y mantén el servicio dentro de rango."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "88px 48px"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Una sola plataforma"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "14px 0 0",
      fontSize: "48px",
      fontWeight: 700,
      letterSpacing: "-2px",
      color: "var(--gs-text-primary)",
      maxWidth: "640px",
      lineHeight: 1.08
    }
  }, "Del plano de red a la operaci\xF3n diaria", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, ".")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
      marginTop: "48px"
    }
  }, caps.map(c => /*#__PURE__*/React.createElement(Card, {
    key: c.t,
    padding: "28px",
    interactive: true
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: "44px",
      height: "44px",
      borderRadius: "var(--gs-radius-sm)",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--gs-accent-wash)",
      border: "1px solid var(--gs-accent-base)"
    }
  }, /*#__PURE__*/React.createElement(MIcon, {
    name: c.icon,
    size: 22,
    color: "var(--gs-accent-bright)"
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "20px 0 0",
      fontSize: "24px",
      fontWeight: 700,
      letterSpacing: "-0.5px",
      color: "var(--gs-text-primary)"
    }
  }, c.t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      fontSize: "16px",
      lineHeight: 1.5,
      color: "var(--gs-text-muted)"
    }
  }, c.d)))));
}
function ProductPreview() {
  const rows = [{
    l: "L4_R1",
    s: "06:00",
    st: {
      tone: "ok",
      label: "Publicado"
    }
  }, {
    l: "L4_R1",
    s: "06:14",
    st: {
      tone: "warn",
      label: "Solape"
    }
  }, {
    l: "L7_R3",
    s: "06:18",
    st: {
      tone: "ok",
      label: "Publicado"
    }
  }, {
    l: "L2_R5",
    s: "06:25",
    st: {
      tone: "error",
      label: "Sin conductor"
    }
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "0 48px 88px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: "10px",
      overflow: "hidden",
      border: "1px solid var(--gs-line-card)",
      background: "#070920",
      boxShadow: "var(--gs-shadow-screenshot)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "44px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "0 18px",
      background: "var(--gs-bg-card)",
      borderBottom: "1px solid var(--gs-line-nav)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: "6px"
    }
  }, ["#EF4444", "#F59E0B", "#29CBB5"].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      width: "11px",
      height: "11px",
      borderRadius: "999px",
      background: c,
      opacity: 0.7
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "8px",
      color: "var(--gs-text-muted)",
      fontSize: "13px"
    }
  }, "goalbus \xB7 Programaci\xF3n \xB7 L\xEDnea 4"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "ok",
    dot: false
  }, "en vivo"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.3fr 1fr",
      gap: "0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "24px"
    }
  }, rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "12px 4px",
      borderBottom: i < rows.length - 1 ? "1px solid var(--gs-line-row)" : "none"
    }
  }, /*#__PURE__*/React.createElement(LineBadge, null, r.l), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-text-primary)",
      fontSize: "15px",
      fontVariantNumeric: "tabular-nums"
    }
  }, r.s), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(StatusDot, {
    tone: r.st.tone,
    label: r.st.label
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderLeft: "1px solid var(--gs-line-row)",
      minHeight: "260px",
      overflow: "hidden",
      backgroundImage: "var(--gs-bg-gradient)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%,-50%)"
    }
  }, /*#__PURE__*/React.createElement(NetworkMap, {
    opacity: 0.85,
    width: 360,
    height: 300
  }))))));
}
function DemoBand() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "0 48px 88px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "10px",
      padding: "56px 48px",
      backgroundColor: "#00001B",
      backgroundImage: "var(--gs-bg-gradient)",
      border: "1px solid var(--gs-line-card)"
    }
  }, /*#__PURE__*/React.createElement(NetworkMap, {
    style: {
      position: "absolute",
      top: -60,
      right: -30
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 1,
      maxWidth: "560px"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/demoday-anthracite.svg",
    alt: "Demo Day",
    style: {
      height: "40px",
      width: "auto",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "18px 0 0",
      fontSize: "44px",
      fontWeight: 700,
      letterSpacing: "-2px",
      color: "var(--gs-text-primary)",
      lineHeight: 1.08
    }
  }, "Te invitamos a ver goalbus en vivo", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gs-accent-bright)"
    }
  }, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "16px 0 28px",
      fontSize: "18px",
      color: "var(--gs-text-muted)",
      lineHeight: 1.5
    }
  }, "Mi\xE9rcoles 22 de julio \xB7 9:00 a.m. \xB7 Bogot\xE1 \xB7 Colombia"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg"
  }, "Reservar lugar"))));
}
function SiteFooter({
  logoSrc
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: "48px",
      borderTop: "1px solid var(--gs-line-soft)",
      fontFamily: "var(--gs-font)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      flexWrap: "wrap",
      gap: "32px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "320px"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "goalsystems",
    style: {
      height: "24px"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "16px",
      color: "var(--gs-text-muted)",
      fontSize: "14px",
      lineHeight: 1.5
    }
  }, "Planificaci\xF3n, control y operaci\xF3n de sistemas de transporte p\xFAblico a nivel global.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "48px"
    }
  }, /*#__PURE__*/React.createElement(FootCol, {
    title: "Contacto",
    items: ["Ander Telleria", "Managing Director", "rgomez@goalsystems.com"]
  }), /*#__PURE__*/React.createElement(FootCol, {
    title: "Plataforma",
    items: ["Planificación", "Programación", "Operación", "Mapa de red"]
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "40px",
      paddingTop: "24px",
      borderTop: "1px solid var(--gs-line-soft)",
      color: "var(--gs-text-muted)",
      fontSize: "13px"
    }
  }, "\xA9 2026 goalsystems \xB7 goalsystems.com"));
}
function FootCol({
  title,
  items
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "12px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "2px",
      color: "var(--gs-accent-bright)"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "14px",
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }
  }, items.map(it => /*#__PURE__*/React.createElement("span", {
    key: it,
    style: {
      color: "var(--gs-text-muted)",
      fontSize: "14px"
    }
  }, it))));
}
function GBSite({
  logoSrc = "../../assets/goal-logo-white.png"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--gs-bg-deep)",
      fontFamily: "var(--gs-font)",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement(SiteNav, {
    logoSrc: logoSrc
  }), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(StatBand, null), /*#__PURE__*/React.createElement(Capabilities, null), /*#__PURE__*/React.createElement(ProductPreview, null), /*#__PURE__*/React.createElement(DemoBand, null), /*#__PURE__*/React.createElement(SiteFooter, {
    logoSrc: logoSrc
  }));
}
window.GBSite = GBSite;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/site.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.NetworkMap = __ds_scope.NetworkMap;

__ds_ns.RouteBullet = __ds_scope.RouteBullet;

__ds_ns.BarChart = __ds_scope.BarChart;

__ds_ns.DonutChart = __ds_scope.DonutChart;

__ds_ns.GanttChart = __ds_scope.GanttChart;

__ds_ns.Heatmap = __ds_scope.Heatmap;

__ds_ns.HierarchyTree = __ds_scope.HierarchyTree;

__ds_ns.KPIStat = __ds_scope.KPIStat;

__ds_ns.LineChart = __ds_scope.LineChart;

__ds_ns.ProcessFlow = __ds_scope.ProcessFlow;

__ds_ns.Sparkline = __ds_scope.Sparkline;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.LineBadge = __ds_scope.LineBadge;

__ds_ns.StatusDot = __ds_scope.StatusDot;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Navbar = __ds_scope.Navbar;

})();
