The signature "transit stop" detail row — a circular node with a vertical connector line, an uppercase teal label, and a large white value. The visual metaphor for mass transit.

```jsx
<div style={{ position: "relative" }}>
  <RouteBullet label="Fecha" value="Miércoles 22 de julio" />
  <RouteBullet label="Hora" value="9:00 a.m." />
  <RouteBullet label="Lugar" value="Bogotá · Colombia" last />
</div>
```

Stack several in a relatively-positioned container; the connector links node to node. Set `last` on the final row to drop its trailing connector. Used in invitations and event pieces for Fecha · Hora · Lugar.
