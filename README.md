# Apex Solar — App de Captación de Leads

Proyecto estrella de portafolio de **SA Studio**: aplicación Next.js de dos rutas
(landing pública de captación + panel interno operativo) conectadas mediante
`localStorage`, sin backend ni base de datos, desplegable en Vercel.

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Landing pública: narrativa de alta demanda, hero educativo, configurador solar, tracking, FAQ y footer con crédito de SA Studio. |
| `/formulario` | Ruta directa al configurador solar, sin narrativa ni scroll: el operador puede enviarla por WhatsApp para que el cliente configure su sistema y complete la pre-evaluación sin pasar por la landing. |
| `/admin` | Panel del personal operativo: PIN de demo, KPIs, filtros en tiempo real (ciudad, presupuesto, fecha, estado), tabla con gestión de estado y drawer con 3 guiones de WhatsApp + envío del enlace directo al configurador. |

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (configuración CSS-first en `app/globals.css`)
- `lucide-react` para iconografía
- Persistencia: `localStorage` (claves `apex_solar_leads`, `apex_solar_tracking`) con `schemaVersion`
- Tema claro/oscuro con toggle `sol/luna`, persistido en `apex-theme` y con fallback a `prefers-color-scheme`
- Versiones exactas fijadas en `package.json` + lockfile comprometido

## Arquitectura

```
lib/leads.ts              Única frontera de datos de leads: tipos, enums, computePriority,
                          CRUD async-shaped, cuarentena de datos corruptos, seed demo,
                          handoff por URL, export JSON, borrador del cotizador.
lib/solar.ts              Motor puro de perfiles, zonas y cotización solar (kWp, paneles,
                          m², componentes, Cashea, ahorro y ROI) + validación de datos.
lib/tracking.ts           Persistencia versionada del tracking (apex_solar_tracking),
                          demos APX-001/002/003 y avance de etapas.
data/zonas-ve.json        Zonas de Venezuela y producción de referencia por kWp.
data/solar-kits.json      Perfiles de consumo, costos de componentes y factores de sistema.
lib/scripts.ts            3 plantillas de WhatsApp con tokens {{name}}/{{city}} y
                          deep-links wa.me.
components/landing/       Banner, Navbar/Footer, Cintillo, Hero, secciones, FAQ,
                          SolarExperience, TrackingSection.
components/solar/         SystemPicker, SolarConfigurator, SystemVisual.
components/ui/clay/       Primitivas clay (tarjetas, botones, badges, inputs).
components/theme/        ThemeToggle con persistencia y sincronización entre pestañas.
components/admin/         PinGate, AdminHeader (KPIs + export + reset), FilterBar,
                          LeadTable (tabla desktop / tarjetas móvil), LeadDrawer.
app/page.tsx              Server Component (SEO + composición con configurador y tracking).
app/admin/page.tsx        Cliente: gate de hidratación, sincronización cross-tab
                          (evento storage + focus), import de leads por URL.
app/formulario/page.tsx   Configurador directo reutilizable por el equipo operativo.
```

Reglas clave:

- Ningún componente toca `localStorage` fuera de `lib/leads.ts`.
- Las enumeraciones y umbrales se definen una sola vez en `lib/`.
- La prioridad (ALTA/MEDIA/BAJA) se **deriva al leer**, nunca se persiste:
  - **ALTA**: fecha inmediata ∧ presupuesto ≥ $7,000, o presupuesto > $15,000.
  - **BAJA**: "solo cotizando" ∧ presupuesto < $3,000.
  - **MEDIA**: todo lo demás.
- El valor representativo de cada rango de presupuesto es su límite superior;
  el KPI de pipeline lo suma excluyendo leads Descartados.

## Decisión de diseño: handoff entre navegadores

`localStorage` es por navegador, así que el lead de un visitante real no aparece
en el panel de otro navegador. En lugar de simular que no pasa nada, el botón
"Ver este registro en el Panel /admin" codifica el lead en el fragmento de la URL
(`/admin#lead=<base64url>`), permitiendo el traspaso real entre dispositivos sin
cuentas ni infraestructura. El admin detecta ese fragmento, importa el lead y
limpia la URL. La sincronización entre pestañas del mismo navegador es en vivo.

## Demo

- PIN del panel: `2580` (control de acceso de demostración, no seguridad real;
  mostrado en la propia pantalla de acceso). `/admin?demo=1` lo omite.
- El panel siembra 5 leads ficticios etiquetados `DEMO` la primera vez;
  "Restablecer Datos Demo" repone esos 5 y **conserva** los leads reales.
- "Exportar JSON" descarga todos los leads del navegador.
- Tracking demo: `APX-001` (Caracas/Casa), `APX-002` (Valencia/Comercio) y
  `APX-003` (Maracaibo/Industria). El botón "Simular Avance de Etapa (Modo Demo)"
  persiste el progreso en `apex_solar_tracking` y sincroniza entre pestañas.

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Limitaciones conocidas

- El contenido, precios, ahorros, irradiación y términos de Cashea son ficticios o de
  referencia para demostración (avisos en la UI y en el footer).
- La persistencia es local al navegador; la migración a KV/Supabase está
  preparada porque toda la capa de datos está aislada y con API asíncrona.
- No hay notificación push al negocio al recibir leads (siguiente paso).
