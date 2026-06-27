# Demo Day — Slide templates

Sample 1920×1080 slides built from `Design.md` §9.2. Each slide type is its own tagged HTML card (group **Slides**); all share `slides.jsx`.

## Files
- `slides.jsx` — `window.GBSlides`: `TitleSlide`, `ContentSlide`, `MetricSlide`, `DemoSlide`, `ClosingSlide`. Each is a fixed 1920×1080 React component composing DS primitives.
- `title.html · content.html · metric.html · demo.html · closing.html` — one slide each, scaled to fit the viewport.

## Slide types
- **Title / cover** — canonical gradient, network map top-right, Demo Day badge, 120px hero with teal period, event details (Fecha · Hora · Lugar).
- **Content** — flat `#00001B`, eyebrow + 64px title + three icon points.
- **Metrics** — oversized figures with the middle stat in teal.
- **Demo / screenshot** — split-color module name + framed goalbus panel with screenshot shadow.
- **Closing / invitation** — invitation close with contact signatures and footer.

Rules honored: dark only, Montserrat 400/700, negative tracking on big titles, teal period, ≤2 background treatments, text ≥ 24px.
