Renders an original goalsystems / goalbus / Demo Day logo file. Never recreate a wordmark with live text — always use the asset.

```jsx
// goalsystems — the company (full "goal" wordmark)
<Logo kind="white" height={56} src="assets/goal-logo-white.png" />
// goalbus — the product/tool: use this whenever you mean the goalbus app
<Logo kind="goalbus-white" height={40} src="assets/goalbus-white.png" />
// small "g" symbol — secondary signature (favicon, footer, corners, slide closers)
<Logo kind="small-white" height={28} src="assets/goal-small-white.svg" />
// Demo Day — the event
<Logo kind="demoday-anthracite" height={64} src="assets/demoday-anthracite.svg" />
```

Four marks, each with a dark-bg and light-bg variant:
- **goalsystems** (company — the full "goal" wordmark, the principal corporate identity): `white` (dark bg) · `anthracite` (light bg) · `color` (original). Use for covers, main invitations, anywhere you need corporate recognition.
- **goalbus** (product/tool): `goalbus-white` (dark bg) · `goalbus-anthracite` (light bg). Use any time you refer to the goalbus tool.
- **small "g" symbol** (secondary visual signature): `small-white` (dark bg) · `small-anthracite` (light bg). For favicon/avatar, splash, loader, small in-dashboard mark, footers, corners, slide closers — especially internal pieces where the topic is the star (e.g. a Demo Day deck). Never use as the principal logo when the audience doesn't yet know who organizes — use the full company logo then.
- **Demo Day** (event): `demoday-anthracite` (light mark, dark bg) · `demoday-white` (dark mark, light bg). Both carry a soft teal halo around the mint dot.

Header min height 56px, inline 20px. Pass `src` pointing at the copied asset in your project. Never distort, rotate, or change a logo's proportions, and never recreate them as text.
