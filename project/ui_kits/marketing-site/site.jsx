/* goalsystems marketing site — homepage recreation. Built from Design.md brand spec.
 * Composes DS primitives. Exposes window.GBSite. */

const MDS = window.GoalsystemsDesignSystem_5f544d;
const { Button, Eyebrow, Badge, Card, NetworkMap, LineBadge, StatusDot } = MDS;
const MIcon = window.GBIcon;

function SiteNav({ logoSrc }) {
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 20, height: "72px", padding: "0 48px",
      display: "flex", alignItems: "center", gap: "40px",
      background: "rgba(0,0,27,0.72)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--gs-line-nav)", fontFamily: "var(--gs-font)",
    }}>
      <img src={logoSrc} alt="goalsystems" style={{ height: "26px" }} />
      <nav style={{ display: "flex", gap: "28px", marginLeft: "8px" }}>
        {["Plataforma", "Soluciones", "Casos", "Compañía"].map((l) => (
          <a key={l} href="#" style={{ color: "var(--gs-text-muted)", fontSize: "14px", textDecoration: "none" }}>{l}</a>
        ))}
      </nav>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "14px" }}>
        <a href="#" style={{ color: "var(--gs-text-primary)", fontSize: "14px", textDecoration: "none" }}>Iniciar sesión</a>
        <Button size="sm" variant="primary">Solicitar demo</Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section style={{
      position: "relative", overflow: "hidden", padding: "100px 48px 88px",
      backgroundColor: "#00001B", backgroundImage: "var(--gs-bg-gradient)",
    }}>
      <NetworkMap style={{ position: "absolute", top: -50, right: -40 }} width={620} height={500} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: "820px" }}>
        <Eyebrow>Tecnología para transporte masivo</Eyebrow>
        <h1 style={{
          margin: "16px 0 0", fontSize: "76px", lineHeight: 1.04, fontWeight: 700,
          letterSpacing: "-3px", color: "var(--gs-text-primary)",
        }}>
          Planificamos, programamos y operamos el transporte público de principio a fin<span style={{ color: "var(--gs-accent-bright)" }}>.</span>
        </h1>
        <p style={{
          margin: "24px 0 0", maxWidth: "620px", fontSize: "22px", lineHeight: 1.4,
          fontWeight: 400, color: "var(--gs-text-muted)",
        }}>
          goalbus es la plataforma de goalsystems para diseñar redes, construir horarios y supervisar la operación en tiempo real — con la más alta tecnología para la eficiencia económica y operativa.
        </p>
        <div style={{ display: "flex", gap: "14px", marginTop: "32px" }}>
          <Button variant="primary" size="lg">Ver la demo en vivo</Button>
          <Button variant="outline" size="lg">Conocer la plataforma</Button>
        </div>
      </div>
    </section>
  );
}

