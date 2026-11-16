# Apex Solar — App de Captación de Leads

* **Author:** Belificador
* **Date:** 2026-11-16
* **Flujo:** egm-brainstorm → 7 revisores Goldfish (BRAINSTORM) → correcciones aceptadas por el autor

## Overview

Aplicación web Next.js 15 (App Router) con dos rutas conectadas por `localStorage`
(clave `apex_solar_leads`), sin backend, desplegable en Vercel:

1. **Landing pública** (`/`): narrativa comercial de alta demanda, hero educativo,
   secciones de proceso, FAQ, y cotizador interactivo de 4 pasos que registra leads
   con prioridad calculada automáticamente.
2. **Panel interno** (`/admin`): dashboard operativo con PIN de demostración, KPIs,
   filtros en tiempo real (ciudad, presupuesto, fecha, estado), tabla con cambio de
   estado instantáneo y drawer con 3 guiones de WhatsApp con deep-links `wa.me`.

Proyecto estrella de portafolio para la agencia **SA Studio**. Todo el texto visible
en español neutro profesional. Paleta: azul marino `#0F172A`, ámbar solar `#F59E0B`,
grises neutros y blanco.

## Analysis (hallazgos consolidados de los 7 revisores Goldfish)

Hallazgos críticos y su resolución:

1. **localStorage divide la app en mitades que nunca se comunican entre navegadores.**
   Resolución adoptada: el botón "Ver este registro en el Panel /admin" de la
   confirmación lleva el lead codificado en el fragmento de la URL
   (`/admin#lead=<base64url>`), funciona entre navegadores sin cuentas ni
   infraestructura. Además, sincronización en vivo entre pestañas del mismo
   navegador vía evento `storage`. El backend KV/Supabase queda documentado como
   camino de migración (no se implementa).
2. **"Restablecer Datos Demo" destruía leads reales.** Resolución: cada lead demo
   lleva `isDemo: true`; el reset solo purga demo y preserva capturas reales,
   con diálogo de confirmación explícito. Filas demo con badge visible "DEMO".
3. **Ambigüedades que bloqueaban la implementación.** Resolución: presupuesto
   guardado como enum con valor representativo = límite superior del rango;
   Pipeline USD = suma de límites superiores excluyendo Descartado; "Pendientes
   por Contactar" = leads con estado exacto `pending_review`; estados como claves
   ASCII con mapa de etiquetas; prioridad derivada al leer (no persistida) vía
   función pura `computePriority()`.
4. **Estructura monolítica descartada.** Resolución: componentes en
   `components/landing/` y `components/admin/`; landing como Server Component
   (solo el cotizador es `'use client'`); enums/umbrales/plantillas definidos una
   sola vez en `lib/`.
5. **Robustez.** Resolución: esquema con `schemaVersion`, acceso a localStorage
   exclusivamente vía `lib/leads.ts`, validador por registro, cuarentena de JSON
   corrupto, manejo de fallo de cuota con feedback visible, gate de hidratación
   `mounted`, seed idempotente.
6. **Credibilidad.** Resolución: slider de factura se persiste; guiones con
   deep-link `wa.me` + botón copiar; PIN demo mostrado en pantalla y `?demo=1`
   para saltarlo; tabla→tarjetas en móvil; export JSON; aviso de contenido
   ficticio en el footer.

## Goals vs. Non-Goals

* **In-Scope:** las dos rutas completas; cotizador de 4 pasos con validación por
  paso y borrador en `sessionStorage`; matriz de prioridad definida; panel con
  KPIs, filtros, tabla, drawer, guiones; datos demo (5 leads) etiquetados;
  export JSON; SEO/metadata de la landing; README caso de estudio.
* **Out-of-Scope:** backend real (KV/Supabase) — documentado como siguiente paso;
  notificación push al negocio al recibir leads; autenticación real (el PIN es
  una cortina de demo, no seguridad); i18n (solo español).

## Alternatives Weighed

* **Backend KV/Supabase desde el día 1** — rechazado por el autor: mantiene el
  requisito de cero configuración para desplegar; la capa `lib/leads.ts` con API
  async-shaped mantiene la migración contenida.
* **WebRTC para sincronizar navegadores** — rechazado: requiere servidor de
  señalización; estrictamente peor que el handoff por URL.
* **Slider informativo no persistido** — rechazado tras revisión: la factura
  mensual es el dato más predictivo; se persiste aunque no afecte prioridad.
* **Reset con borrado total** — rechazado tras revisión: destruía leads reales;
  se adopta purge solo-demo vía `isDemo`.

## Key Decisions & Staging for Next Steps

* Matriz de prioridad: **ALTA** = timeline inmediato ∧ presupuesto ≥ $7,000,
  o presupuesto > $15,000 en cualquier fecha; **BAJA** = "solo cotizando" ∧
  presupuesto < $3,000; **MEDIA** = resto. Derivada al leer, nunca persistida.
* Valor representativo de presupuesto = límite superior del rango seleccionado.
* Enumeraciones ASCII (`pending_review`, `contacted`, `visit_scheduled`,
  `discarded`; `under_3000`, `3000_7000`, `7000_15000`, `over_15000`;
  `immediate`, `one_to_three_months`, `just_quoting`) con mapas de etiquetas.
* PIN demo `2580` como constante en `lib/`, mostrado en pantalla; `?demo=1` lo salta.
* Siguiente paso documentado: migrar `lib/leads.ts` a KV/Supabase; añadir
  notificación al negocio; export CSV.
