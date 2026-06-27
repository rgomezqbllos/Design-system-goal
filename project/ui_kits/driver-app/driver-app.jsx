/* goalbus Driver App — conductor companion
 * Cloned from real app screenshots, June 2026.
 * Screens: Dashboard · Calendario · Solicitudes · Mensajes
 * Exposes window.GBDriverApp
 */

const C = {
  bg:         '#090D1B',
  header:     '#111827',
  card:       '#131E2F',
  cardBorder: 'rgba(255,255,255,0.08)',
  teal:       '#29CBB5',
  tealBright: '#6DFFE7',
  white:      '#F3F7F8',
  muted:      '#9DB2BC',
  warn:       '#F59E0B',
  error:      '#EF4444',
  green:      '#29CBB5',
  divider:    'rgba(255,255,255,0.09)',
};
const F = "system-ui, -apple-system, 'Segoe UI', sans-serif";

/* ─── Icons (inline SVG) ─── */
function Icon({ name, size = 22, color = C.muted, style }) {
  const s = { width: size, height: size, display: 'block', ...style };
  const paths = {
    home:     <svg style={s} fill="none" stroke={color} strokeWidth="1.8" viewBox="0 0 24 24"><path d="M3 9.5L12 3l9 6.5V21H15v-5h-6v5H3V9.5z" strokeLinejoin="round"/></svg>,
    calendar: <svg style={s} fill="none" stroke={color} strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
    plus:     <svg style={s} fill="none" stroke={color} strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>,
    messages: <svg style={s} fill="none" stroke={color} strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path d="M8 10h8M8 14h5"/></svg>,
    back:     <svg style={s} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>,
    info:     <svg style={s} fill="none" stroke={color} strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v1M12 11v5"/></svg>,
    chevron:  <svg style={s} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>,
    chevronD: <svg style={s} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>,
  };
  return paths[name] || null;
}

