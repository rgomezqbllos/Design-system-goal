Horizontal linear flow diagram — numbered step boxes connected by dashed arrows.

```jsx
<ProcessFlow steps={[
  { id: 1, label: "Configuración", status: "ok" },
  { id: 2, label: "Cálculo", sublabel: "En proceso", status: "warn" },
  { id: 3, label: "Validación" },
  { id: 4, label: "Publicación" },
]} />
```

- `status` controls the box border and step-number circle color: ok=teal, warn=amber, error=red, muted=grey.
- Use for scheduling lifecycle, data pipeline stages, or onboarding steps.
