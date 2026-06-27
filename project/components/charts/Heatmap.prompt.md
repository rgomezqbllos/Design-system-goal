2D heatmap — value-encoded color grid from near-empty (dark) to full teal. Use for occupancy, density, and conflict matrices.

```jsx
<Heatmap
  xLabels={["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"]}
  yLabels={["06:00","09:00","12:00","15:00","18:00","21:00"]}
  data={[
    [12, 28, 22, 18, 30, 8, 5],
    [38, 42, 35, 40, 44, 12, 6],
    // ...
  ]}
/>
```

- `colorFrom` / `colorTo` override the interpolation range — default dark card → teal bright.
- `showValues={true}` renders the numeric value inside each cell when cells are large enough.
