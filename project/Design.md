# goalsystems — Design.md
### Política de identidad corporativa para diseño digital
**Versión 1.0 · Junio 2026 · Uso obligatorio en todos los proyectos**

---

> ### ⚠️ Uso obligatorio — Sistema oficial de diseño de goalsystems
>
> Este archivo es la **fuente de verdad única** para diseñar y proponer cualquier pieza de comunicación de goalsystems y su producto goalbus — ya sea para clientes externos, partes interesadas o uso interno. Su contenido debe respetarse íntegramente en todo formato de entrega: slides, prototipos, invitaciones, interfaces web, documentos PDF, presentaciones PowerPoint, piezas Canva, materiales impresos y correos electrónicos.
>
> **Toda desviación de estas especificaciones debe justificarse explícitamente y aprobarse por el equipo de diseño antes de ejecutarse.**
>
> Ante cualquier duda sobre cómo aplicar estas normas a un formato específico (web, PPT, Canva, impresión), consultar `guidelines/platform-setup.md` y `README.md §Web vs. plataformas offline`.

---

## 0. Producto — Arquitectura goalbus

### 0.1 El producto

**goalbus** es la plataforma integral de goalsystems para la gestión del transporte público en autobús. Permite a empresas de autobuses de cualquier tipo y tamaño planificar, programar y operar su flota, conductores y servicios desde un único sistema.

### 0.2 Tipos de explotación

goalbus se estructura en dos tipos de explotación, cada uno con su propio conjunto de módulos:

#### Urbano
Para redes de servicio regular urbano e interurbano.

| Módulo | Descripción |
|--------|-------------|
| **Planning** | Red de líneas, paradas, recorridos y frecuencias |
| **Scheduling** | Programación de servicios, cuadros de marcha y horarios |
| **Rostering** | Asignación de vehículos y conductores a servicios |
| **Daily Operations** | Despacho diario, incidencias y sustituciones — vehículos y conductores |
| **Real Time** | Monitoreo AVL, alertas y control de operación en vivo |
| **Driver App** | App móvil para el conductor — hoja de ruta y reportes |

#### Larga Distancia
Para corredores interurbanos e interregionales.

| Módulo | Descripción |
|--------|-------------|
| **Planning** | Red de corredores, terminales y recorridos de larga distancia |
| **Commercial Offer** | Tarifas, cupos, gestión de venta y reservas por expedición |
| **Rostering** | Asignación de conductores en tres modalidades: **Ciclos** (rotación regular), **Libre** (asignación abierta), **Fechada** (por calendario) |
| **Daily Operations** | Despacho de expediciones, control de viaje y sustituciones — vehículos y conductores |
| **Real Time** | Seguimiento de expediciones, posición y alertas en vivo |
| **Driver App** | App móvil para el conductor — hoja de ruta y reportes |

### 0.3 Módulos compartidos

**Rostering, Daily Operations, Real Time y Driver App** están presentes en ambos tipos de explotación. Su implementación se adapta al modelo operativo de cada tipo manteniendo una interfaz y experiencia de usuario unificadas.

### 0.4 Convenciones de nomenclatura

- El producto se llama siempre **goalbus** (minúsculas, sin espacio).
- Los tipos de explotación se escriben **Urbano** y **Larga Distancia** (con mayúscula inicial).
- Los módulos se escriben en inglés con capitalización inicial: **Planning, Scheduling, Rostering, Commercial Offer, Daily Operations, Real Time, Driver App**.
- Las modalidades de Rostering en Larga Distancia se escriben con mayúscula inicial: **Ciclos, Libre, Fechada**.

---

## 1. Marca y Logos

### 1.1 Logotipo goalsystems / goalbus

Hay **tres marcas**, cada una con variante para fondo oscuro y fondo claro, más un **símbolo small** (firma secundaria). Todas comparten el mismo wordmark en minúsculas donde la **"o" es el círculo mint** (`#29CBB5`):

