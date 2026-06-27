/* goalsystems / Demo Day slide templates (1920×1080). Built from Design.md §9.2.
 * Each slide is a fixed-canvas React component composing DS primitives. Exposes window.GBSlides. */

const SDS = window.GoalsystemsDesignSystem_5f544d;
const { Eyebrow, Badge, Button, NetworkMap, LineBadge, StatusDot } = SDS;
const SIcon = window.GBIcon;

const W = 1920, H = 1080;
const stage = (extra) => ({
  position: "relative", width: W + "px", height: H + "px", overflow: "hidden",
  fontFamily: "var(--gs-font)", color: "var(--gs-text-primary)", ...extra,
});
const gradientBg = { backgroundColor: "#00001B", backgroundImage: "var(--gs-bg-gradient)" };
const flatBg = { background: "var(--gs-bg-deep)" };

function Logo({ logoSrc, h = 44 }) {
  return <img src={logoSrc} alt="goalsystems" style={{ height: h + "px", width: "auto", flex: "none", alignSelf: "flex-start", display: "block" }} />;
}

// "Demo Day" is always the vector mark, never live text. demoday-anthracite.svg = light mark (dark bg).
function DemoDayMark({ src, h = 56 }) {
  return <img src={src} alt="Demo Day" style={{ height: h + "px", width: "auto", flex: "none", alignSelf: "flex-start", display: "block" }} />;
}

/* ── Title / section cover ── */
function TitleSlide({ logoSrc = "../../assets/goal-logo-white.png", demodaySrc = "../../assets/demoday-anthracite.svg" }) {
  return (
    <div style={stage(gradientBg)}>
      <NetworkMap style={{ position: "absolute", top: -60, right: -40 }} width={760} height={620} />
      <div style={{ position: "absolute", inset: 0, padding: "96px 110px", display: "flex", flexDirection: "column" }}>
        <Logo logoSrc={logoSrc} h={48} />
        <div style={{ marginTop: "auto" }}>
          <DemoDayMark src={demodaySrc} h={64} />
          <h1 style={{ margin: "32px 0 0", fontSize: "120px", lineHeight: 0.98, fontWeight: 700, letterSpacing: "-3px" }}>
            goalbus en vivo<span style={{ color: "var(--gs-accent-bright)" }}>.</span>
          </h1>
          <p style={{ margin: "28px 0 0", maxWidth: "900px", fontSize: "30px", lineHeight: 1.4, color: "var(--gs-text-muted)" }}>
            Planificación, programación y operación del transporte público — de principio a fin.
          </p>
        </div>
        <div style={{ marginTop: "auto", display: "flex", gap: "48px", alignItems: "flex-end" }}>
          <SlideDetail label="Fecha" value="Miércoles 22 de julio" />
          <SlideDetail label="Hora" value="9:00 a.m." />
          <SlideDetail label="Lugar" value="Bogotá · Colombia" />
        </div>
      </div>
    </div>
  );
}

