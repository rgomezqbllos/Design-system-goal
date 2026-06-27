/* goalbus operations app — UI kit shell.
 * Composes design-system primitives (Navbar, DataTable, LineBadge, StatusDot, Switch,
 * Button, Badge, NetworkMap, Card) + GBIcon. Exposes window.GBApp. */

const DS = window.GoalsystemsDesignSystem_5f544d;
const { Navbar, Button, Badge, DataTable, LineBadge, StatusDot, Switch, NetworkMap, Card } = DS;
const Icon = window.GBIcon;

const NAV = [
  { id: "dashboard", icon: "dashboard", label: "Dashboard" },
  { id: "programacion", icon: "calendar", label: "Programación" },
  { id: "mapa", icon: "map", label: "Mapa de red" },
  { id: "operacion", icon: "bus", label: "Operación" },
  { id: "reportes", icon: "chart", label: "Reportes" },
  { id: "ajustes", icon: "settings", label: "Ajustes" },
];

const TRIPS = [
  { id: 1, linea: "L4_R1", salida: "06:00", llegada: "06:48", vehiculo: "BUS-2241", conductor: "M. Rodríguez", headway: "8 min", estado: { tone: "ok", label: "Publicado" } },
  { id: 2, linea: "L4_R1", salida: "06:08", llegada: "06:57", vehiculo: "BUS-2188", conductor: "J. Castaño", headway: "8 min", estado: { tone: "ok", label: "Publicado" } },
  { id: 3, linea: "L4_R1", salida: "06:14", llegada: "07:05", vehiculo: "BUS-2241", conductor: "L. Pérez", headway: "6 min", estado: { tone: "warn", label: "Solape vehículo" } },
  { id: 4, linea: "L4_R1", salida: "06:24", llegada: "07:12", vehiculo: "BUS-2310", conductor: "A. Quintero", headway: "10 min", estado: { tone: "ok", label: "Publicado" } },
  { id: 5, linea: "L4_R1", salida: "06:30", llegada: "07:21", vehiculo: "BUS-2055", conductor: "—", headway: "6 min", estado: { tone: "error", label: "Sin conductor" } },
  { id: 6, linea: "L4_R1", salida: "06:38", llegada: "07:29", vehiculo: "BUS-2188", conductor: "C. Mejía", headway: "8 min", estado: { tone: "ok", label: "Publicado" } },
  { id: 7, linea: "L4_R1", salida: "06:46", llegada: "07:37", vehiculo: "BUS-2310", conductor: "S. Ortega", headway: "8 min", estado: { tone: "ok", label: "Publicado" } },
];

const LINES = [
  { code: "L4_R1", name: "Portal Norte → Centro", vehiculos: 24, color: "#29CBB5" },
  { code: "L7_R3", name: "Suba → Calle 100", vehiculos: 18, color: "#6DFFE7" },
  { code: "L2_R5", name: "Usme → Av. Caracas", vehiculos: 30, color: "#F59E0B" },
  { code: "L9_R1", name: "Dorado → Aeropuerto", vehiculos: 12, color: "#9db2bc" },
];

function Sidebar({ active, onNav }) {
  return (
    <nav style={{
      width: "232px", flex: "none", background: "#070920",
      borderRight: "1px solid var(--gs-line-nav)", padding: "16px 12px",
      display: "flex", flexDirection: "column", gap: "4px",
    }}>
      <div style={{ padding: "4px 12px 18px", color: "var(--gs-text-muted)", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px" }}>
        Centro de control
      </div>
      {NAV.map((n) => {
        const on = n.id === active;
        return (
          <button key={n.id} onClick={() => onNav(n.id)} style={{
            display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px",
            border: "none", borderRadius: "var(--gs-radius-sm)", cursor: "pointer",
            background: on ? "var(--gs-accent-wash)" : "transparent",
            color: on ? "var(--gs-accent-bright)" : "var(--gs-text-muted)",
            fontFamily: "var(--gs-font)", fontSize: "14px", fontWeight: on ? 700 : 400,
            textAlign: "left", transition: "background 120ms ease, color 120ms ease",
          }}>
            <Icon name={n.icon} size={18} color={on ? "var(--gs-accent-bright)" : "var(--gs-text-muted)"} />
            {n.label}
          </button>
        );
      })}
      <div style={{ marginTop: "auto", padding: "12px", borderTop: "1px solid var(--gs-line-nav)" }}>
        <div style={{ fontSize: "12px", color: "var(--gs-text-muted)" }}>Versión de horario</div>
        <div style={{ fontSize: "14px", color: "var(--gs-text-primary)", fontWeight: 700, marginTop: "2px" }}>Invierno 2026 · v2.4</div>
      </div>
    </nav>
  );
}

function PageHead({ title, sub, children }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "20px", gap: "20px" }}>
      <div>
        <h1 style={{ margin: 0, color: "var(--gs-text-primary)", fontSize: "26px", fontWeight: 700, letterSpacing: "-0.5px" }}>{title}</h1>
        {sub && <div style={{ marginTop: "6px", color: "var(--gs-text-muted)", fontSize: "14px" }}>{sub}</div>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>{children}</div>
    </div>
  );
}