- **goalsystems** — la empresa. El wordmark **"goal"** completo es la **identidad corporativa principal**: se usa en portadas, invitación principal y donde se necesite reconocimiento de la empresa que invita/organiza.
- **goalbus** — el producto / la herramienta. Siempre que hablemos de la herramienta goalbus se usa esta imagen, nunca texto.
- **Demo Day** — el evento. Lleva un halo mint suave alrededor del punto.
- **Símbolo small ("g" + punto)** — firma visual **secundaria** para espacios reducidos o composiciones editoriales/premium: favicon o avatar, splash screen, loader, marca pequeña dentro de dashboards, y firma de componentes (esquinas, cierres, footers, slides internas) — especialmente donde el protagonista es el tema a mostrar (p. ej. un Demo Day). **No** usar como logo principal cuando el público aún no sabe quién invita/organiza: en esos casos usar el logo completo de la empresa.

**Versiones disponibles en el proyecto:**

| Archivo | Marca | Uso |
|---------|-------|-----|
| `assets/goal-logo-white.png` | goalsystems | Sobre fondos oscuros. Cabeceras, footers, piezas de marketing |
| `assets/goal-logo-anthracite.png` | goalsystems | Wordmark antracita con punto mint — sobre fondos claros |
| `assets/goal-logo.svg` | goalsystems | Inline en texto corrido (párrafos, descripciones) |
| `assets/goalbus-white.png` | goalbus (herramienta) | Wordmark "goalbus" blanco — sobre fondos oscuros |
| `assets/goalbus-anthracite.png` | goalbus (herramienta) | Wordmark "goalbus" antracita — sobre fondos claros |
| `assets/goal-small-white.svg` | símbolo small | "g" + punto, claro — fondos oscuros (favicon, footer, esquinas) |
| `assets/goal-small-anthracite.svg` | símbolo small | "g" + punto, antracita — fondos claros |
| `assets/goalbus-small-white.svg` | símbolo small | Variante goalbus del símbolo — fondos oscuros |
| `assets/goalbus-small-anthracite.svg` | símbolo small | Variante goalbus del símbolo — fondos claros |
| `assets/demoday-anthracite.svg` | Demo Day | Marca de evento — marca clara, sobre fondo oscuro |
| `assets/demoday-white.svg` | Demo Day | Marca de evento — marca oscura, sobre fondo claro |

**Reglas de uso del logo:**
- **Nunca** distorsionar, rotar, ni cambiar la proporción del logo.
- **Nunca** usar el logo sobre fondos de baja contraste sin verificar legibilidad del círculo teal.
- **Nunca** recrear el logo con texto — siempre usar los archivos originales.
- **goalbus la herramienta = imagen.** Cuando una pieza se refiere al producto/herramienta goalbus (cabecera de la app, demo de producto, mención de marca), se usa `assets/goalbus-white.png` (fondo oscuro) o `assets/goalbus-anthracite.png` (fondo claro) — nunca texto.
- Altura mínima en cabecera: **56px**. En texto inline: **20px**.
- El logo en cabecera va siempre a la **izquierda**, alineado al borde del contenido.
- El producto y la empresa se escriben **siempre en minúscula**: **goalbus** (producto) y **goalsystems** (empresa). En la UI del producto el nombre puede llevar punto: "goalbus.". Nunca "GoalBus", "GoalSystems", "Goal Bus" ni "Goal Systems".
- La palabra **"Demo Day" siempre se usa como imagen vectorial** (`assets/demoday-anthracite.svg` sobre fondo oscuro, `assets/demoday-white.svg` sobre fondo claro) — **nunca** como texto ni como pill/badge.

---

## 2. Colores

### 2.1 Paleta principal — OBLIGATORIA

| Nombre | Hex | RGB | Uso |
|--------|-----|-----|-----|
| `bg-deep` | `#00001B` | 0, 0, 27 | Fondo principal de toda pieza oscura. Base absoluta. |
| `bg-mid` | `#1C2341` | 28, 35, 65 | Segundo plano, gradientes, capas intermedias |
| `bg-card` | `#0C102C` | 12, 16, 44 | Tarjetas, nodos, elementos flotantes sobre bg-deep |
| `accent-bright` | `#6DFFE7` | 109, 255, 231 | Eyebrows, labels, puntuación especial, terminales del mapa |
| `accent-base` | `#29CBB5` | 41, 203, 181 | Botones CTA, líneas del mapa, borders de acento, círculo del logo |
| `text-primary` | `#f3f7f8` | 243, 247, 248 | Títulos, datos, nombres — todo lo que el usuario debe leer primero |
| `text-muted` | `#9db2bc` | 157, 178, 188 | Cuerpo de texto, subtítulos, metadata, direcciones |

