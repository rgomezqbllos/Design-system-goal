Vehicle/driver scheduling Gantt chart — fixed label panel + scrollable time grid. Teal service blocks match the goalbus scheduling view.

```jsx
<GanttChart
  timeStart={5} timeEnd={22}
  rows={[{ id: "v1", label: "Veh_1", sublabel: "Emasivo · CH131" }]}
  blocks={[{ rowId: "v1", start: 5.75, end: 8.5, lineCode: "CH131 B50" }]}
/>
```

- `start`/`end` are decimal hours (e.g. `6.5` = 06:30).
- `color` overrides the block fill — default `--gs-gantt-block` (bright teal).
- Wrap in an `overflow-x: auto` container for many hours.
- Combine with `LineBadge` for the lineCode label.
