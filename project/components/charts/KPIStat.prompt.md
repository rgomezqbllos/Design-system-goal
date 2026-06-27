Horizontal KPI metric strip as seen in the goalbus Solution view. Icon + large number + unit + label, hairline-separated.

```jsx
<KPIStat stats={[
  { icon: <BusIcon />, value: 43, label: "Vehicles", clickable: true },
  { value: 2030, unit: "KM", label: "Empty KM" },
  { value: "79%", label: "Commercial %" },
  { value: 527, unit: "h", label: "Operating Time" },
]} />
```

- `icon` accepts any ReactNode — use `GBIcon` from the goalbus UI kit or any inline SVG.
- `clickable={true}` or `onClick` adds hover highlight and a › arrow.
- `unit` renders smaller next to the value (e.g. "h", "KM", "%").
