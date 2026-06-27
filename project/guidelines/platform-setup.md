# Multi-Platform Setup Guide — goalsystems Design System

> This guide tells designers and developers how to configure each tool with the goalsystems brand. All values come from `tokens/tokens.json` (the authoritative source). For visual reference see `guidelines/brand-book.html`.

---

## Font — Montserrat

**Only weights 400 (Regular) and 700 (Bold).** Never 500, 600, or 800.

| Platform | How to get it |
|---|---|
| Web | Google Fonts CDN (already in `tokens/fonts.css`) |
| Figma | Available natively — search "Montserrat" in the font picker |
| PowerPoint / Word | Download from [fonts.google.com/specimen/Montserrat](https://fonts.google.com/specimen/Montserrat) and install on your OS |
| Canva | Available in Canva's built-in font library |
| Adobe Illustrator / InDesign | Install via Adobe Fonts or download from Google Fonts |

---

## 🎨 Figma

### 1. Import tokens via Tokens Studio

1. Install the **Tokens Studio for Figma** plugin (free).
2. In the plugin, choose **Import** → **JSON** → upload `tokens/tokens.json`.
3. Apply the token set to your file. Color, typography, spacing and radius tokens map automatically.
4. Sync changes back to tokens.json when you update values.

### 2. Set up Color Styles manually (alternative)

Create a library file with these color styles:

| Style name | Hex | Usage |
|---|---|---|
| `brand/bg-deep` | `#00001B` | Base background |
| `brand/bg-mid` | `#1C2341` | Secondary plane |
| `brand/bg-card` | `#0C102C` | Cards, floats |
| `brand/accent-bright` | `#6DFFE7` | Eyebrows, labels, period |
| `brand/accent-base` | `#29CBB5` | CTAs, lines, logo dot |
| `brand/text-primary` | `#F3F7F8` | Titles, data |
| `brand/text-muted` | `#9DB2BC` | Body, metadata |
| `status/ok` | `#29CBB5` | Success |
| `status/warn` | `#F59E0B` | Warning |
| `status/error` | `#EF4444` | Error |
| `chart/series-1` | `#6DFFE7` | Chart 1st series |
| `chart/series-2` | `#60C6FF` | Chart 2nd series |
| `chart/series-3` | `#A78BFA` | Chart 3rd series |
| `chart/series-4` | `#34D399` | Chart 4th series |
| `chart/series-5` | `#FB7185` | Chart 5th series |

### 3. Text Styles

| Style name | Font | Size | Weight | Tracking |
|---|---|---|---|---|
| `type/hero-xl` | Montserrat | 120 | Bold | −3px |
| `type/hero` | Montserrat | 76 | Bold | −3px |
| `type/section` | Montserrat | 60 | Bold | −2px |
| `type/eyebrow` | Montserrat | 15 | Bold | +3px, ALL CAPS |
| `type/body` | Montserrat | 22 | Regular | 0 |
| `type/ui` | Montserrat | 14 | Regular | 0 |
| `type/label` | Montserrat | 13 | Bold | +2px, ALL CAPS |

### 4. Grid & layout

- **Slides:** 1920×1080 frame, 80px padding all sides
- **Social:** 1080×1080 frame, `76px 80px 72px` padding
- **Web:** 1440px wide frame, 48px horizontal padding
- **Spacing:** 4px base grid (8px most common)

### 5. Component library

The HTML component kit (`_ds_bundle.js`) is the reference implementation. Use it as visual spec when recreating components in Figma. Key rules: 4px radius on all rectangular elements (8px max), 999px on pills/nodes/badges.

---

## 🖥️ PowerPoint / PPTX

### Theme colors (Office Theme XML)

Set the 10 theme color slots in **Design → Variants → Colors → Customize Colors**:

| Slot | Color | Hex |
|---|---|---|
| Text/Background Dark 1 | bg-deep | `#00001B` |
| Text/Background Dark 2 | bg-mid | `#1C2341` |
| Text/Background Light 1 | text-primary | `#F3F7F8` |
| Text/Background Light 2 | text-muted | `#9DB2BC` |
| Accent 1 | accent-bright | `#6DFFE7` |
| Accent 2 | accent-base | `#29CBB5` |
| Accent 3 | status-warn | `#F59E0B` |
| Accent 4 | status-error | `#EF4444` |
| Accent 5 | bg-card | `#0C102C` |
| Accent 6 | bg-app | `#0A0D1F` |

### Slide Master setup

1. **View → Slide Master**
2. Background: solid fill `#00001B` (or apply the gradient — see Design.md §2.3)
3. Font theme: Headings = Montserrat Bold, Body = Montserrat Regular
4. Insert the goalsystems logo (`assets/goal-logo-white.png`) in the bottom-left of the master; lock position
5. NetworkMap SVG (`assets/node-white.svg` or reuse the React component as reference) top-right, opacity 50%

### Slide sizes

| Format | Width | Height |
|---|---|---|
| Widescreen (default) | 33.87 cm (1920px equiv) | 19.05 cm |
| Square social | 28.58 cm | 28.58 cm |

### Chart formatting (PowerPoint charts)

Apply these to any native PPT chart:
- Plot area background: `#00001B`
- Gridlines: `rgba(157,178,188,0.10)` ≈ `#9DB2BC` at 10% opacity
- Axis labels: Montserrat 10pt, `#9DB2BC`
- Series 1–5: `#6DFFE7`, `#60C6FF`, `#A78BFA`, `#34D399`, `#FB7185`
- Data labels: Montserrat Bold, text color matches series

### Exporting from HTML slides

The HTML slides in `slides/` can be exported to PPTX using the **Export as PPTX** skill in this design tool.

---

## 🎨 Canva

### Brand Kit setup

1. **Brand Kit → Colors** — add all brand colors:
   - Primary: `#29CBB5` (accent-base)
   - Secondary: `#6DFFE7` (accent-bright)
   - Background: `#00001B`, `#1C2341`, `#0C102C`
   - Text: `#F3F7F8`, `#9DB2BC`
   - Status: `#F59E0B`, `#EF4444`
   - Chart: `#60C6FF`, `#A78BFA`, `#34D399`, `#FB7185`

2. **Brand Kit → Fonts**
   - Heading: Montserrat Bold
   - Sub-heading: Montserrat Bold
   - Body: Montserrat Regular
   - *(Canva has Montserrat natively)*

3. **Brand Kit → Logos** — upload:
   - `assets/goal-logo-white.png` (dark bg)
   - `assets/goal-logo-anthracite.png` (light bg)
   - `assets/goalbus-white.png`
   - `assets/demoday-anthracite.svg`
   - `assets/goal-small-white.svg` (icon)

### Canva design rules

- Always start from a dark background (`#00001B` or `#1C2341`)
- Never use white or light backgrounds
- Stick to Montserrat Bold for headings, Regular for body
- Use the teal accent (`#6DFFE7`) for eyebrows and the teal base (`#29CBB5`) for CTA buttons
- The NetworkMap SVG can be placed top-right at 50% transparency as a decorative element

---

## 🖌️ Adobe Illustrator / InDesign

### Global Color Swatches

Create a swatch group "goalsystems":

| Swatch name | Hex | R · G · B |
|---|---|---|
| gs-bg-deep | #00001B | 0, 0, 27 |
| gs-bg-mid | #1C2341 | 28, 35, 65 |
| gs-bg-card | #0C102C | 12, 16, 44 |
| gs-accent-bright | #6DFFE7 | 109, 255, 231 |
| gs-accent-base | #29CBB5 | 41, 203, 181 |
| gs-text-primary | #F3F7F8 | 243, 247, 248 |
| gs-text-muted | #9DB2BC | 157, 178, 188 |
| gs-status-warn | #F59E0B | 245, 158, 11 |
| gs-status-error | #EF4444 | 239, 68, 68 |
| gs-chart-2 | #60C6FF | 96, 198, 255 |
| gs-chart-3 | #A78BFA | 167, 139, 250 |
| gs-chart-4 | #34D399 | 52, 211, 153 |
| gs-chart-5 | #FB7185 | 251, 113, 133 |

**Save as ASE** (Adobe Swatch Exchange) via **Window → Swatches → Swatch Libraries menu → Save Swatches**. Share the `.ase` file with the team.

### Paragraph Styles

| Style | Font | Size | Weight | Tracking | Leading |
|---|---|---|---|---|---|
| Hero XL | Montserrat | 120pt | Bold | −360 | 126pt |
| Hero | Montserrat | 76pt | Bold | −360 | 80pt |
| Section | Montserrat | 60pt | Bold | −240 | 63pt |
| Eyebrow | Montserrat | 15pt | Bold | +360 (ALL CAPS) | 22pt |
| Body | Montserrat | 22pt | Regular | 0 | 30.8pt |
| UI Label | Montserrat | 13pt | Bold | +240 (ALL CAPS) | 18pt |

*Tracking in Illustrator is in 1/1000 em. Divide px tracking by font-size to get em fraction, then × 1000.*

### Document setup for slides

- **Artboard:** 1920 × 1080 px (72 dpi for screen, 300 dpi if print-intended)
- **Bleed:** 3mm for print pieces, 0 for screen
- **Color mode:** RGB for screen/digital; convert to CMYK for offset print

### Logo usage

Always place logos from the provided files — never recreate the wordmark:
- `assets/goal-logo-white.png` / `assets/goal-logo.svg` — goalsystems
- `assets/goalbus-white.png` — goalbus product
- `assets/demoday-anthracite.svg` — Demo Day event
- `assets/goal-small-white.svg` — secondary "g" symbol

---

## 📄 Word / DOCX

### Document theme

1. **Design → Colors → Customize Colors** — same 10-slot palette as PowerPoint above
2. **Design → Fonts → Customize Fonts**: Heading = Montserrat, Body = Montserrat
3. **Page Color**: `#00001B` for dark documents; white for standard reports with brand accents

### Paragraph styles for branded documents

| Style | Font | Size | Color |
|---|---|---|---|
| Title | Montserrat Bold | 36pt | `#F3F7F8` |
| Heading 1 | Montserrat Bold | 24pt | `#6DFFE7` |
| Heading 2 | Montserrat Bold | 18pt | `#F3F7F8` |
| Normal | Montserrat Regular | 11pt | `#9DB2BC` |

---

## 🔄 Keeping tokens in sync

The `tokens/tokens.json` file is the single source of truth across all platforms.

| If you update… | Regenerate… |
|---|---|
| A color | CSS via `tokens/colors.css`, Figma styles, PPT theme, Canva brand kit |
| Typography | CSS via `tokens/typography.css`, Figma text styles, PPT font theme |
| A chart color | `tokens/charts.css`, Figma chart styles, PPT chart defaults |

**Recommended workflow:** Update `tokens/tokens.json` first, then run [Style Dictionary](https://amzn.github.io/style-dictionary/) to auto-generate CSS/SCSS/iOS/Android outputs. Figma syncs via Tokens Studio plugin.

---

*goalsystems Design System · v1.0 · June 2026*