function FilterBar() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px", flexWrap: "wrap" }}>
      <div style={{
        display: "flex", alignItems: "center", gap: "8px", padding: "0 12px", height: "34px",
        background: "var(--gs-bg-card)", border: "1px solid var(--gs-line-card)", borderRadius: "var(--gs-radius-sm)",
        color: "var(--gs-text-muted)", fontSize: "13px", minWidth: "220px",
      }}>
        <Icon name="search" size={15} />
        Buscar viaje, vehículo o conductor
      </div>
      {["Día hábil", "06:00 – 09:00", "Sentido norte"].map((f, i) => (
        <span key={i} style={{
          display: "inline-flex", alignItems: "center", gap: "8px", height: "34px", padding: "0 12px",
          background: "var(--gs-bg-card)", border: "1px solid var(--gs-line-card)", borderRadius: "var(--gs-radius-sm)",
          color: "var(--gs-text-primary)", fontSize: "13px",
        }}>
          {f}<Icon name="chevronDown" size={14} color="var(--gs-text-muted)" />
        </span>
      ))}
      <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--gs-text-muted)", fontSize: "13px" }}>
        <Icon name="filter" size={15} /> 7 de 142 viajes
      </span>
    </div>
  );
}

function ScheduleView({ selectedId, onSelect }) {
  const columns = [
    { key: "linea", label: "Línea", render: (v) => <LineBadge>{v}</LineBadge> },
    { key: "salida", label: "Salida", align: "right" },
    { key: "llegada", label: "Llegada", align: "right" },
    { key: "headway", label: "Intervalo", align: "right" },
    { key: "vehiculo", label: "Vehículo" },
    { key: "conductor", label: "Conductor", render: (v) => v === "—" ? <span style={{ color: "var(--gs-status-error)" }}>Sin asignar</span> : v },
    { key: "estado", label: "Estado", render: (v) => <StatusDot tone={v.tone} label={v.label} /> },
  ];
  // Custom rows with selection — wrap DataTable cells via clickable overlay rows.
  return (
    <Card padding="6px 8px" style={{ overflow: "hidden" }}>
      <div style={{ maxHeight: "420px", overflowY: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--gs-font)" }}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} style={{
                  position: "sticky", top: 0, zIndex: 1, textAlign: c.align || "left", padding: "0 14px", height: "38px",
                  fontSize: "12px", fontWeight: 700, letterSpacing: "var(--gs-track-col)", textTransform: "uppercase",
                  color: "var(--gs-text-muted)", background: "var(--gs-bg-card)", borderBottom: "1px solid var(--gs-line-row)", whiteSpace: "nowrap",
                }}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TRIPS.map((row) => {
              const sel = row.id === selectedId;
              return (
                <tr key={row.id} onClick={() => onSelect(row.id)} style={{ cursor: "pointer", background: sel ? "var(--gs-accent-wash)" : "transparent" }}>
                  {columns.map((c) => (
                    <td key={c.key} style={{
                      textAlign: c.align || "left", padding: "0 14px", height: "var(--gs-row-h)", fontSize: "14px",
                      color: "var(--gs-text-primary)", borderBottom: "1px solid var(--gs-line-row)",
                      borderLeft: c.key === "linea" && sel ? "2px solid var(--gs-accent-base)" : "2px solid transparent",
                      whiteSpace: "nowrap",
                    }}>{c.render ? c.render(row[c.key], row) : row[c.key]}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function DetailPanel({ trip, onPublish, autoPublish, setAutoPublish }) {
  if (!trip) {
    return (
      <Card padding="24px" style={{ height: "100%" }}>
        <div style={{ color: "var(--gs-text-muted)", fontSize: "14px" }}>Selecciona un viaje para ver el detalle y resolver conflictos.</div>
      </Card>
    );
  }
  const conflict = trip.estado.tone !== "ok";
  return (
    <Card padding="0" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "18px 20px", borderBottom: "1px solid var(--gs-line-row)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <LineBadge>{trip.linea}</LineBadge>
          <span style={{ color: "var(--gs-text-primary)", fontWeight: 700, fontSize: "16px" }}>Viaje {trip.salida}</span>
        </div>
        <div style={{ marginTop: "6px", color: "var(--gs-text-muted)", fontSize: "13px" }}>Portal Norte → Centro · sentido norte</div>
      </div>
      <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
        <Row label="Salida" value={trip.salida} icon="clock" />
        <Row label="Llegada" value={trip.llegada} icon="clock" />
        <Row label="Vehículo" value={trip.vehiculo} icon="bus" />
        <Row label="Conductor" value={trip.conductor === "—" ? "Sin asignar" : trip.conductor} icon="route" danger={trip.conductor === "—"} />
        {conflict && (
          <div style={{
            display: "flex", gap: "12px", padding: "14px 16px", borderRadius: "var(--gs-radius-sm)",
            background: trip.estado.tone === "error" ? "rgba(239,68,68,0.10)" : "rgba(245,158,11,0.10)",
            border: `1px solid ${trip.estado.tone === "error" ? "rgba(239,68,68,0.4)" : "rgba(245,158,11,0.4)"}`,
          }}>
            <Icon name="alert" size={18} color={trip.estado.tone === "error" ? "var(--gs-status-error)" : "var(--gs-status-warn)"} style={{ flex: "none", marginTop: "1px" }} />
            <div>
              <div style={{ color: "var(--gs-text-primary)", fontWeight: 700, fontSize: "14px" }}>{trip.estado.label}</div>
              <div style={{ color: "var(--gs-text-muted)", fontSize: "13px", marginTop: "3px", lineHeight: 1.4 }}>
                {trip.estado.tone === "error" ? "Este viaje no tiene conductor asignado en la franja seleccionada." : "El vehículo se solapa con el viaje de las 06:00. Ajusta el intervalo o reasigna."}
              </div>
            </div>
          </div>
        )}
      </div>
      <div style={{ padding: "16px 20px", borderTop: "1px solid var(--gs-line-row)", display: "flex", flexDirection: "column", gap: "14px" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--gs-text-muted)", fontSize: "13px" }}>
          <Switch checked={autoPublish} onChange={setAutoPublish} /> Publicar automáticamente al resolver
        </label>
        <div style={{ display: "flex", gap: "10px" }}>
          <Button variant="ghost" size="sm" style={{ flex: 1 }}>Descartar</Button>
          <Button variant="primary" size="sm" style={{ flex: 1 }} onClick={onPublish}>Publicar</Button>
        </div>
      </div>
    </Card>
  );
}

function Row({ label, value, icon, danger }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", color: "var(--gs-text-muted)", fontSize: "13px" }}>
        <Icon name={icon} size={16} /> {label}
      </span>
      <span style={{ color: danger ? "var(--gs-status-error)" : "var(--gs-text-primary)", fontSize: "14px", fontWeight: 700 }}>{value}</span>
    </div>
  );
}

function MapView() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "16px", height: "100%" }}>
      <Card padding="0" style={{ position: "relative", overflow: "hidden", minHeight: "460px", background: "#070920" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "var(--gs-bg-gradient)" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%) scale(1.6)" }}>
          <NetworkMap opacity={0.9} />
        </div>
        <div style={{ position: "absolute", left: "20px", top: "18px", color: "var(--gs-text-primary)", fontWeight: 700, fontSize: "16px" }}>
          Red Transmilenio · tiempo real
        </div>
        <div style={{ position: "absolute", left: "20px", bottom: "18px", display: "flex", gap: "16px" }}>
          <Legend color="#6DFFE7" label="Terminal" />
          <Legend color="#29CBB5" label="Troncal" />
          <Legend color="#0C102C" label="Intercambio" ring />
        </div>
      </Card>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ color: "var(--gs-text-muted)", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px" }}>Líneas activas</div>
        {LINES.map((l) => (
          <Card key={l.code} interactive padding="14px 16px">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <LineBadge color={l.color}>{l.code}</LineBadge>
              <span style={{ color: "var(--gs-text-muted)", fontSize: "13px" }}>{l.vehiculos} veh.</span>
            </div>
            <div style={{ marginTop: "8px", color: "var(--gs-text-primary)", fontSize: "14px" }}>{l.name}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Legend({ color, label, ring }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--gs-text-muted)", fontSize: "12px" }}>
      <span style={{ width: "10px", height: "10px", borderRadius: "999px", background: color, border: ring ? "2px solid #29CBB5" : "none" }} />
      {label}
    </span>
  );
}

function EmptyView({ label }) {
  return (
    <Card padding="48px" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "420px", gap: "12px" }}>
      <Icon name="dashboard" size={28} color="var(--gs-text-muted)" />
      <div style={{ color: "var(--gs-text-muted)", fontSize: "15px" }}>{label} — vista de muestra</div>
    </Card>
  );
}

function Toast({ show, message }) {
  return (
    <div style={{
      position: "fixed", bottom: "24px", left: "50%", transform: `translateX(-50%) translateY(${show ? "0" : "20px"})`,
      opacity: show ? 1 : 0, transition: "opacity 200ms ease, transform 200ms ease", pointerEvents: "none",
      display: "flex", alignItems: "center", gap: "10px", padding: "12px 18px", borderRadius: "var(--gs-radius-sm)",
      background: "var(--gs-bg-card)", border: "1px solid var(--gs-accent-base)", boxShadow: "var(--gs-shadow-pop)",
      color: "var(--gs-text-primary)", fontSize: "14px", fontFamily: "var(--gs-font)", zIndex: 50,
    }}>
      <Icon name="check" size={16} color="var(--gs-accent-bright)" /> {message}
    </div>
  );
}

function GBApp({ logoSrc = "../../assets/goalbus-white.png" }) {
  const [active, setActive] = React.useState("programacion");
  const [selectedId, setSelectedId] = React.useState(3);
  const [autoPublish, setAutoPublish] = React.useState(true);
  const [toast, setToast] = React.useState(false);
  const trip = TRIPS.find((t) => t.id === selectedId);

  const publish = () => {
    setToast(true);
    window.clearTimeout(window.__gbToast);
    window.__gbToast = window.setTimeout(() => setToast(false), 2400);
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "var(--gs-bg-app)", fontFamily: "var(--gs-font)" }}>
      <Navbar logoSrc={logoSrc} tenant="Transmilenio S.A.">
        <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--gs-text-muted)", fontSize: "13px", marginRight: "4px" }}>
          <Icon name="bell" size={16} />
        </span>
        <Badge tone="ok" dot={false}>3 cambios</Badge>
        <Button size="sm" variant="ghost">Descartar</Button>
        <Button size="sm" variant="primary" onClick={publish}>Publicar programación</Button>
      </Navbar>
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <Sidebar active={active} onNav={setActive} />
        <main style={{ flex: 1, padding: "26px 28px", overflowY: "auto", minWidth: 0 }}>
          {active === "programacion" && (
            <>
              <PageHead title="Programación · Línea 4" sub="Portal Norte → Centro · día hábil · franja 06:00 – 09:00">
                <Button size="sm" variant="outline"><Icon name="plus" size={15} /> Nuevo viaje</Button>
              </PageHead>
              <FilterBar />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "16px", alignItems: "start" }}>
                <ScheduleView selectedId={selectedId} onSelect={setSelectedId} />
                <DetailPanel trip={trip} onPublish={publish} autoPublish={autoPublish} setAutoPublish={setAutoPublish} />
              </div>
            </>
          )}
          {active === "mapa" && (
            <>
              <PageHead title="Mapa de red" sub="Estado de la red en tiempo real · 84 vehículos en servicio" />
              <MapView />
            </>
          )}
          {active !== "programacion" && active !== "mapa" && (
            <>
              <PageHead title={NAV.find((n) => n.id === active).label} sub="Módulo goalbus" />
              <EmptyView label={NAV.find((n) => n.id === active).label} />
            </>
          )}
        </main>
      </div>
      <Toast show={toast} message="Programación publicada · Línea 4" />
    </div>
  );
}

window.GBApp = GBApp;