function StatBand() {
  const stats = [
    { v: "120+", l: "ciudades operadas" },
    { v: "38.000", l: "vehículos programados" },
    { v: "1,4 M", l: "viajes diarios" },
    { v: "99,9 %", l: "disponibilidad de servicio" },
  ];
  return (
    <section style={{ padding: "0 48px" }}>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0",
        borderTop: "1px solid var(--gs-line-soft)", borderBottom: "1px solid var(--gs-line-soft)",
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{ padding: "36px 28px", borderLeft: i ? "1px solid var(--gs-line-vert)" : "none" }}>
            <div style={{ fontSize: "44px", fontWeight: 700, letterSpacing: "-2px", color: "var(--gs-text-primary)" }}>{s.v}</div>
            <div style={{ marginTop: "8px", fontSize: "14px", color: "var(--gs-text-muted)" }}>{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Capabilities() {
  const caps = [
    { icon: "route", t: "Planificación", d: "Diseña la red, las líneas y los recorridos con datos de demanda reales. Optimiza cobertura y costo." },
    { icon: "calendar", t: "Programación", d: "Construye horarios y turnos. Detecta solapes de vehículo y conductor antes de publicar." },
    { icon: "bus", t: "Operación", d: "Supervisa la flota en tiempo real, gestiona incidencias y mantén el servicio dentro de rango." },
  ];
  return (
    <section style={{ padding: "88px 48px" }}>
      <Eyebrow>Una sola plataforma</Eyebrow>
      <h2 style={{ margin: "14px 0 0", fontSize: "48px", fontWeight: 700, letterSpacing: "-2px", color: "var(--gs-text-primary)", maxWidth: "640px", lineHeight: 1.08 }}>
        Del plano de red a la operación diaria<span style={{ color: "var(--gs-accent-bright)" }}>.</span>
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "48px" }}>
        {caps.map((c) => (
          <Card key={c.t} padding="28px" interactive>
            <span style={{
              display: "inline-flex", width: "44px", height: "44px", borderRadius: "var(--gs-radius-sm)",
              alignItems: "center", justifyContent: "center", background: "var(--gs-accent-wash)", border: "1px solid var(--gs-accent-base)",
            }}>
              <MIcon name={c.icon} size={22} color="var(--gs-accent-bright)" />
            </span>
            <h3 style={{ margin: "20px 0 0", fontSize: "24px", fontWeight: 700, letterSpacing: "-0.5px", color: "var(--gs-text-primary)" }}>{c.t}</h3>
            <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: 1.5, color: "var(--gs-text-muted)" }}>{c.d}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ProductPreview() {
  const rows = [
    { l: "L4_R1", s: "06:00", st: { tone: "ok", label: "Publicado" } },
    { l: "L4_R1", s: "06:14", st: { tone: "warn", label: "Solape" } },
    { l: "L7_R3", s: "06:18", st: { tone: "ok", label: "Publicado" } },
    { l: "L2_R5", s: "06:25", st: { tone: "error", label: "Sin conductor" } },
  ];
  return (
    <section style={{ padding: "0 48px 88px" }}>
      <div style={{
        position: "relative", borderRadius: "10px", overflow: "hidden",
        border: "1px solid var(--gs-line-card)", background: "#070920",
        boxShadow: "var(--gs-shadow-screenshot)",
      }}>
        <div style={{ height: "44px", display: "flex", alignItems: "center", gap: "10px", padding: "0 18px", background: "var(--gs-bg-card)", borderBottom: "1px solid var(--gs-line-nav)" }}>
          <span style={{ display: "flex", gap: "6px" }}>
            {["#EF4444", "#F59E0B", "#29CBB5"].map((c) => <span key={c} style={{ width: "11px", height: "11px", borderRadius: "999px", background: c, opacity: 0.7 }} />)}
          </span>
          <span style={{ marginLeft: "8px", color: "var(--gs-text-muted)", fontSize: "13px" }}>goalbus · Programación · Línea 4</span>
          <span style={{ marginLeft: "auto" }}><Badge tone="ok" dot={false}>en vivo</Badge></span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "0" }}>
          <div style={{ padding: "24px" }}>
            {rows.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 4px", borderBottom: i < rows.length - 1 ? "1px solid var(--gs-line-row)" : "none" }}>
                <LineBadge>{r.l}</LineBadge>
                <span style={{ color: "var(--gs-text-primary)", fontSize: "15px", fontVariantNumeric: "tabular-nums" }}>{r.s}</span>
                <span style={{ marginLeft: "auto" }}><StatusDot tone={r.st.tone} label={r.st.label} /></span>
              </div>
            ))}
          </div>
          <div style={{ position: "relative", borderLeft: "1px solid var(--gs-line-row)", minHeight: "260px", overflow: "hidden", backgroundImage: "var(--gs-bg-gradient)" }}>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}>
              <NetworkMap opacity={0.85} width={360} height={300} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoBand() {
  return (
    <section style={{ padding: "0 48px 88px" }}>
      <div style={{
        position: "relative", overflow: "hidden", borderRadius: "10px", padding: "56px 48px",
        backgroundColor: "#00001B", backgroundImage: "var(--gs-bg-gradient)", border: "1px solid var(--gs-line-card)",
      }}>
        <NetworkMap style={{ position: "absolute", top: -60, right: -30 }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "560px" }}>
          <img src="../../assets/demoday-anthracite.svg" alt="Demo Day" style={{ height: "40px", width: "auto", display: "block" }} />
          <h2 style={{ margin: "18px 0 0", fontSize: "44px", fontWeight: 700, letterSpacing: "-2px", color: "var(--gs-text-primary)", lineHeight: 1.08 }}>
            Te invitamos a ver goalbus en vivo<span style={{ color: "var(--gs-accent-bright)" }}>.</span>
          </h2>
          <p style={{ margin: "16px 0 28px", fontSize: "18px", color: "var(--gs-text-muted)", lineHeight: 1.5 }}>
            Miércoles 22 de julio · 9:00 a.m. · Bogotá · Colombia
          </p>
          <Button variant="primary" size="lg">Reservar lugar</Button>
        </div>
      </div>
    </section>
  );
}

function SiteFooter({ logoSrc }) {
  return (
    <footer style={{ padding: "48px", borderTop: "1px solid var(--gs-line-soft)", fontFamily: "var(--gs-font)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "32px" }}>
        <div style={{ maxWidth: "320px" }}>
          <img src={logoSrc} alt="goalsystems" style={{ height: "24px" }} />
          <p style={{ marginTop: "16px", color: "var(--gs-text-muted)", fontSize: "14px", lineHeight: 1.5 }}>
            Planificación, control y operación de sistemas de transporte público a nivel global.
          </p>
        </div>
        <div style={{ display: "flex", gap: "48px" }}>
          <FootCol title="Contacto" items={["Ander Telleria", "Managing Director", "rgomez@goalsystems.com"]} />
          <FootCol title="Plataforma" items={["Planificación", "Programación", "Operación", "Mapa de red"]} />
        </div>
      </div>
      <div style={{ marginTop: "40px", paddingTop: "24px", borderTop: "1px solid var(--gs-line-soft)", color: "var(--gs-text-muted)", fontSize: "13px" }}>
        © 2026 goalsystems · goalsystems.com
      </div>
    </footer>
  );
}

function FootCol({ title, items }) {
  return (
    <div>
      <div style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", color: "var(--gs-accent-bright)" }}>{title}</div>
      <div style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {items.map((it) => <span key={it} style={{ color: "var(--gs-text-muted)", fontSize: "14px" }}>{it}</span>)}
      </div>
    </div>
  );
}

function GBSite({ logoSrc = "../../assets/goal-logo-white.png" }) {
  return (
    <div style={{ background: "var(--gs-bg-deep)", fontFamily: "var(--gs-font)", minHeight: "100vh" }}>
      <SiteNav logoSrc={logoSrc} />
      <Hero />
      <StatBand />
      <Capabilities />
      <ProductPreview />
      <DemoBand />
      <SiteFooter logoSrc={logoSrc} />
    </div>
  );
}

window.GBSite = GBSite;