### 2.2 Colores semánticos (UI del producto goalbus)

| Nombre | Hex | Uso |
|--------|-----|-----|
| `status-ok` | `#29CBB5` | Éxito, publicado, en rango |
| `status-warn` | `#F59E0B` | Advertencia, conflicto leve (ámbar) |
| `status-error` | `#EF4444` | Conflicto grave, error, fuera de rango |

### 2.3 Gradiente de fondo — Uso obligatorio en piezas oscuras

```css
background-color: #00001B;
background-image:
  radial-gradient(120% 90% at 88% 8%,  rgba(41,203,181,0.22) 0%, rgba(28,35,65,0.50) 35%, rgba(0,0,27,0) 65%),
  radial-gradient(80%  60% at 15% 100%, rgba(28,35,65,0.35)   0%, rgba(0,0,27,0)      55%),
  linear-gradient(150deg, #1C2341 0%, #00001B 100%);
```

Este gradiente es el fondo canónico de goalbus. La primera capa coloca el halo teal en la esquina superior derecha. La segunda añade profundidad en la esquina inferior izquierda. La tercera es la base direccional.

### 2.4 Opacidades y overlays

| Uso | Valor |
|-----|-------|
| Halo teal decorativo | `rgba(41,203,181,0.22)` |
| Línea separadora footer | `rgba(157,178,188,0.18)` |
| Separador vertical entre elementos | `rgba(157,178,188,0.20)` |
| Línea conectora de ruta (mapa) | `rgba(109,255,231, 0.55)` |
| Mapa decorativo SVG | `opacity: 0.5` sobre el layout |

### 2.5 Qué NO hacer con los colores

- **No** inventar colores nuevos. La paleta es cerrada.
- **No** usar gradientes en texto (text-gradient) excepto aprobación explícita.
- **No** usar fondos blancos o claros — goalbus es dark-first.
- **No** usar más de 1 color de acento por pieza. Solo teal, en dos tonos máximo.
- **No** usar el color de acento para más del 20% del área visual de la pieza.

---

## 3. Tipografía

**Familia única:** `Montserrat` — Google Fonts, pesos 400 (Regular) y 700 (Bold) únicamente.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet">
```

### 3.1 Escala tipográfica

| Rol | Tamaño | Peso | Color | Letter-spacing | Notas |
|-----|--------|------|-------|----------------|-------|
| Eyebrow / badge label | 13–17px | 700 | `#6DFFE7` | 3–4px | `text-transform: uppercase` siempre |
| Título hero corto (ej. "Demo Day.") | 120px | 700 | `#f3f7f8` | −3px | Puntuación final en `#6DFFE7` |
| Título hero largo (2 líneas) | 76px | 700 | `#f3f7f8` | −3px | `line-height: 1.05` |
| Título de sección en slides | 56–64px | 700 | `#f3f7f8` | −2px | — |
| Dato destacado (fecha, hora, km) | 34px | 700 | `#f3f7f8` | 0 | — |
| Nombre de persona | 24px | 700 | `#f3f7f8` | −0.5px | — |
| Cuerpo / descripción | 22px | 400 | `#9db2bc` | 0 | `line-height: 1.4`, max-width 680px |
| Dirección / metadata secundaria | 21px | 400 | `#9db2bc` | 0 | — |
| Cargo / título de persona | 13px | 700 | `#6DFFE7` | 2px | `text-transform: uppercase` |
| Label de UI / botón CTA | 13px | 700 | `#00001B` sobre teal | 2px | `text-transform: uppercase` |
| Texto de tabla (UI goalbus) | 13–14px | 400 | `#f3f7f8` | 0 | — |

### 3.2 Convenciones tipográficas