/* ─── Top Bar ─── */
function TopBar({ back, title }) {
  return (
    <div style={{ background: C.header, padding: '48px 20px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: F }}>
      {back
        ? <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="back" size={22} color={C.white} />
            <span style={{ color: C.white, fontSize: 20, fontWeight: 700 }}>{title}</span>
          </div>
        : <span style={{ color: C.white, fontSize: 16, fontWeight: 700, letterSpacing: -0.3 }}>
            goal<span style={{ color: C.teal }}>bus</span>
          </span>
      }
      {!back && (
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#00001B', fontSize: 13, fontWeight: 700, fontFamily: F }}>AA</span>
        </div>
      )}
    </div>
  );
}

/* ─── Bottom Nav ─── */
function BottomNav({ active, onTab }) {
  const tabs = [
    { id: 'dashboard',   label: 'Dashboard',   icon: 'home' },
    { id: 'calendario',  label: 'Calendario',  icon: 'calendar' },
    { id: 'solicitudes', label: 'Solicitudes', icon: 'plus' },
    { id: 'mensajes',    label: 'Mensajes',    icon: 'messages', badge: true },
  ];
  return (
    <div style={{ background: C.bg, borderTop: `1px solid ${C.divider}`, display: 'flex', fontFamily: F, paddingBottom: 16 }}>
      {tabs.map(t => {
        const isActive = active === t.id;
        return (
          <button key={t.id} onClick={() => onTab(t.id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '10px 0 4px', background: 'none', border: 'none', cursor: 'pointer',
            borderTop: `2px solid ${isActive ? C.teal : 'transparent'}`,
            position: 'relative',
          }}>
            <div style={{ position: 'relative' }}>
              <Icon name={t.icon} size={22} color={isActive ? C.teal : C.muted} />
              {t.badge && (
                <div style={{ position: 'absolute', top: 0, right: -2, width: 8, height: 8, borderRadius: '50%', background: C.teal, border: `2px solid ${C.bg}` }} />
              )}
            </div>
            <span style={{ fontSize: 10, color: isActive ? C.teal : C.muted, fontWeight: isActive ? 700 : 400 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── Dashboard Screen ─── */
function DashboardScreen() {
  return (
    <div style={{ flex: 1, overflowY: 'auto', background: C.bg, fontFamily: F }}>
      {/* Hero */}
      <div style={{
        height: 320, position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg, #0C1830 0%, #040811 60%)',
      }}>
        {/* Bus silhouette decoration */}
        <svg style={{ position: 'absolute', bottom: 0, left: 0, right: 0, opacity: 0.18 }} viewBox="0 0 390 160" fill="none">
          <rect x="20" y="60" width="350" height="90" rx="14" fill="#29CBB5"/>
          <rect x="34" y="38" width="240" height="30" rx="6" fill="#29CBB5"/>
          <rect x="36" y="66" width="44" height="34" rx="4" fill="#090D1B" opacity=".8"/>
          <rect x="90" y="66" width="44" height="34" rx="4" fill="#090D1B" opacity=".8"/>
          <rect x="144" y="66" width="44" height="34" rx="4" fill="#090D1B" opacity=".8"/>
          <rect x="198" y="66" width="44" height="34" rx="4" fill="#090D1B" opacity=".8"/>
          <rect x="270" y="70" width="80" height="26" rx="4" fill="#090D1B" opacity=".6"/>
          <circle cx="70"  cy="152" r="20" fill="#1C2341"/>
          <circle cx="310" cy="152" r="20" fill="#1C2341"/>
        </svg>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, rgba(9,13,27,0.95) 100%)' }} />
        <div style={{ position: 'absolute', bottom: 24, left: 20 }}>
          <div style={{ fontSize: 14, color: C.muted, marginBottom: 4 }}>jueves, 25 junio</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: C.white, letterSpacing: -1 }}>¡Hola, Alan!</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.white, marginBottom: 14 }}>Últimos mensajes</div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
          {[
            { title: '¡La solicitud de intercambio ha sido aprobada!', body: 'Su solicitud de intercambio entre 10 jun y 10 jun ha sido aprobada.', from: 'alan.albers@otto.com', time: '11:55' },
            { title: 'Solicitud de intercambio para revisión', body: 'Alex Angus ha aceptado la solicitud de intercambio en…', from: 'alan.albers@otto.com', time: '11:45' },
          ].map((m, i) => (
            <div key={i} style={{
              minWidth: 220, background: C.card, border: `1px solid ${C.teal}`, borderRadius: 10,
              padding: '14px 16px', flexShrink: 0,
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.white, lineHeight: 1.4, marginBottom: 6 }}>{m.title}</div>
              <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{m.body}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{m.from} · {m.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Entrada button */}
      <div style={{ padding: '20px 20px 24px' }}>
        <button style={{
          width: '100%', padding: '13px', background: 'rgba(157,178,188,0.12)', border: '1px solid rgba(157,178,188,0.2)',
          borderRadius: 10, color: C.muted, fontSize: 15, fontWeight: 600, fontFamily: F, cursor: 'pointer',
        }}>Entrada</button>
      </div>
    </div>
  );
}

/* ─── Calendar Screen ─── */
const CAL_DAYS = [
  // week, [day, indicator: null/"?"/"dot"/"dot-y"/"dot-dark"/"circle"/"sel"]
  [19, [{d:4,i:'?'},{d:5,i:'?'},{d:6,i:'?'},{d:7,i:'?'},{d:8,i:'?'},{d:9,i:'?'},{d:10,i:'?'}]],
  [20, [{d:11,i:'dot'},{d:12,i:'dot-y'},{d:13,i:'dot-dark'},{d:14,i:'sel'},{d:15,i:'circle'},{d:16,i:'dot'},{d:17,i:'circle'}]],
  [21, [{d:18,i:'circle'},{d:19,i:'circle'},{d:20,i:'circle'},{d:21,i:'dot'},{d:22,i:'dot'},{d:23,i:'dot'},{d:24,i:'dot'}]],
];
const WEEK_DAYS = ['lu','ma','mi','ju','vi','sá','do'];

function CalDot({ type }) {
  if (!type || type === '?') return <span style={{ fontSize: 9, color: C.muted }}>{type || ''}</span>;
  if (type === 'dot')      return <div style={{ width:6,height:6,borderRadius:'50%',background:C.tealBright }} />;
  if (type === 'dot-y')    return <div style={{ width:6,height:6,borderRadius:'50%',background:C.warn }} />;
  if (type === 'dot-dark') return <div style={{ width:6,height:6,borderRadius:'50%',background:'rgba(255,255,255,0.25)' }} />;
  if (type === 'circle')   return <div style={{ width:6,height:6,borderRadius:'50%',border:`1.5px solid ${C.tealBright}` }} />;
  return null;
}

function CalendarScreen({ onDetail }) {
  return (
    <div style={{ flex: 1, overflowY: 'auto', background: C.bg, fontFamily: F }}>
      {/* Month header */}
      <div style={{ padding: '16px 20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 28, fontWeight: 700, color: C.white }}>mayo 2026</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.muted, fontSize: 13 }}>
          <Icon name="info" size={16} color={C.muted} />
          <span>Leyenda</span>
        </div>
      </div>

      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '32px repeat(7,1fr)', padding: '0 16px', borderBottom: `1px solid ${C.divider}` }}>
        <div />
        {WEEK_DAYS.map(d => <div key={d} style={{ textAlign:'center', fontSize:12, color:C.muted, padding:'4px 0' }}>{d}</div>)}
      </div>

      {/* Weeks */}
      {CAL_DAYS.map(([wk, days]) => (
        <div key={wk} style={{ display:'grid', gridTemplateColumns:'32px repeat(7,1fr)', padding:'0 16px', borderBottom:`1px solid ${C.divider}` }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, color:'rgba(157,178,188,0.4)', fontWeight:700 }}>{wk}</div>
          {days.map(({ d, i }) => {
            const isSel = i === 'sel';
            return (
              <div key={d} onClick={() => isSel && onDetail()} style={{
                display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                padding:'10px 0', cursor: isSel ? 'pointer' : 'default',
              }}>
                <div style={{
                  width: isSel ? 36 : 'auto', height: isSel ? 42 : 'auto',
                  border: isSel ? `2px solid ${C.tealBright}` : 'none',
                  borderRadius: isSel ? 18 : 0,
                  display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                  gap: 3,
                }}>
                  <span style={{ fontSize:15, color:C.white, fontWeight: isSel ? 700 : 400 }}>{d}</span>
                  <CalDot type={isSel ? 'dot' : i} />
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {/* Expand handle */}
      <div style={{ display:'flex', justifyContent:'center', padding:'8px 0', borderBottom:`1px solid ${C.divider}`, position:'relative' }}>
        <Icon name="chevronD" size={18} color={C.muted} />
        {/* FAB */}
        <div style={{
          position:'absolute', right:20, top:-18,
          width:44, height:44, borderRadius:'50%', background:C.teal,
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <span style={{ color:'#00001B', fontSize:26, lineHeight:1, marginTop:-2 }}>+</span>
        </div>
      </div>

      {/* Selected day detail */}
      <div style={{ padding:'20px 20px 0' }}>
        <div style={{ fontSize:20, fontWeight:700, color:C.white, marginBottom:16 }}>14 may 2026</div>
        <div style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
          {/* Timeline */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', paddingTop:4 }}>
            <div style={{ width:10, height:10, borderRadius:'50%', border:`2px solid rgba(157,178,188,0.4)`, background:'transparent' }} />
            <div style={{ width:1, height:60, borderLeft:`2px dashed ${C.tealBright}` }} />
            <div style={{ width:10, height:10, borderRadius:'50%', border:`2px solid rgba(157,178,188,0.4)`, background:'transparent' }} />
          </div>
          <div onClick={onDetail} style={{
            flex:1, background:C.card, border:`1px solid ${C.cardBorder}`, borderRadius:10, padding:'12px 14px', cursor:'pointer',
          }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <div style={{ width:8, height:8, borderRadius:'50%', background:C.tealBright }} />
              <span style={{ fontSize:14, fontWeight:700, color:C.white }}>Night</span>
            </div>
            <div style={{ fontSize:13, color:C.muted, lineHeight:1.6 }}>
              Empieza: 21:49 @ West Depot Parking<br/>
              Termina: 01:33 @ West Depot Parking<br/>
              Tipo Vehículo: Standard
            </div>
            <div style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)' }}>
              <Icon name="chevron" size={18} color={C.muted} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Detalle de las tareas ─── */
const TRIPS = [
  { time:'21:49 - 21:54', label:'Inicio de servicio', from:'West Depot Parking', to:null, badge:null },
  { time:'21:54 - 22:00', label:'-', from:'West Depot Parking', fromT:'21:54', to:'Hertzallee-3109', toT:'22:00', badge:'VACÍO' },
  { time:'22:00 - 22:46', label:'-', from:'Hertzallee-3109', fromT:'22:00', to:'Johannesstift-2873', toT:'22:46', badge:'8604', badgeSolid:true },
  { time:'23:02 - 23:03', label:'-', from:'Johannesstift-2873', fromT:'23:02', to:'DRK-Kliniken Westend-3515', toT:'23:03', badge:'VACÍO' },
];

function TaskDetail({ onBack }) {
  const [tab, setTab] = React.useState('eventos');
  return (
    <div style={{ flex:1, overflowY:'auto', background:C.bg, fontFamily:F }}>
      <TopBar back title="Detalle de las tareas" />
      <div style={{ padding:'20px 20px 0' }}>
        <div style={{ fontSize:14, color:C.white, lineHeight:1.7, marginBottom:16 }}>
          Night - 21:49 a 01:33<br/>
          Desde West Depot Parking hasta West Depot Parking<br/>
          West Depot<br/>
          <span style={{ color:C.muted }}>Tiempo efectivo: 03:44</span>
        </div>
        {/* Tab toggle */}
        <div style={{ display:'flex', gap:10, marginBottom:16 }}>
          {['eventos','general'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding:'8px 20px', borderRadius:999,
              background: tab===t ? C.teal : 'transparent',
              border: `1.5px solid ${tab===t ? C.teal : 'rgba(255,255,255,0.25)'}`,
              color: tab===t ? '#00001B' : C.white,
              fontSize:14, fontWeight:700, fontFamily:F, cursor:'pointer',
              textTransform:'capitalize',
            }}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
        </div>
        {/* Trip cards */}
        {TRIPS.map((tr, i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${C.cardBorder}`, borderRadius:12, padding:'14px 16px', marginBottom:10 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
              <span style={{ fontSize:16, fontWeight:700, color:C.white }}>{tr.time}</span>
              {tr.badge && (
                <span style={{
                  fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:4,
                  background: tr.badgeSolid ? C.teal : 'transparent',
                  border: tr.badgeSolid ? 'none' : `1.5px solid ${C.teal}`,
                  color: tr.badgeSolid ? '#00001B' : C.teal,
                }}>{tr.badge}</span>
              )}
            </div>
            {!tr.to
              ? <div style={{ fontSize:14, color:C.white, fontWeight:700 }}>{tr.from}</div>
              : (
                <div style={{ display:'flex', gap:14, alignItems:'stretch' }}>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', paddingTop:2 }}>
                    <div style={{ width:8, height:8, borderRadius:'50%', border:`2px solid rgba(157,178,188,0.35)`, background:'transparent' }} />
                    <div style={{ flex:1, width:1, borderLeft:`2px dashed rgba(157,178,188,0.25)`, margin:'4px 0' }} />
                    <div style={{ width:8, height:8, borderRadius:'50%', border:`2px solid rgba(157,178,188,0.35)`, background:'transparent' }} />
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', paddingBottom:10, borderBottom:`1px solid ${C.divider}` }}>
                      <span style={{ fontSize:14, fontWeight:700, color:C.white }}>{tr.from}</span>
                      <span style={{ fontSize:13, color:C.muted }}>{tr.fromT}</span>
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', paddingTop:10 }}>
                      <span style={{ fontSize:14, fontWeight:700, color:C.white }}>{tr.to}</span>
                      <span style={{ fontSize:13, color:C.muted }}>{tr.toT}</span>
                    </div>
                  </div>
                </div>
              )
            }
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Solicitudes Screen ─── */
const REQUESTS = [
  { type:'Annual Leave',   status:'Pendiente', statusColor:C.warn,  reqDate:'9 jun 2026',  start:'10 jun 2026', end:'10 jun 2026' },
  { type:'Annual Leave',   status:'Rechazada', statusColor:'#EF4444', reqDate:'4 jun 2026', start:'8 jun 2026',  end:'15 jun 2026', by:'user.consultant@otto.com' },
  { type:'Parental Leave', status:'Aprobada',  statusColor:C.green, reqDate:'3 jun 2026',  start:'3 jun 2026',  end:'3 jun 2026',  by:'user.consultant@otto.com' },
  { type:'Annual Leave',   status:'Aprobada',  statusColor:C.green, reqDate:'14 may 2026', start:'19 may 2026', end:'20 may 2026', by:'user.consultant@otto.com' },
  { type:'Parental Leave', status:'Rechazada', statusColor:'#EF4444', reqDate:'1 jun 2026', start:'16 may 2026', end:'16 may 2026', by:'user.consultant@otto.com' },
  { type:'Annual Leave',   status:'Aprobada',  statusColor:C.green, reqDate:'20 mar 2026', start:'25 mar 2026', end:'25 mar 2026' },
];

function SolicitudesScreen() {
  return (
    <div style={{ flex:1, overflowY:'auto', background:C.bg, fontFamily:F }}>
      <div style={{ padding:'20px 20px 0' }}>
        <div style={{ fontSize:28, fontWeight:700, color:C.white, marginBottom:16 }}>Histórico de Solicitudes</div>
        {REQUESTS.map((r, i) => (
          <div key={i} style={{ borderBottom:`1px solid ${C.divider}`, padding:'16px 0' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:6 }}>
              <span style={{ fontSize:16, fontWeight:700, color:C.white }}>{r.type}</span>
              <span style={{ fontSize:14, fontWeight:700, color:r.statusColor }}>{r.status}</span>
            </div>
            <div style={{ fontSize:13, color:C.muted, lineHeight:1.7 }}>
              Día de solicitud: {r.reqDate}<br/>
              Comienza: {r.start}<br/>
              Finaliza: {r.end}
              {r.by && <><br/>Última gestión por {r.by}</>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Mensajes Screen ─── */
function MensajesScreen() {
  return (
    <div style={{ flex:1, overflowY:'auto', background:C.bg, fontFamily:F }}>
      <div style={{ padding:'20px 20px 0' }}>
        <div style={{ fontSize:28, fontWeight:700, color:C.white, marginBottom:16 }}>Mensajes</div>
        {[
          { title:'¡La solicitud de intercambio ha sido aprobada!', body:'Su solicitud de intercambio entre 10 jun y 10 jun ha sido aprobada.', from:'alan.albers@otto.com', time:'11:55', unread:true },
          { title:'Solicitud de intercambio para revisión', body:'Alex Angus ha aceptado la solicitud de intercambio en turno nocturno.', from:'alan.albers@otto.com', time:'11:45', unread:true },
          { title:'Cambio de turno confirmado', body:'Tu turno del 12 jun ha sido reasignado correctamente.', from:'goalbus-system', time:'09:12', unread:false },
        ].map((m, i) => (
          <div key={i} style={{ borderBottom:`1px solid ${C.divider}`, padding:'14px 0', display:'flex', gap:12 }}>
            {m.unread && <div style={{ width:6, height:6, borderRadius:'50%', background:C.teal, flexShrink:0, marginTop:6 }} />}
            {!m.unread && <div style={{ width:6, flexShrink:0 }} />}
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.white, lineHeight:1.4, marginBottom:4 }}>{m.title}</div>
              <div style={{ fontSize:13, color:C.muted, lineHeight:1.45, marginBottom:6 }}>{m.body}</div>
              <div style={{ fontSize:11, color:'rgba(157,178,188,0.55)' }}>{m.from} · {m.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Root ─── */
function GBDriverApp() {
  const [tab, setTab] = React.useState('calendario');
  const [showDetail, setShowDetail] = React.useState(false);

  if (showDetail) return (
    <div style={{ width:390, height:844, display:'flex', flexDirection:'column', background:C.bg, borderRadius:48, overflow:'hidden', boxShadow:'0 32px 80px rgba(0,0,0,0.7)', fontFamily:F }}>
      <TaskDetail onBack={() => setShowDetail(false)} />
    </div>
  );

  return (
    <div style={{ width:390, height:844, display:'flex', flexDirection:'column', background:C.bg, borderRadius:48, overflow:'hidden', boxShadow:'0 32px 80px rgba(0,0,0,0.7)', fontFamily:F }}>
      <TopBar />
      {tab === 'dashboard'   && <DashboardScreen />}
      {tab === 'calendario'  && <CalendarScreen onDetail={() => setShowDetail(true)} />}
      {tab === 'solicitudes' && <SolicitudesScreen />}
      {tab === 'mensajes'    && <MensajesScreen />}
      <BottomNav active={tab} onTab={setTab} />
    </div>
  );
}

window.GBDriverApp = GBDriverApp;
