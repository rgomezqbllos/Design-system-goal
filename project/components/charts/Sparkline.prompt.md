Minimal inline sparkline trend indicator — no axes, no labels. Embed in table cells, stat rows, or KPI cards.

```jsx
// Array of numbers
<Sparkline data={[12, 18, 14, 22, 19, 28]} width={80} height={28} />

// With area fill + custom color
<Sparkline data={[5, 8, 6, 12, 10]} area color="var(--gs-chart-2)" />
```

Pairs well with `KPIStat` — render a sparkline as part of the `icon` slot to show trend alongside the value.
