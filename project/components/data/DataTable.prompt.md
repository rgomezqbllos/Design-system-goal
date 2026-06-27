goalbus data grid — transparent rows over the dark canvas, hairline dividers, uppercase muted column headers, 40px row height.

```jsx
<DataTable
  selectedColumn="salida"
  columns={[
    { key: "linea", label: "Línea", render: (v) => <LineBadge>{v}</LineBadge> },
    { key: "salida", label: "Salida", align: "right" },
    { key: "estado", label: "Estado", render: (v) => <StatusDot tone={v} label={v} /> },
  ]}
  rows={[{ id: 1, linea: "L4_R1", salida: "06:12", estado: "ok" }]}
/>
```

Use per-column `render` to drop in `LineBadge`, `StatusDot`, or amber/red conflict text. Highlight the active column with `selectedColumn`. Cell text is 14px/400 `#f3f7f8`.