- **El punto final de un título es el acento.** Los títulos hero terminan con un punto en `#6DFFE7`, no en blanco. Ejemplo: `Demo Day<span style="color:#6DFFE7;">.</span>`
- **Tracking negativo en títulos grandes.** Todo título ≥56px lleva `letter-spacing: -2px` o más negativo. Nunca positivo.
- **Uppercase solo para labels/eyebrows.** El cuerpo, los títulos y los datos nunca van en mayúsculas forzadas.
- **No mezclar pesos.** Dentro de un párrafo de cuerpo solo se usa 400. En títulos solo 700. Nunca 500, 600 ni 800.
- **Nombres de productos en contexto teal+blanco.** En slides como "LongDistance", el nombre del módulo puede partir el color: primera palabra en `#6DFFE7`, segunda en `#f3f7f8`. Usar con criterio, no como patrón sistemático.

---

## 4. Espaciado y Layout

### 4.1 Canvas de piezas de marketing

| Formato | Dimensiones | Uso |
|---------|------------|-----|
| Cuadrado social | 1080 × 1080 px | Invitaciones, posts LinkedIn/Instagram |
| Slide widescreen | 1920 × 1080 px | Presentaciones, demos |
| Web full-page | Ancho libre, min 1280px | Prototipos de producto |

### 4.2 Padding interior — piezas 1080×1080

```
padding: 76px 80px 72px
```

### 4.3 Estructura de layout — piezas de marketing

```
flex-direction: column
justify-content: flex-start
height: 100%

[Logo]         ← top-left, height 56px
[Eyebrow]      ← margin-top: 56px
[Título hero]  ← margin-top: 14px
[Descripción]  ← margin-top: 20px
[Spacer fijo]  ← height: 60px, flex-none
[Detalles]     ← componente de ruta
[Footer]       ← margin-top: auto (empujado al final)
```

### 4.4 Espaciado de componentes

| Componente | Valor |
|------------|-------|
| Gap entre bullets de detalle (ruta) | 28px |
| Gap nodo de ruta ↔ texto | 30px |
| Gap entre contactos en footer | 36px |
| Margin top del eyebrow | 56px |
| Spacer entre hero y detalles | 60px fijo |
| Padding-top del footer | 28px |

### 4.5 Slides (1920×1080)

- Texto mínimo: **28px**. Nunca menor.
- Padding de slide: mínimo **80px** en todos los lados.
- Un concepto por slide. Máximo 2 bloques de información por pantalla.
- Los slides de sección (corte) llevan el fondo con el gradiente completo de goalbus.
- Los slides de contenido pueden usar `bg-deep` liso como fondo.
- Nunca usar fondo blanco en slides.

---

## 5. Componentes

### 5.1 Bullet de detalle tipo "parada de ruta"

Nodo circular con línea conectora vertical. Metáfora visual del transporte masivo.

```css
/* Línea conectora */
position: absolute; left: 13px; top: 18px; bottom: 18px;
width: 2px;
background: linear-gradient(180deg, #6DFFE7 0%, #29CBB5 100%);
opacity: 0.55;
/* Nodo */
width: 28px; height: 28px; border-radius: 999px;
border: 2px solid #6DFFE7; background: #0C102C;
/* Punto interior */
width: 9px; height: 9px; border-radius: 999px; background: #6DFFE7;
/* Gap nodo ↔ texto */ gap: 30px;
/* Label de la categoría */
font-size: 13px; font-weight: 700; letter-spacing: 3px;
color: #6DFFE7; text-transform: uppercase;
/* Valor del dato */
font-size: 34px; font-weight: 700; color: #f3f7f8; margin-top: 4px;
```

### 5.2 Botón CTA primario

```css
background: #29CBB5; color: #00001B;
font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
padding: 11px 28px; border-radius: 4px; border: none; cursor: pointer;
```

**Variante outline:**
```css
background: transparent; border: 1px solid #29CBB5;
color: #29CBB5; /* o #6DFFE7 según contexto */
font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
padding: 8px 16px; border-radius: 4px; height: 32px; gap: 10px;
```

### 5.3 Badge / Pill "Demo Day"

