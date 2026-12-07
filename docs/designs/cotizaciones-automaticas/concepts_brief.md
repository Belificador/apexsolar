# Cotizaciones automáticas y control de stock

* **Author:** Belificador
* **Date:** 2026-11-16
* **Flujo:** egm-brainstorm → 7 revisores Goldfish (BRAINSTORM) → síntesis
* **Estado:** brief para confirmación del autor antes de egm-draft

## Overview

Apex Solar pasa de una demo con `localStorage` a una aplicación con backend real
para tres flujos conectados:

1. **Cotización automática:** el cliente completa la pre-evaluación y recibe una
   pre-cotización estimada (no vinculante) con desglose, ahorro proyectado y un
   enlace público que puede abrir y descargar sin crear cuenta.
2. **Catálogo y stock:** el operador mantiene precios y existencias desde un
   dashboard móvil, con movimientos auditados y avisos cuando un material cae por
   debajo de su mínimo.
3. **Panel operativo:** leads, cotizaciones, materiales y alertas en un solo lugar,
   con sesiones reales en lugar del PIN demo.

Stack elegido por el autor: **Neon (Postgres) + Drizzle + Auth.js** en Next.js 15,
con WhatsApp detrás de una abstracción y Cloud API real cuando exista cuenta
verificada de Meta.

El principio que ordena el diseño: **la cotización es un snapshot inmutable; el PDF
y el enlace son vistas de ese snapshot, no artefactos que se guardan y se corrompen.**

## Analysis

Los siete revisores coincidieron en un punto: el concepto original metía tres
productos (cotizador, inventario, modo demo) en un solo criterio de aceptación y
dejaba contradicciones que habrían aparecido como bugs en producción.

### Contradicción central: demo sin base de datos vs enlace público durable

Cuatro lentes marcaron lo mismo como bloqueante. Un servidor sin base de datos no
puede resolver `/cotizacion/[token]` ni conservar un PDF; un `localStorage` no es
compartible entre dispositivos. Mantener dos pilas de persistencia duplica auth,
entrega y pruebas, y crea un modo "demo" que puede escribir datos reales si una
variable de entorno falta.

**Resolución adoptada:** una sola pila. El despliegue demo usa una **base de datos
demo sembrada y reiniciable**, con PIN y datos marcados como demo; producción usa
Auth.js y datos reales. La selección de modo es de **build/despliegue**, no un
`if (demo)` dentro del dominio, y falla cerrado si faltan variables. Se descarta el
modo "sin credenciales".

### El PDF no se almacena

El PDF se **regenera bajo demanda desde el snapshot inmutable** y se sirve con caché
corta. No hay bucket, no hay ciclo de vida de archivos, no hay bytea en Postgres.
"Descargar PDF" es una acción del enlace público; el enlace es la fuente de verdad.
Esto elimina el bloqueo de almacenamiento en el nivel gratuito y evita depender de
la carga de medios de WhatsApp.

### Entrega: el enlace es el canal, WhatsApp es un empujón

`wa.me` no puede adjuntar PDFs y la Cloud API exige cuenta verificada, plantilla
aprobada y costo por mensaje. Por eso:

- Al enviar el formulario, la pantalla de confirmación muestra el enlace público de
  inmediato. El cliente lo tiene sin intervención humana.
- WhatsApp y correo transportan **el enlace**, nunca el archivo.
- El envío automático por Cloud API queda detrás de una bandera y de un tope diario;
  el fallback es el `wa.me` actual con mensaje prellenado.
- Cada intento de entrega se registra con clave de idempotencia y estado; un fallo
  de envío nunca pierde el lead.

### Inmutabilidad de verdad

Guardar "versión del catálogo" no basta si los precios se editan en el mismo registro.
Cada cotización persiste el **resultado completo**: líneas con precio unitario,
impuestos, totales, rango, supuestos, zona resuelta, versión del motor y versión del
libro de precios. Los precios se versionan en libros inmutables publicados; nunca se
recalcula una cotización emitida. Una corrección crea una revisión que reemplaza a la
anterior, sin sobrescribirla.

### Entradas reales, no las que el formulario no puede dar

El formulario actual guarda ciudad como texto libre, la factura se recorta en
"$1,000 o más" y el presupuesto es un rango. El motor necesita una zona controlada,
una factura numérica sin tope y un presupuesto tratado como **guardrail comercial**,
no como dato de dimensionamiento. El dimensionamiento sale del consumo y de las horas
sol pico; si el sistema excede el presupuesto declarado, la cotización lo advierte en
lugar de encoger el sistema en silencio. Se ofrecen **paquetes paramétricos** (por
ejemplo 3, 5 y 10 kW) en vez de fingir un catálogo de modelos con reglas de
compatibilidad que los datos no sostienen.

### Stock: ledger, no contador