function SlideDetail({ label, value }) {
  return (
    <div>
      <div style={{ color: "var(--gs-accent-bright)", fontSize: "16px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "3px" }}>{label}</div>
      <div style={{ color: "var(--gs-text-primary)", fontSize: "34px", fontWeight: 700, marginTop: "8px" }}>{value}</div>
    </div>
  );
}

/* ── Content slide (flat bg) ── */
function ContentSlide({ logoSrc = "../../assets/goal-logo-white.png" }) {
  const points = [
    { icon: "route", t: "Planificación de red", d: "Diseño de líneas y recorridos con datos de demanda reales." },
    { icon: "calendar", t: "Programación de horarios", d: "Turnos y frecuencias con detección de conflictos antes de publicar." },
    { icon: "bus", t: "Operación en tiempo real", d: "Supervisión de flota e incidencias dentro de rango de servicio." },
  ];
  return (
    <div style={stage(flatBg)}>
      <div style={{ position: "absolute", inset: 0, padding: "96px 110px", display: "flex", flexDirection: "column" }}>
        <Eyebrow>Una sola plataforma</Eyebrow>
        <h2 style={{ margin: "18px 0 0", fontSize: "64px", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.05 }}>
          Del plano de red a la operación diaria<span style={{ color: "var(--gs-accent-bright)" }}>.</span>
        </h2>
        <div style={{ marginTop: "76px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px" }}>
          {points.map((p) => (
            <div key={p.t}>
              <span style={{ display: "inline-flex", width: "64px", height: "64px", borderRadius: "8px", alignItems: "center", justifyContent: "center", background: "var(--gs-accent-wash)", border: "1px solid var(--gs-accent-base)" }}>
                <SIcon name={p.icon} size={30} color="var(--gs-accent-bright)" />
              </span>
              <h3 style={{ margin: "26px 0 0", fontSize: "32px", fontWeight: 700, letterSpacing: "-0.5px" }}>{p.t}</h3>
              <p style={{ margin: "14px 0 0", fontSize: "24px", lineHeight: 1.45, color: "var(--gs-text-muted)" }}>{p.d}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Logo logoSrc={logoSrc} h={36} />
          <span style={{ color: "var(--gs-text-muted)", fontSize: "20px" }}>Demo Day · goalbus</span>
        </div>
      </div>
    </div>
  );
}

/* ── Metric / big number slide ── */
function MetricSlide({ logoSrc = "../../assets/goal-logo-white.png" }) {
  const stats = [
    { v: "120+", l: "ciudades operadas" },
    { v: "38.000", l: "vehículos programados" },
    { v: "1,4 M", l: "viajes diarios" },
  ];
  return (
    <div style={stage(flatBg)}>
      <div style={{ position: "absolute", inset: 0, padding: "96px 110px", display: "flex", flexDirection: "column" }}>
        <Eyebrow>En cifras</Eyebrow>
        <h2 style={{ margin: "18px 0 0", fontSize: "60px", fontWeight: 700, letterSpacing: "-2px" }}>
          La escala de la operación<span style={{ color: "var(--gs-accent-bright)" }}>.</span>
        </h2>
        <div style={{ marginTop: "auto", marginBottom: "auto", display: "flex", gap: "0" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ flex: 1, paddingLeft: i ? "56px" : 0, borderLeft: i ? "1px solid var(--gs-line-vert)" : "none" }}>
              <div style={{ fontSize: "108px", fontWeight: 700, letterSpacing: "-4px", lineHeight: 1, color: i === 1 ? "var(--gs-accent-bright)" : "var(--gs-text-primary)" }}>{s.v}</div>
              <div style={{ marginTop: "18px", fontSize: "26px", color: "var(--gs-text-muted)" }}>{s.l}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto" }}><Logo logoSrc={logoSrc} h={36} /></div>
      </div>
    </div>
  );
}

/* ── Product demo / screenshot slide ── */
function DemoSlide({ logoSrc = "../../assets/goal-logo-white.png", goalbusSrc = "../../assets/goalbus-white.png" }) {
  const rows = [
    { l: "L4_R1", s: "06:00", st: { tone: "ok", label: "Publicado" } },
    { l: "L4_R1", s: "06:14", st: { tone: "warn", label: "Solape" } },
    { l: "L7_R3", s: "06:18", st: { tone: "ok", label: "Publicado" } },
    { l: "L2_R5", s: "06:25", st: { tone: "error", label: "Sin conductor" } },
  ];
  return (
    <div style={stage(gradientBg)}>
      <div style={{ position: "absolute", inset: 0, padding: "96px 110px", display: "flex", alignItems: "center", gap: "72px" }}>
        <div style={{ width: "560px", flex: "none" }}>
          <h2 style={{ margin: 0, fontSize: "60px", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.05 }}>
            <span style={{ color: "var(--gs-accent-bright)" }}>Long</span>Distance
          </h2>
          <p style={{ margin: "24px 0 0", fontSize: "26px", lineHeight: 1.45, color: "var(--gs-text-muted)" }}>
            Construye y publica la programación de una línea completa. Los conflictos de vehículo y conductor se marcan antes de publicar.
          </p>
          <div style={{ marginTop: "44px" }}><Logo logoSrc={logoSrc} h={36} /></div>
        </div>
        <div style={{ flex: 1, borderRadius: "12px", overflow: "hidden", border: "1px solid var(--gs-line-card)", background: "#070920", boxShadow: "var(--gs-shadow-screenshot)" }}>
          <div style={{ height: "56px", display: "flex", alignItems: "center", gap: "12px", padding: "0 22px", background: "var(--gs-bg-card)", borderBottom: "1px solid var(--gs-line-nav)" }}>
            <img src={goalbusSrc} alt="goalbus" style={{ height: "22px" }} />
            <span style={{ width: "1px", height: "20px", background: "rgba(157,178,188,0.3)" }} />
            <span style={{ color: "var(--gs-text-muted)", fontSize: "18px" }}>Programación · Línea 4</span>
            <span style={{ marginLeft: "auto" }}><Badge tone="ok" dot={false}>en vivo</Badge></span>
          </div>
          <div style={{ padding: "20px 26px" }}>
            {rows.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "18px", padding: "18px 4px", borderBottom: i < rows.length - 1 ? "1px solid var(--gs-line-row)" : "none" }}>
                <LineBadge>{r.l}</LineBadge>
                <span style={{ fontSize: "22px", fontVariantNumeric: "tabular-nums" }}>{r.s}</span>
                <span style={{ marginLeft: "auto" }}><StatusDot tone={r.st.tone} label={r.st.label} /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Closing / invitation slide ── */
function ClosingSlide({ logoSrc = "../../assets/goal-logo-white.png" }) {
  return (
    <div style={stage(gradientBg)}>
      <NetworkMap style={{ position: "absolute", top: -50, right: -30 }} />
      <div style={{ position: "absolute", inset: 0, padding: "110px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow>Te invitamos a la demo en vivo</Eyebrow>
        <h2 style={{ margin: "26px 0 0", fontSize: "88px", fontWeight: 700, letterSpacing: "-3px", lineHeight: 1.02 }}>
          Conversemos sobre tu red<span style={{ color: "var(--gs-accent-bright)" }}>.</span>
        </h2>
        <div style={{ marginTop: "56px", display: "flex", gap: "72px", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.5px" }}>Ander Telleria</div>
            <div style={{ color: "var(--gs-accent-bright)", fontSize: "16px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", marginTop: "6px" }}>Managing Director</div>
          </div>
          <div>
            <div style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.5px" }}>Rafael Gómez</div>
            <div style={{ color: "var(--gs-accent-bright)", fontSize: "16px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", marginTop: "6px" }}>Onboarding Architect</div>
          </div>
          <div style={{ marginLeft: "auto", color: "var(--gs-accent-bright)", fontSize: "24px" }}>rgomez@goalsystems.com</div>
        </div>
        <div style={{ marginTop: "72px", paddingTop: "28px", borderTop: "1px solid var(--gs-line-soft)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Logo logoSrc={logoSrc} h={40} />
          <span style={{ color: "var(--gs-text-muted)", fontSize: "20px" }}>goalsystems.com</span>
        </div>
      </div>
    </div>
  );
}

window.GBSlides = { TitleSlide, ContentSlide, MetricSlide, DemoSlide, ClosingSlide };
