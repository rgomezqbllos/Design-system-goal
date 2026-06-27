Multi-series time/value line chart with optional area fill. Uses --gs-chart-* series tokens for colors.

```jsx
<LineChart
  area
  series={[
    { label: "Línea 4", data: [{ x: 6, y: 24 }, { x: 9, y: 38 }, { x: 12, y: 19 }] },
    { label: "Línea 7", data: [{ x: 6, y: 18 }, { x: 9, y: 29 }, { x: 12, y: 22 }] },
  ]}
/>
```

- `x` values are typically hours or dates (numbers). Use `xFormatter` to display labels.
- `area={true}` adds a translucent fill under each line — good for KPI trend views.
- Supply `color` per series to override the default --gs-chart-* palette.