El stock se lleva con **movimientos append-only** (entrada, salida, ajuste, reverso)
con clave de idempotencia, actor, referencia opcional a cotización y costo unitario.
El saldo es una proyección actualizada en la misma transacción, con bloqueo por
material para evitar dobles descuentos entre operadores. Se permite saldo negativo
solo como ajuste explícito y visible.

Los avisos de stock bajo se **calculan al leer** (no con un cron): cada material tiene
un mínimo configurable; el dashboard muestra los que están por debajo y la cotización
del operador advierte si el sistema propuesto usa materiales bajo mínimo. El stock
**no bloquea** la cotización; el operador decide.

En esta iteración no existe entidad de instalación: las salidas son manuales con nota
y referencia opcional a la cotización. Programación, contratos y consumo automático
quedan fuera.

### Seguridad y abuso

El formulario público dispara escrituras, cálculo y generación de documentos. Sin
controles, un bot multiplica todo. Requisitos: honeypot y validación temporal,
límite por IP y por teléfono normalizado, tope diario de cotizaciones, clave de
idempotencia en el envío, y separación entre "lead guardado" y "cotización generada".
El enlace público usa token aleatorio opaco de 256 bits guardado como hash, con
expiración, revocación, `noindex` y `Referrer-Policy: no-referrer`. Aceptar es un
POST con confirmación (nombre y últimos 4 dígitos del WhatsApp), idempotente, que
notifica al operador; se etiqueta como **pre-cotización estimada, no vinculante**.

Auth.js se limita a correos permitidos (sin registro abierto), usa magic link con un
proveedor concreto (Resend, nivel gratuito) y dominio verificado. El PIN y
`?demo=1` solo existen en el despliegue demo; se eliminan de producción.

### Límites de infraestructura

Neon gratuito: ~0.5 GB y pocas horas de cómputo, con auto-suspensión. Se usa el
driver serverless/HTTP, sin keep-alive ni polling, y los cálculos de alertas y
expiración se hacen al leer. La primera petición tras suspensión paga despertar; se
asume como coste conocido. El PDF se genera después de cerrar la lectura de base de
datos para no retener conexiones. Migraciones y build se ejecutan fuera de la
invocación.

### Observabilidad y auditoría

Cada envío genera un `trace_id` que viaja por lead, cotización, documento e intentos
de entrega y se muestra al operador. Se registran eventos estructurados
(`quote.generated`, `pdf.failed`, `delivery.failed`, `stock.movement_rejected`,
`token.expired`, `auth.denied`) y se guardan auditorías de cambios de precio,
umbrales y aceptación. Un `/api/health` protegido informa modo, migración aplicada y
último trabajo exitoso. El dashboard permite reenviar, revocar enlaces y corregir
stock sin SQL.

### Dominios y propiedad de escritura

| Dominio | Posee | Único escritor |
| --- | --- | --- |
| Leads | Datos de contacto, origen, estado comercial del lead | Módulo leads |
| Cotizaciones | Snapshots, líneas, tokens, aceptaciones, eventos | Módulo cotizaciones |
| Catálogo | Materiales, atributos técnicos, libros de precios, zonas | Módulo catálogo |
| Inventario | Movimientos y saldo proyectado | Módulo inventario |
| Identidad | Usuarios, roles, sesiones | Auth.js |
| Entrega | Intentos de WhatsApp/correo (adaptadores) | Adaptador de entrega |

Regla: un solo escritor por agregado; la entrega no cambia el estado de la
cotización; el catálogo nunca se importa desde componentes.

## Goals vs. Non-Goals

**In-Scope Goals**

1. Persistir leads, catálogo, stock y cotizaciones en Neon con Drizzle.
2. Generar automáticamente una pre-cotización con snapshot completo al enviar el
   formulario, aunque la generación de PDF o el envío fallen.
3. Publicar un enlace opaco con expiración que renderice la cotización y permita
   descargar el PDF bajo demanda.
4. Registrar aceptación confirmada y notificar al operador.
5. Mantener materiales y precios desde un dashboard con búsqueda y edición rápida.
6. Registrar movimientos de stock con idempotencia y mostrar saldo y valor.
7. Avisar en el dashboard cuando un material esté por debajo de su mínimo
   (comparación estricta `<`) y repetir el aviso junto a la cotización.
8. Mantener un despliegue demo con datos sembrados, PIN y reinicio, sin credenciales
   reales, seleccionado en build.
9. Importar una vez los leads existentes desde el JSON exportado, sin doble carga.

**Out-of-Scope Non-Goals**

- Pagos, anticipos, financiamiento y firma electrónica.
- Contratos y propuestas legalmente vinculantes.
- Órdenes de compra, proveedores y multi-almacén.
- Programación de instalaciones y descuento automático por instalación.
- Secuencias automáticas de seguimiento (24 h / 72 h).
- Catálogo de modelos con reglas de compatibilidad técnica.
- Sincronización bidireccional con `localStorage` o handoff por URL en producción.

