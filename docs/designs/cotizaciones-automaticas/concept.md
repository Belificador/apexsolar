# Cotizaciones automáticas y control de stock — Concepto para revisión

* **Autor:** Belificador
* **Fecha:** 2026-11-16
* **Modo:** BRAINSTORM (lente de revisión, sin implementación)
* **Proyecto:** Apex Solar (Next.js 15, App Router, React 19, TypeScript, Tailwind v4)

## Problema actual

La aplicación funciona sin backend. Los leads viven en `localStorage`
(`apex_solar_leads`) y el panel `/admin` solo los ve en el mismo navegador. No hay
cotización: el operador responde a mano por WhatsApp con una estimación informal.

Se necesita:

1. Persistencia real y multiusuario de leads.
2. Una cotización que se genere sola a partir de la pre-evaluación y llegue al
   cliente por WhatsApp como PDF más un enlace público.
3. Un dashboard para mantener catálogo, precios, inventario y avisos de stock bajo.

## Usuarios y roles

- **Cliente final:** completa el formulario público de 4 pasos, recibe cotización y
  puede aceptarla desde un enlace sin crear cuenta.
- **Operador:** revisa leads, ve cotizaciones, registra movimientos de inventario y
  actualiza precios. Trabaja desde móvil en campo y desde escritorio en oficina.
- **Administrador:** gestiona usuarios, umbrales de stock y configuración del catálogo.

## Alcance propuesto

### 1. Persistencia

- Postgres gestionado en **Neon**.
- **Drizzle ORM** con migraciones versionadas.
- **Auth.js** para sesiones de operador/administrador (email magic link).
- Se conserva un modo demo sin base de datos para desplegar el portafolio sin
  credenciales, seleccionable por variable de entorno.

### 2. Motor de cotización

Entradas: tipo de inmueble, ciudad/zona, factura mensual, presupuesto declarado,
fecha deseada y nombre/contacto.

Salidas: potencia del sistema (kW), número y modelo de paneles, inversor, batería
opcional, estructura, mano de obra, subtotal, impuestos, total (rango ±15 %),
ahorro mensual estimado, retorno de inversión y ahorro a 25 años.

Supuestos:

- Catálogo de precios **demo configurable** desde el dashboard, marcado como
  estimación.
- Tarifa eléctrica y horas sol pico por zona en una tabla de configuración sembrada
  con valores de ejemplo.
- Cada cotización guarda un **snapshot inmutable** de entradas, versión del motor y
  versión del catálogo.
- Moneda USD y validez de 15 días, salvo corrección del autor.

### 3. Entrega

- PDF generado en servidor (`@react-pdf/renderer`) y almacenado con acceso privado.
- Enlace público firmado `/cotizacion/[token]` con expiración, sin login.
- Abstracción `WhatsAppProvider`: en producción usa Meta WhatsApp Cloud API con
  plantilla; en demo usa los enlaces `wa.me` actuales. No se asume que exista una
  cuenta de Meta Business verificada.
- Correo transaccional con el enlace (proveedor por definir).

### 4. Inventario y alertas

- Materiales: paneles, inversores, baterías, estructuras, cableado, protecciones.
- El stock se lleva por **movimientos** (entrada, salida por instalación, ajuste),
  no editando el número a mano.
- Cada material tiene **mínimo configurable** y el sistema avisa cuando queda por
  debajo. El aviso aparece en el dashboard y junto a la cotización del operador.
- Supuesto actual: el stock **no bloquea** la generación de la cotización; solo
  advierte. Si el material no alcanza, el operador decide.
- Se necesita una forma ágil de actualizar cantidades, pensada para móvil.

### 5. Dashboard operativo

- Lista y edición de materiales y precios con búsqueda.
- Registro rápido de movimientos y ajustes.
- Indicadores: materiales bajo mínimo, movimientos recientes, valor del inventario.
- Vista de cotizaciones con estado (borrador, enviada, vista, aceptada, expirada).

## Fuera de alcance en esta iteración

- Pagos, anticipos y financiamiento.
- Firma electrónica y contratos.
- Compras a proveedores y órdenes de compra.
- Multi-almacén y transferencias entre sucursales.
- Integración contable o ERP.
- Seguimiento automático por secuencias (24 h / 72 h) — se evalúa después.

## Restricciones

- Presupuesto de infraestructura: niveles gratuitos (Neon, Vercel) para la demo.
- Datos de precios y stock inventados y marcados como demo.
- No hay cuenta de Meta Business confirmada; el envío real puede quedar detrás de
  una bandera.
- El panel actual usa un PIN demo (`2580`); debe migrar a sesiones reales sin romper
  el modo demostración.

## Criterios de éxito

1. Un lead enviado desde la landing produce una cotización con PDF y enlace público
   sin intervención humana.
2. El operador actualiza stock en menos de tres pasos desde el móvil.
3. El dashboard muestra cualquier material bajo mínimo en la primera pantalla.
4. Cambiar un precio no altera cotizaciones ya emitidas.
5. El modo demo sigue funcionando sin base de datos ni credenciales.

## Riesgos que interesa revisar

- Coste y límites de Neon/Vercel en el nivel gratuito.
- Consistencia del stock al descontar instalaciones y ajustes concurrentes.
- Exactitud y responsabilidad de una cotización automática con datos demo.
- Complejidad de Auth.js frente a la alternativa de mantener el PIN.
- Migración de los datos existentes en `localStorage`.
- Carga de trabajo de mantener catálogo y precios a mano.
