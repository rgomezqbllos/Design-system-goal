# Marketing Site — UI kit

goalsystems marketing homepage recreation, built from the `Design.md` brand spec (no production codebase provided).

## Files
- `index.html` — mount point; loads the DS bundle, shared `icons.jsx` (from `goalbus-app/`), and `site.jsx`.
- `site.jsx` — `window.GBSite`: sticky nav, hero (with `NetworkMap`), stat band, capabilities cards, product preview, Demo Day band, footer.

## Sections
1. **Nav** — logo, links, "Solicitar demo" CTA.
2. **Hero** — eyebrow + 76px title with teal period + description + dual CTA, network map top-right over the canonical gradient.
3. **Stat band** — operational metrics with vertical separators.
4. **Capabilities** — Planificación / Programación / Operación cards.
5. **Product preview** — framed faux goalbus panel (schedule + map) with screenshot shadow.
6. **Demo Day band** — event invitation block.
7. **Footer** — contacts + platform links.

Primitives: `Button`, `Eyebrow`, `Badge`, `Card`, `NetworkMap`, `LineBadge`, `StatusDot`. Copy in Spanish, dark-first, single teal accent.