```css
display: inline-flex; align-items: center; gap: 8px;
padding: 6px 16px; border-radius: 999px;
border: 1px solid #29CBB5; background: rgba(41,203,181,0.10);
color: #6DFFE7; font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
/* Bullet interior */ width: 6px; height: 6px; border-radius: 999px; background: #6DFFE7;
```

### 5.4 Separadores

```css
/* Horizontal (footer) */ border-top: 1px solid rgba(157,178,188,0.18); padding-top: 28px;
/* Vertical (entre contactos) */ width: 1px; height: 32px; background: rgba(157,178,188,0.20);
```

### 5.5 Tarjeta / Card (UI goalbus)

```css
background: #0C102C; border-radius: 4px;
border: 1px solid rgba(157,178,188,0.12); padding: 16px 20px;
```

### 5.6 Tabla de datos (UI goalbus)

- Fondo de fila: `transparent` sobre `bg-deep`
- Separadores de fila: `1px solid rgba(157,178,188,0.08)`
- Texto de celda: `#f3f7f8`, 13–14px, peso 400
- Celda conflicto/alerta: texto en `#F59E0B` o `#EF4444`
- Header de columna: `#9db2bc`, 12px, peso 700, uppercase, letter-spacing 1px
- Columna seleccionada: fondo `rgba(41,203,181,0.08)`

### 5.7 Toggle / Switch

- Track activo: `#29CBB5` · inactivo: `rgba(157,178,188,0.25)` · thumb: `#f3f7f8`
- Ancho ~40px, alto ~22px, border-radius 999px

### 5.8 Navbar de la app goalbus

```css
background: #0C102C; height: 52px; padding: 0 20px;
border-bottom: 1px solid rgba(157,178,188,0.10);
display: flex; align-items: center; gap: 16px;
/* Separador tenant */ width: 1px; height: 20px; background: rgba(157,178,188,0.30);
/* Tenant name */ font-size: 13px; color: #9db2bc;
```

---

## 6. Elemento Decorativo — Mapa de Red

El mapa de red es el **elemento gráfico identitario** de goalbus. Es un SVG abstracto inspirado en el mapa del sistema Transmilenio de Bogotá: líneas horizontales y verticales con nodos de intersección y terminales.

**Posicionamiento:** siempre en la **esquina superior derecha**, parcialmente fuera del borde del canvas, con `opacity: 0.5`.

```
position: absolute; top: -40px; right: -30px;
opacity: 0.5; width: 520px; height: 420px;
```

| Elemento | Propiedad | Valor |
|----------|-----------|-------|
| Líneas primarias | stroke / width | `#29CBB5` / 3.5 |
| Líneas secundarias | stroke / width / opacity | `#29CBB5` / 2–2.5 / 0.65–0.85 |
| Todos los strokes | linecap / linejoin | `round` |
| Nodos de intersección | fill / stroke | `#0C102C` / `#29CBB5` |
| Terminales de línea | fill | `#6DFFE7` |

El SVG canónico está implementado como el componente `NetworkMap`. Reglas: siempre esquina superior derecha; siempre `opacity: 0.5`; nunca usar imágenes reales del mapa de Transmilenio.

---

## 7. Voz y Tono — Copywriting

### 7.1 Idioma
- **Español** es el idioma principal para Latinoamérica.
- Inglés para materiales de producto goalbus en mercados internacionales (UK, Europa).
- Nunca mezclar idiomas salvo intención (nombre de producto en inglés dentro de texto en español es aceptable).

### 7.2 Tono
- **Directo y técnico.** goalsystems habla con operadores y directivos de transporte masivo. Sin florituras.
- **Confianza, no arrogancia.** Un experto que muestra, no un vendedor que convence.
- **Específico, no genérico.** "Planificamos, programamos y operamos el transporte de principio a fin" — no "soluciones integrales de movilidad".
- **Invitaciones:** cálido pero profesional. "Te invitamos a la demo en vivo" — nunca "¡Únete a nosotros!".

