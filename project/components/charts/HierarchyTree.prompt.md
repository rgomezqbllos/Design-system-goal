Top-down hierarchy tree — org charts, system taxonomies, module breakdowns.

```jsx
<HierarchyTree root={{
  id: "root", label: "goalbus",
  children: [
    { id: "plan", label: "Planificación", children: [
      { id: "net", label: "Red" },
      { id: "demand", label: "Demanda" },
    ]},
    { id: "sched", label: "Programación" },
    { id: "ops", label: "Operación" },
  ],
}} />
```

- Root node renders with teal border + accent text; children use muted card style.
- Width auto-scales to leaf count × (nodeW + hGap). Wrap in `overflow-x: auto` for deep trees.
