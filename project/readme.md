# goalsystems Design System

Brand and product design system for **goalsystems** — a technology company that provides tools to **plan, control and operate public-transport systems worldwide**, with high-end technology for operational and economic efficiency. Its product is **goalbus**, and **Demo Day** is the live-demo event sub-brand.

The single source of truth for the brand is [`Design.md`](./Design.md) (Spanish). This README is the engineering/usage guide and manifest. When the two ever disagree, `Design.md` wins.

---

> ### ⚠️ Sistema oficial — Uso obligatorio en toda documentación de goalsystems
>
> Este sistema de diseño es la **única fuente autorizada** de identidad visual y editorial para **cualquier pieza de comunicación que represente a goalsystems o su producto goalbus**, sin excepción de audiencia ni formato de entrega.
>
> Aplica obligatoriamente a:
> - **Clientes externos** — propuestas comerciales, presentaciones de venta, informes de proyecto, materiales de licitación, demos de producto, documentos de onboarding
> - **Partes interesadas** — socios estratégicos, inversores, reguladores, proveedores, organismos institucionales, medios
> - **Uso interno** — presentaciones de equipo, manuales operativos, reportes de gestión, documentos de proceso, materiales de formación
> - **Todos los formatos de salida** — web, slides (HTML/PPTX), PDF, Canva, Figma, Word, correo electrónico, impresión
>
> Todo el contenido de este sistema — colores, tipografía, logos, voz y tono, componentes y reglas de layout — **debe respetarse íntegramente**. Ninguna especificación puede modificarse, sustituirse o ignorarse sin aprobación explícita del equipo de diseño de goalsystems. Ante cualquier duda, `Design.md` es la fuente de verdad.

---

## Sources

- **Brand spec:** `Design.md` (provided by the goalsystems design team, v1.0 · June 2026).
- **Logo assets** (provided): goalsystems wordmark (`goal-logo-white.png`, `goal-logo-anthracite.png`, `goal-logo.svg`), goalbus product mark (`goalbus-white.png`, `goalbus-anthracite.png`), small "g" symbol (`goal-small-*.svg`, `goalbus-small-*.svg`), and Demo Day event mark (`demoday-anthracite.svg`, `demoday-white.svg`).
- **No production codebase or Figma** was provided. UI kits are faithful recreations of the surfaces described in `Design.md`, not imports of real product code.

## Brand at a glance

- **goal** wordmark, lowercase geometric sans; the **"o" is always the mint dot** (`#29CBB5`).
- **Dark-first.** Deep navy (`#00001B`) base; a single teal accent in two tones.
- **Network-map motif** — an abstract transit map is the identity graphic, always top-right at `opacity 0.5`.
- **Spanish-first**, direct and technical voice.

---

## Content fundamentals

How goalsystems writes (full detail in `Design.md` §7).

- **Language:** Spanish first (LatAm); English only for international product material. Product/module names in English inside Spanish copy are fine (e.g. *LongDistance*, *Map View*).
- **Voice:** direct and technical — it speaks to transit operators and directors, no fluff. Confident, not boastful: an expert showing, not a salesperson convincing.
- **Specific over generic:** "Planificamos, programamos y operamos el transporte de principio a fin" — never "soluciones integrales de movilidad".
- **Invitations** are warm but professional: "Te invitamos a la demo en vivo" — never "¡Únete a nosotros!".
- **Casing:** sentence case everywhere. UPPERCASE is reserved for eyebrows, labels, roles and CTA text (always with letter-spacing). Titles, body and data are never forced-caps.
- **The period is the accent.** Hero titles end in a teal period: `Demo Day` + `<span teal>.</span>`.
- **Conventions:** time `9:00 a.m.` / `5:00 p.m.` (with the dot, never "9h"); dates `Miércoles 22 de julio`; place `Bogotá · Colombia` (middle dot); product names exactly **goalbus** / **goalsystems** (never "Goal Bus", "Goalbus", "Goal Systems").
- **No emoji**, ever.

---

## Visual foundations