### 7.3 Convenciones de escritura
- Horas: `9:00 a.m.` / `5:00 p.m.` — con punto y espacio. **Nunca** `9:00 h` ni `9h`.
- Fechas: `Miércoles 22 de julio` — día de semana + día + mes. Sin año salvo necesario.
- Lugar: Ciudad con punto medio: `Bogotá · Colombia`
- Dirección completa: `Av. El Dorado (Calle 26) Nº 69D-91 · Torre 2 · Oficina 301`
- Nombre del producto y de la empresa **siempre en minúscula**: **goalbus**, **goalsystems**.
- Módulos del producto en inglés con capitalización inicial: **Long Distance**, **Map View**, **Line Name**.

---

## 8. Personas de Contacto

| Nombre | Cargo | Email |
|--------|-------|-------|
| Ander Telleria | Managing Director | — |
| Rafael Gómez | Onboarding Architect | rgomez@goalsystems.com |

**Formato de firma:**
```
[Nombre]   ← 24px, 700, #f3f7f8, letter-spacing -0.5px
[CARGO]    ← 13px, 700, #6DFFE7, uppercase, letter-spacing 2px
```

---

## 9. Guía de Aplicación por Tipo de Pieza

### 9.1 Invitaciones (1080×1080)
1. Logo (56px alto) 2. Eyebrow teal uppercase 3. (opt) Sub-eyebrow gris "Para [Empresa]" 4. Título hero bold con punto teal 5. Descripción muted max-width 680px 6. Spacer 60px 7. Bullets de ruta (Fecha · Hora · Lugar) 8. Footer con CTA + contactos. Mapa de red en esquina sup. derecha. Marca "Demo Day" sobre el nodo principal.

### 9.2 Slides (1920×1080)
- **Portada/sección:** gradiente completo, mapa decorativo, eyebrow teal, título 64–80px con punto teal, descripción ≤2 líneas, logo abajo.
- **Contenido:** fondo `#00001B` liso, título 48–56px, cuerpo 28–32px muted, métricas 56–80px blanco/teal, acento mínimo.
- **Demo/screenshot:** fondo oscuro marco, screenshot centrado `box-shadow: 0 30px 80px rgba(0,0,0,0.6)`, nombre de módulo (1ª palabra teal, 2ª blanca).
- Reglas: 1 idea/slide · texto ≥28px · ≤4 ítems · sin tablas en marketing · nunca fondo blanco · ≤2 colores de fondo.

### 9.3 Prototipos de interfaz (UI goalbus)
- Fondo app `#0A0D1F`/`#00001B` · Sidebar más oscuro, iconos `#9db2bc`, activo `#29CBB5` · Navbar `#0C102C` · Botón Publish primario teal/`#00001B` · Dismiss outline `rgba(157,178,188,0.30)` · Line badges teal/`#00001B` radius 4px 12px bold · Row 40px · Hit target mobile 44px.

### 9.4 Email / comunicación digital
- Email en `#6DFFE7` sobre fondo oscuro · `usuario@goalsystems.com` en minúsculas · sin imágenes en firmas.

---

## 10. Props Configurables (Tweaks)

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `logoSrc` | text | `assets/goal-logo-white.png` | Logotipo — cambiar entre clientes |
| `fecha` | text | `Miércoles 22 de julio` | Fecha del evento |
| `hora` | text | `9:00 a.m.` | Hora (siempre con a.m./p.m.) |
| `empresa` | text | *(vacío)* | Cliente. Si existe, muestra "Para [empresa]" |

---

## 11. Assets del Proyecto

Cada asset existe en dos formatos: **SVG** (vector, resolución infinita — usar siempre que la herramienta lo soporte) y **PNG** (raster de alta resolución — para correo electrónico, Canva, formularios y herramientas sin soporte SVG).

### Wordmarks principales

| Archivo SVG | Archivo PNG | Descripción | Cuándo usar |
|-------------|-------------|-------------|-------------|
| `assets/goal-logo-white.svg` | `assets/goal-logo-white.png` | Wordmark goalsystems blanco | Cabeceras, footers, piezas oscuras |
| `assets/goal-logo-anthracite.svg` | `assets/goal-logo-anthracite.png` | Wordmark goalsystems antracita + punto mint | Sobre fondos claros |
| `assets/goalbus-white.svg` | `assets/goalbus-white.png` | Wordmark goalbus (herramienta) blanco | Cabeceras de la app, demo de producto, fondos oscuros |
| `assets/goalbus-anthracite.svg` | `assets/goalbus-anthracite.png` | Wordmark goalbus (herramienta) antracita | Sobre fondos claros |