## Alternatives Weighed

- **Supabase (Auth + Storage + Realtime):** descartado por el autor frente a
  Neon + Drizzle + Auth.js.
- **Modo demo sin base de datos:** descartado. No puede servir enlaces durables;
  duplica persistencia, auth y entrega, y falla abierto si falta una variable.
- **Guardar PDFs en blob o en Postgres:** descartado por el nivel gratuito, el ciclo
  de vida y la contradicción con el enlace público. Se regenera desde el snapshot.
- **Enviar el PDF por WhatsApp Cloud API en v1:** aplazado. Requiere cuenta
  verificada, plantilla aprobada y carga de medios; el enlace es suficiente.
- **Auto-enviar la cotización al cliente sin revisión:** descartado. Se genera y se
  muestra el enlace en la confirmación; el operador puede reenviar por WhatsApp.
- **Reservar stock al cotizar:** descartado en v1. Añade ciclo de vida de reservas
  sin entidad de instalación; el stock solo advierte.
- **Catálogo completo de modelos y compatibilidad:** descartado por precisión falsa.
  Se usan paquetes paramétricos y el operador elige modelos tras la visita.
- **Ciudad como texto libre:** descartado para el motor. Selector de zona controlado
  con zona por defecto y aviso de ciudad no reconocida.
- **Conservar el PIN en producción:** descartado. Es un bypass del lado del cliente.
- **Correo como canal primario:** aplazado. El enlace en pantalla y `wa.me` cubren
  la demo; Resend se usa para magic links y como canal opcional.

## Key Decisions & Staging for Next Steps

### Decisiones cerradas

- Neon + Drizzle + Auth.js; una sola pila, dos despliegues (demo y producción).
- Cotización = snapshot inmutable con líneas resueltas, impuestos, totales y
  supuestos; nunca se recalcula al leer.
- PDF bajo demanda; enlace opaco con hash en base de datos.
- Enlace como canal canónico; WhatsApp transporta el enlace.
- Stock por movimientos con saldo proyectado; aviso por mínimo; no bloquea.
- Paquetes paramétricos de sistema; presupuesto como guardrail.
- Zona controlada; factura numérica sin tope.
- Precios demo configurables y versionados; datos demo marcados y reiniciables.

### Decisiones pendientes para el autor

1. **Moneda:** se propone MXN con centavos enteros e IVA 16 % configurable, para
   coherencia con el mercado mexicano. La app hoy etiqueta USD; cambiarlo toca la
   landing y el panel.
2. **Alcance del dashboard de stock en la primera entrega:** ¿materiales y
   movimientos, o también valor de inventario y exportación CSV?
3. **Revisión antes de enviar:** se propone que el enlace aparezca al cliente al
   confirmar y que el operador solo reenvíe. ¿Se acepta, o el operador debe aprobar
   antes de que el cliente vea el número?

### Fases de implementación

| Fase | Entrega | Puerta de salida |
| --- | --- | --- |
| 0 | Decisiones + spike de dependencias (Drizzle, Neon driver, Auth.js, PDF con React 19) | Build y un PDF de prueba en el runtime elegido |
| 1 | Esquema, migraciones, repositorios, import del JSON existente, modo demo/producción | Contrato de repositorio pasa en ambos adaptadores; fixture v1 migra sin pérdida |
| 2 | Motor puro + snapshot + pruebas doradas | Mismos insumos producen el mismo snapshot; precio editado no altera cotización emitida |
| 3 | Página pública, token, PDF bajo demanda, aceptación confirmada | Enlace expira y se revoca; aceptación repetida no duplica; PDF idéntico al snapshot |
| 4 | Catálogo, stock por movimientos, saldo, avisos de mínimo | Dos ajustes concurrentes no pierden stock; retry idempotente; aviso aparece bajo el mínimo |
| 5 | Auth real, entrega por WhatsApp/correo con topes, observabilidad | PIN deshabilitado en producción; fallo de envío visible y reintentable; `trace_id` localizable |

### Criterios de éxito medibles

1. Enviar el formulario crea un lead y una cotización con enlace público en menos de
   10 s en caliente, sin intervención humana.
2. Desde el dashboard móvil, un ajuste de stock se completa en una sola pantalla con
   máximo tres interacciones y queda auditado.
3. Un material con saldo menor que su mínimo aparece en el bloque de alertas del
   dashboard y junto a la cotización que lo usa.
4. Editar o publicar un precio no cambia ninguna cotización ya emitida.
5. El despliegue demo funciona con base sembrada y PIN, sin claves de Meta ni de
   correo, y se reinicia sin tocar datos de producción.
6. Un envío duplicado (doble clic, reintento) produce un solo lead, una sola
   cotización y un solo mensaje.
