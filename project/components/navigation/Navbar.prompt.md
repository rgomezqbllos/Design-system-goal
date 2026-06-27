goalbus product top bar — 52px tall, dark fill, hairline bottom border, logo + tenant name at left, actions at right.

```jsx
<Navbar logoSrc="assets/goal-logo-white.png" tenant="Transmilenio S.A.">
  <Button size="sm" variant="primary">Publicar</Button>
</Navbar>
```

Pass `tenant` to show the separator + organization name. Put primary/secondary actions as `children`. Fill `#0C102C`, bottom border `rgba(157,178,188,0.10)`.