### Símbolo small ("g" + punto)

| Archivo SVG | Archivo PNG | Descripción | Cuándo usar |
|-------------|-------------|-------------|-------------|
| `assets/goal-small-white.svg` | `assets/goal-small-white.png` | Símbolo goalsystems blanco | Favicon, footer, firma secundaria — fondos oscuros |
| `assets/goal-small-anthracite.svg` | `assets/goal-small-anthracite.png` | Símbolo goalsystems antracita | Favicon, footer, firma secundaria — fondos claros |
| `assets/goalbus-small-white.svg` | `assets/goalbus-small-white.png` | Símbolo goalbus blanco | Firma goalbus — fondos oscuros |
| `assets/goalbus-small-anthracite.svg` | `assets/goalbus-small-anthracite.png` | Símbolo goalbus antracita | Firma goalbus — fondos claros |

### Nodo decorativo y Demo Day

| Archivo SVG | Archivo PNG | Descripción | Cuándo usar |
|-------------|-------------|-------------|-------------|
| `assets/node-white.svg` | `assets/node-white.png` | Nodo decorativo blanco | Elemento gráfico secundario — fondos oscuros |
| `assets/node-anthracite.svg` | `assets/node-anthracite.png` | Nodo decorativo antracita | Elemento gráfico secundario — fondos claros |
| `assets/demoday-anthracite.svg` | `assets/demoday-anthracite.png` | Marca "Demo Day" (letras claras, con halo) | Sobre fondos oscuros |
| `assets/demoday-white.svg` | `assets/demoday-white.png` | Marca "Demo Day" (letras oscuras, con halo) | Sobre fondos claros |

> **Regla de uso:** Para Figma, Illustrator, Canva vectorial, slides y web → usar siempre el **SVG**. Para Outlook, formularios de carga de logo, Canva raster y entornos sin soporte SVG → usar el **PNG**. Nunca distorsionar, rotar ni cambiar las proporciones de ningún asset.

---

## 12. Anti-patrones — Nunca Hacer

❌ Fondos blancos o claros · ❌ Gradientes fuera de paleta · ❌ Tipografías distintas a Montserrat · ❌ Pesos distintos a 400/700 · ❌ Emojis · ❌ `border-radius` >8px en UI rectangular · ❌ Sombras de colores · ❌ Más de un color de acento · ❌ Stock/ilustraciones que no sean el mapa SVG · ❌ "9:00 h" (usar "9:00 a.m.") · ❌ "Goal Bus"/"Goalbus"/"Goal Systems" · ❌ Mapa fuera de la esquina sup. derecha · ❌ Opacidad del mapa >0.5 · ❌ Texto <28px en slides, <20px en invitaciones, <13px en UI · ❌ Listas >4 ítems en slides · ❌ Imágenes reales de Transmilenio.

---

## 13. Checklist de Revisión

- [ ] Fondo oscuro (`#00001B` o gradiente canónico)
- [ ] Solo colores de la paleta aprobada
- [ ] Montserrat en pesos 400 y 700 únicamente
- [ ] Títulos con tracking negativo (≥56px)
- [ ] Punto final de héroe en `#6DFFE7`
- [ ] Eyebrows en uppercase + letter-spacing
- [ ] Logo en versión correcta para el fondo
- [ ] Hora formateada como "X:XX a.m." o "X:XX p.m."
- [ ] goalbus y goalsystems escritos correctamente
- [ ] Mapa de red en esquina superior derecha con opacity 0.5
- [ ] Sin emojis, sin fondos blancos, sin tipografías externas
- [ ] Texto legible: mínimo 28px en slides, 20px en invitaciones

---

*Documento mantenido por el equipo de diseño de goalsystems · goalsystems.com*