- **Color:** closed palette. Base `#00001B` / `#1C2341` / `#0C102C`; teal `#6DFFE7` (bright — labels, terminals, hero period) and `#29CBB5` (base — CTA, lines, logo dot); text `#f3f7f8` / `#9db2bc`; status amber `#F59E0B`, red `#EF4444`. One accent per piece, max two teal tones, accent ≤ 20% of the visual area. No new colors, no white backgrounds.
- **Background:** the canonical gradient (`--gs-bg-gradient`) — a teal halo top-right, depth bottom-left, a 150° navy base — is mandatory on dark/cover pieces. Content surfaces may use flat `#00001B`.
- **Typography:** **Montserrat only**, weights **400 and 700 only** (never 500/600/800). Big titles (≥56px) take negative tracking (−2 to −3px); eyebrows/labels take positive tracking (+2 to +4px) and uppercase. Body 22px/400, line-height 1.4, max-width ~680px.
- **Spacing & layout:** marketing pieces follow a fixed top-down stack (logo → eyebrow → hero → body → 60px spacer → details → footer). Slides: 80px min padding, one idea per slide, text ≥ 28px, ≤ 4 list items.
- **Imagery:** there is no photography or illustration — the only graphic is the abstract **network map** SVG (never a real Transmilenio map image). Backgrounds are gradients/flat navy, never images.
- **Corners:** restrained — 4px on rectangular UI, 8px max; pill (`999px`) for nodes, badges and toggles.
- **Cards:** `#0C102C` fill, 1px `rgba(157,178,188,0.12)` hairline border, 4px radius. No glow, no colored borders.
- **Shadows:** black/dark only — never colored. Screenshots use `0 30px 80px rgba(0,0,0,0.6)`.
- **Borders & separators:** hairlines in muted grey at low alpha (`0.08`–`0.20`). Vertical dividers between footer/stat items.
- **Transparency & blur:** used sparingly — sticky nav uses `backdrop-filter: blur(12px)` over `rgba(0,0,27,0.72)`; accent washes are `rgba(41,203,181,0.08–0.10)`.
- **Motion:** subtle and functional — 120–200ms ease transitions on hover/press/toggle; no bounces, no infinite decorative loops. Hover lifts a card border to teal; toggles slide their thumb.
- **Hover/press states:** hover = teal border or brighter text; primary CTA stays solid teal (it's the one filled accent); disabled drops to ~0.45 opacity.

---

## Iconography

goalsystems' brand spec does **not** define an icon system. The UI kits use **Lucide** icon paths (24×24 grid, 2px stroke, round caps) as a **flagged substitution**, wrapped in a small `Icon` component (`ui_kits/goalbus-app/icons.jsx`, `window.GBIcon`). They are tinted with `currentColor` so they inherit text/accent colors.

- **Why Lucide:** clean, single-weight stroke icons suit the technical, dark, geometric UI. Swap for the official set when one is provided.
- **Logos are assets, never redrawn.** Use the provided files via the `Logo` component; never recreate the "goal" wordmark with live text.
- **The network map** is brand identity, not an icon — use the `NetworkMap` component.
- **No emoji**, no unicode glyphs as icons.

> ⚠️ **Substitution to confirm:** icon set (Lucide) — please provide the official goalsystems icon set if one exists.

---

## Index / manifest

**Root**
- `Design.md` — brand source of truth (Spanish).
- `README.md` — this guide.
- `SKILL.md` — Agent-Skills-compatible entry point.
- `styles.css` — single CSS entry (only `@import`s). Consumers link this.

**Tokens** (`tokens/`) — `fonts.css` (Montserrat), `colors.css`, `typography.css`, `spacing.css`. All reachable from `styles.css`.

**Assets** (`assets/`) — inventario completo de marca; cada asset existe en SVG (infinitamente escalable) y PNG (raster de alta resolución para herramientas sin soporte SVG):

| Asset | SVG | PNG | Uso |
|---|---|---|---|
| goalsystems wordmark blanco | `goal-logo-white.svg` | `goal-logo-white.png` (1868×1031) | Fondos oscuros |
| goalsystems wordmark antracita | `goal-logo-anthracite.svg` | `goal-logo-anthracite.png` (1868×1031) | Fondos claros |
| goalbus wordmark blanco | `goalbus-white.svg` | `goalbus-white.png` (1906×528) | Fondos oscuros |
| goalbus wordmark antracita | `goalbus-anthracite.svg` | `goalbus-anthracite.png` (1906×528) | Fondos claros |
| Símbolo "g" blanco | `goal-small-white.svg` | `goal-small-white.png` (512×512) | Favicon, footer, firma — fondos oscuros |
| Símbolo "g" antracita | `goal-small-anthracite.svg` | `goal-small-anthracite.png` (512×512) | Favicon, footer, firma — fondos claros |
| Símbolo goalbus blanco | `goalbus-small-white.svg` | `goalbus-small-white.png` (512×512) | Firma goalbus — fondos oscuros |
| Símbolo goalbus antracita | `goalbus-small-anthracite.svg` | `goalbus-small-anthracite.png` (512×512) | Firma goalbus — fondos claros |
| Nodo decorativo blanco | `node-white.svg` | `node-white.png` (512×512) | Elemento gráfico — fondos oscuros |
| Nodo decorativo antracita | `node-anthracite.svg` | `node-anthracite.png` (512×512) | Elemento gráfico — fondos claros |
| Demo Day (claro / fondo oscuro) | `demoday-anthracite.svg` | `demoday-anthracite.png` (2000×507) | Marca evento — sobre fondo oscuro |
| Demo Day (oscuro / fondo claro) | `demoday-white.svg` | `demoday-white.png` (2000×507) | Marca evento — sobre fondo claro |

> ⚠️ **Nota sobre `goal-logo.svg`:** este archivo preexistente contiene los paths del wordmark completo de **goalbus** (7 letras: g·o·a·l·b·u·s). Los nuevos `goal-logo-white.svg` / `goal-logo-anthracite.svg` contienen el wordmark **goalsystems** (4 letras: g·o·a·l), fiel a los PNG de referencia provistos. Se recomienda confirmar el uso previsto de `goal-logo.svg` con el equipo de diseño — podría renombrarse a `goalbus-original.svg` para evitar confusión.

**Components** (`components/`) — bundled to `window.GoalsystemsDesignSystem_5f544d`:
- core: `Button`, `Eyebrow`, `Badge`, `Card`
- brand: `Logo`, `NetworkMap`, `RouteBullet`
- data: `DataTable`, `LineBadge`, `StatusDot`
- forms: `Switch`
- navigation: `Navbar`
- charts: `GanttChart`, `LineChart`, `BarChart`, `DonutChart`, `Sparkline`, `KPIStat`, `ProcessFlow`, `HierarchyTree`, `Heatmap`

---

## Data Visualizations

goalsystems uses a coordinated chart design language for KPIs, scheduling, and operational data. All chart components are SVG- or div-based, require no external libraries, and consume design tokens from `tokens/charts.css`.

### Series color palette

Multi-series charts use a 5-tone palette extending the brand teal, all optimized for dark backgrounds. The Gantt chart stays mono-teal per the "one accent per piece" rule.

| Token | Value | Use |
|---|---|---|
| `--gs-chart-1` | `#6DFFE7` | 1st series — primary (brand teal bright) |
| `--gs-chart-2` | `#60C6FF` | 2nd series — sky blue |
| `--gs-chart-3` | `#A78BFA` | 3rd series — soft violet |
| `--gs-chart-4` | `#34D399` | 4th series — mint green |
| `--gs-chart-5` | `#FB7185` | 5th series — rose |

### Chart types

- **GanttChart** — vehicle/driver scheduling (fixed label panel + scrollable teal blocks). Matches the goalbus "Solution" view. Blocks use `--gs-gantt-block` (#6DFFE7) and `--gs-gantt-block-alt` (#29CBB5) for two route variants.
- **LineChart** — multi-series time/value line with optional area fill. Hover dots show tooltip.
- **BarChart** — vertical or horizontal bars, single or grouped series.
- **DonutChart** — segmented donut with center label, hover highlight, legend.
- **Sparkline** — minimal inline trend indicator, no axes. Embeds in table cells or stat rows.
- **KPIStat** — horizontal strip of KPI metrics (icon + large value + unit + label) as seen in the goalbus Solution header.
- **ProcessFlow** — horizontal linear flow: numbered step boxes + dashed arrows. For scheduling lifecycle and data pipelines.
- **HierarchyTree** — top-down org/module tree. Auto-calculates layout from recursive root node.
- **Heatmap** — 2D value-encoded grid (dark → teal). For occupancy by hour/day, conflict matrices.

**Foundation cards** (`guidelines/`) — Colors, Type, Spacing and Brand specimen cards for the Design System tab.

**UI kits** (`ui_kits/`)
- `goalbus-app/` — goalbus operations dashboard (scheduling, conflicts, network map).
- `marketing-site/` — goalsystems marketing homepage.
- `driver-app/` — goalbus Driver App — conductor companion. Dashboard, Calendario, Solicitudes, Mensajes.

**Slides** (`slides/`) — Demo Day templates: title, content, metrics, demo, closing.

---

## Multi-platform usage

This design system is **platform-agnostic**. The same tokens, assets and rules apply across web, slides, documents, Figma, Canva and Adobe tools.

| Artifact | Location | Format |
|---|---|---|
| Design tokens (universal) | `tokens/tokens.json` | W3C DTCG — import via Tokens Studio (Figma), Style Dictionary (code), or any DTCG-compatible tool |
| CSS custom properties | `styles.css` + `tokens/` | Web, HTML prototypes, React components |
| Brand book (printable) | `guidelines/brand-book.html` | Open in browser → Cmd/Ctrl+P → Save as PDF |
| Platform setup guides | `guidelines/platform-setup.md` | Step-by-step for Figma, PowerPoint, Canva, Illustrator, Word |
| Logo assets | `assets/` | PNG (web/PPT/Canva) + SVG (Figma/Illustrator) |

### Token flow

```
tokens/tokens.json  (single source of truth)
    ├── Figma        ← Tokens Studio plugin imports tokens.json
    ├── CSS/SCSS     ← tokens/*.css (already generated)
    ├── PowerPoint   ← manual setup per platform-setup.md
    ├── Canva        ← Brand Kit manual setup
    └── Illustrator  ← Color swatches + paragraph styles
```

### Key values for non-web tools

| Name | Hex | RGB |
|---|---|---|
| bg-deep | `#00001B` | 0, 0, 27 |
| bg-card | `#0C102C` | 12, 16, 44 |
| accent-bright | `#6DFFE7` | 109, 255, 231 |
| accent-base | `#29CBB5` | 41, 203, 181 |
| text-primary | `#F3F7F8` | 243, 247, 248 |
| text-muted | `#9DB2BC` | 157, 178, 188 |
| status-warn | `#F59E0B` | 245, 158, 11 |
| status-error | `#EF4444` | 239, 68, 68 |

**Font:** Montserrat — weights 400 and 700 only. Available on [Google Fonts](https://fonts.google.com/specimen/Montserrat), Adobe Fonts, and natively in Canva and Figma.

---

### Web vs. plataformas offline — Qué parte del sistema aplica a cada formato

Esta tabla aclara explícitamente qué componentes son específicos del entorno **web/HTML** y cuáles son **universales** y aplican a cualquier herramienta o formato de salida.

#### ✅ Universal — aplica a TODO formato y audiencia

| Elemento | Dónde encontrarlo | Formatos de salida |
|---|---|---|
| Paleta de colores (hex + RGB) | `Design.md §2`, `tokens/tokens.json` | Web · Slides · PDF · Canva · Figma · Word · Illustrator · Impresión |
| Tipografía Montserrat 400 / 700 | `Design.md §3`, `tokens/typography.css` | Web · Slides · Canva · Figma · Word · Illustrator |
| Reglas de layout y espaciado | `Design.md §4` | Web · Slides · Canva · Figma · Illustrator |
| Voz, tono y copywriting | `Design.md §7`, sección *Content fundamentals* | Toda pieza escrita |
| Logos en SVG | `assets/*.svg` | Web · Figma · Illustrator · Canva · Slides · Impresión |
| Logos en PNG | `assets/*.png` | Web · PowerPoint · Word · Canva · Slides |
| Gradiente canónico de fondo | `Design.md §2.3` | Web · Slides · Canva · Figma · Illustrator |
| Elemento gráfico NetworkMap | `Design.md §6`, componente `NetworkMap` | Web · Slides · Canva · Figma |
| `tokens/tokens.json` (W3C DTCG) | `tokens/tokens.json` | Figma (Tokens Studio) · Style Dictionary · iOS · Android |
| Guía por plataforma | `guidelines/platform-setup.md` | PowerPoint · Canva · Illustrator · Figma · Word |
| Brand book (PDF imprimible) | `guidelines/brand-book.html` → Cmd/Ctrl+P | Referencia universal para cualquier equipo |

#### 🌐 Exclusivo web / HTML — no trasladable directamente a otras herramientas

| Elemento | Descripción | Equivalente en plataformas offline |
|---|---|---|
| `styles.css` + `tokens/*.css` | CSS custom properties para navegador | Usar `tokens/tokens.json` con Style Dictionary o setup manual |
| `_ds_bundle.js` (React) | Componentes React compilados | Referirse a las cards del Design System como spec visual |
| `backdrop-filter: blur()` | Efecto de vidrio del navbar | Simular con opacidad sólida en PPT / Canva |
| Carga de fuente por CDN (`<link>`) | Montserrat vía Google Fonts CDN | Instalar Montserrat localmente (ver `guidelines/platform-setup.md`) |
| CSS transitions / animaciones | Hover, toggle, slide entrance | Animaciones nativas de PPT; sin equivalente en PDF / Word |
| `slides/` — slides HTML | Presentaciones en navegador | Exportar a PPTX via skill *Export as PPTX* |
| Gráficas React (`charts/`) | Charts interactivas SVG/div | Recrear con gráficas nativas de PPT/Excel usando los tokens de color |
| `ui_kits/` — prototipos HTML | Apps interactivas goalbus | Usar capturas de pantalla para insertar en PPT / Word / PDF |

> **Regla práctica:** Si trabajas fuera de web, usa `tokens/tokens.json` y `guidelines/platform-setup.md` como punto de entrada. Los valores de color, tipografía y espaciado son exactamente los mismos — solo cambia la herramienta que los consume.

---

### 📐 Assets SVG — resolución infinita garantizada

Todos los archivos `.svg` en `assets/` son **vectoriales por naturaleza**: no tienen dimensiones fijas en píxeles y escalan sin pérdida de calidad a cualquier tamaño, desde un favicon de 16 × 16 px hasta un banner de 10 metros. La escala y la resolución se definen en el proyecto destino — nunca en el archivo fuente.

| Archivo SVG | Proporción de referencia | Uso |
|---|---|---|
| `goal-logo.svg` | 71:20 (≈ 3.55:1) | Wordmark goalsystems — cualquier tamaño |
| `goal-small-white.svg` | 1:1 | Símbolo «g» — favicon, footer, firma — fondos oscuros |
| `goal-small-anthracite.svg` | 1:1 | Símbolo «g» — fondos claros |
| `goalbus-small-white.svg` | 1:1 | Símbolo goalbus — fondos oscuros |
| `goalbus-small-anthracite.svg` | 1:1 | Símbolo goalbus — fondos claros |
| `node-white.svg` | 1:1 | Nodo decorativo — fondos oscuros |
| `node-anthracite.svg` | 1:1 | Nodo decorativo — fondos claros |
| `demoday-anthracite.svg` | ≈ 3.94:1 | Marca «Demo Day» — fondos oscuros |
| `demoday-white.svg` | ≈ 3.94:1 | Marca «Demo Day» — fondos claros |

> Los archivos PNG (`goal-logo-*.png`, `goalbus-*.png`) tienen resolución fija. Úsalos solo donde SVG no sea compatible (algunos campos de logo en Canva, formularios de correo). Para Figma, Illustrator y cualquier herramienta vectorial, **siempre preferir SVG**.

---

## Internationalisation (i18n)

This design system is **language-agnostic**. All visible copy is data-driven — no UI strings are hardcoded in components, except where a sensible English default is provided as a prop that can be overridden.

### Supported languages (tested / in-use)
Spanish (ES · LatAm), English (EN), Portuguese Brazil (PT-BR), Portuguese (PT), French (FR), Italian (IT), Basque (EUSK), Danish (DEN), German (DE), and any other language — all components accept `labels` props.

### i18n prop pattern

Every component that displays UI text accepts a `labels` override object:

```jsx
// GanttChart — override column header and tooltip copy
<GanttChart
  labels={{
    rowHeader: "Vehículo",       // ES
    deadheadTitle: "Viaje vacío",
  }}
  rows={…} blocks={…}
/>

// English
<GanttChart labels={{ rowHeader: "Vehicle", deadheadTitle: "Empty trip" }} … />

// French
<GanttChart labels={{ rowHeader: "Véhicule", deadheadTitle: "Trajet à vide" }} … />

// Portuguese BR
<GanttChart labels={{ rowHeader: "Veículo", deadheadTitle: "Viagem vazia" }} … />
```

### What IS hardcoded (data — not component copy)
- The KPI stat `label` field — comes from your data, already localised.
- The ProcessFlow `label` and `sublabel` — comes from your data.
- The HierarchyTree node labels — comes from your data.
- All chart axis values and tick labels — comes from your data + formatters.

Pass `xFormatter` / `yFormatter` to LineChart/BarChart to format numbers per locale (e.g. `1.234,56` vs `1,234.56`).

---

## Using a component

```html
<link rel="stylesheet" href="styles.css" />
<script src="_ds_bundle.js"></script>
<script type="text/babel">
  const { Button, Badge, NetworkMap } = window.GoalsystemsDesignSystem_5f544d;
</script>
```
