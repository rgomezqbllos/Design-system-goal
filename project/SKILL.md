---
name: goalsystems-design
description: Use this skill to generate well-branded interfaces and assets for goalsystems and its product goalbus (public-transport planning, scheduling and operations), either for production or throwaway prototypes/mocks/slides. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, then the `Design.md` brand spec (the source of truth — Spanish), and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, invitations, etc.), copy assets out of `assets/` and create static HTML files for the user to view, linking `styles.css` for tokens. If working on production code, copy assets and read the rules here to become an expert in designing with this brand.

Key rules to never break (see `Design.md` §12): dark-first only (never white backgrounds), Montserrat weights 400/700 only, one teal accent per piece, the closed color palette, hero titles end in a teal period, the network map only ever sits top-right at opacity 0.5, no emoji, and the product is always written **goalbus** / **goalsystems**.

Reusable building blocks live on `window.GoalsystemsDesignSystem_5f544d` once `_ds_bundle.js` is loaded: `Button`, `Eyebrow`, `Badge`, `Card`, `Logo`, `NetworkMap`, `RouteBullet`, `DataTable`, `LineBadge`, `StatusDot`, `Switch`, `Navbar`. UI kits (`ui_kits/`) and slide templates (`slides/`) are complete starting points to copy from.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
