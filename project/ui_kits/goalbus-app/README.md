# goalbus App — UI kit

High-fidelity recreation of the **goalbus operations dashboard** ("Centro de control"), the product goalsystems uses to plan, schedule and operate public-transport networks.

> Built from the goalsystems `Design.md` brand spec (no production codebase was provided). Screens are cosmetic recreations, not production logic.

## Files
- `index.html` — interactive shell. Mount point; loads the DS bundle, `icons.jsx`, `app.jsx`.
- `app.jsx` — `window.GBApp`: Navbar + Sidebar + views (Programación, Mapa) + DetailPanel + Toast. Composes DS primitives.
- `icons.jsx` — `window.GBIcon`: small Lucide-path icon set (see Iconography note below).

## Views
- **Programación** — schedule table for a line/route with conflict states (solape de vehículo, sin conductor). Click a row to open the detail/conflict panel; resolve and **Publicar**.
- **Mapa de red** — the `NetworkMap` identity graphic used as a live network view, with an active-lines list.
- Dashboard / Operación / Reportes / Ajustes are sample empty states.

## Primitives used
`Navbar`, `Button`, `Badge`, `DataTable`, `LineBadge`, `StatusDot`, `Switch`, `NetworkMap`, `Card` — all from `window.GoalsystemsDesignSystem_5f544d`.

## Iconography
goalsystems' brand does not define an icon system. `icons.jsx` uses **Lucide** icon paths (24×24, 2px stroke, round caps) as a flagged substitution. Replace with the official set if one exists.
