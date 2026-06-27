Segmented donut chart with center label, hover highlight, and legend. Set innerRadius=0 for a full pie.

```jsx
<DonutChart
  centerLabel="84%"
  centerSub="Cumplimiento"
  data={[
    { label: "Publicado", value: 84 },
    { label: "Conflicto", value: 11 },
    { label: "Pendiente", value: 5 },
  ]}
/>
```

- Colors auto-assigned from --gs-chart-* palette; override with `color` per slice.
- `centerLabel` + `centerSub` show inside the hole — ideal for a single KPI percentage.
- `size` controls diameter (default 220px).
