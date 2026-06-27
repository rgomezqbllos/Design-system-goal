Vertical or horizontal bar chart. Supports single and grouped series.

```jsx
// Single series
<BarChart data={[{ label: "L4", value: 24 }, { label: "L7", value: 18 }]} />

// Grouped series
<BarChart
  data={[{ label: "Lunes", values: [24, 18] }, { label: "Martes", values: [30, 22] }]}
  series={[{ label: "L4" }, { label: "L7" }]}
/>

// Horizontal
<BarChart orientation="horizontal" data={[{ label: "Hábil", value: 38000 }]} />
```

- `orientation="horizontal"` works well for ranked lists with long labels.
- Default fills use --gs-chart-* series tokens in order.
