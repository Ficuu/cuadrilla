# Estado del proyecto: rdxmotos

- **Repo del cliente:** `Ficuu/rdxmotos` (solo código, pruebas y configuración; ADR-007 de la cuadrilla).
- **Paso actual:** 4 — Sistema visual y desarrollo.
- **Especificación:** APROBADA v1.0 (2026-12-05).
- **Próximo punto de control:** 🔒 aprobación del pase a producción (paso 9).
- **Pendientes antes del despliegue:** P-18 (credenciales y datos de Correo Argentino), P-19 (migración del catálogo), P-20 (logo vectorial), P-21 (requisitos legales), P-24 (dominio, imágenes, backups).

## Documentos

| Documento | Estado |
|-----------|--------|
| `especificacion.md` | APROBADO v1.0 |
| `referencia-visual.md` | BORRADOR |
| `diseno.md` | BORRADOR |
| `qa.md` | BORRADOR v0.2 (con dictamen) |
| `reportes/pruebas.md` | BORRADOR v0.1 |
| `plan.md` | BORRADOR (vigente) |
| `decisiones.md` | ADR-001 a ADR-008 en PROPUESTA |

## Tareas

| # | Tarea | Estado |
|---|-------|--------|
| Esquema de base de datos y migración inicial | — | Hecha (PR #1 del repo del cliente) |
| T-01 | Base del proyecto | Hecha (PR #2 del repo del cliente) |
| T-02 | Tokens y componentes base | Hecha (PR #3 y #4 del repo del cliente); `diseno.md` en BORRADOR |
| T-03 | Motor de precios y promociones con tests | Hecha (PR #2) |
| T-04 | Máquina de estados, creación de pedido, stock, vencimiento | Hecha (PR #2); la cancelación periódica corre cada 10 min desde PR #3 |
| T-05 | Auth de admin, sesión, rate limit, cabeceras | Hecha (PR #3). La duración de la sesión (12 h) es una constante del código, no un valor editable |
| T-06 | Cliente de Correo Argentino | Pendiente: requiere habilitar el host del ambiente de test y las credenciales (P-18) |
| T-07 | Tienda pública | Hecha (PR #5 del repo del cliente): F-01 a F-07, F-14 y F-15. El envío a sucursal (F-04) está oculto en el checkout hasta tener el listado de sucursales (T-06). El seguimiento muestra "Sin seguimiento disponible" mientras no haya eventos de Correo |
| T-08 | Panel | Hecha en lo que no depende de Correo (PR #3): F-08 a F-11 y F-13 completos (la tienda oculta los tags fuera de vigencia desde PR #5); F-12 solo con despacho manual (número de seguimiento cargado a mano), link de seguimiento y WhatsApp. Faltan alta por API, etiqueta, tracking y cancelación en Correo (T-06) |
| T-09 | Criterios de aceptación, checklist y dictamen | Hecha: `qa.md` BORRADOR v0.2. Dictamen: 13 funcionalidades cumplen (F-04 sin CA-04-03 y F-07 sin la parte de CA-07-04 con la API caída, ambos bloqueados); F-08 no cumple por CA-08-03 (QA-5); F-12 bloqueada. Inconsistencia 1 verificada |
| Suite E2E | Pruebas en navegador de `qa.md` (sección 3) | Hecha (PR #7 y #8 del repo del cliente): 76 pruebas con Playwright contra el build de producción. Encontraron 8 fallas, corregidas en el PR #7. Reporte: `reportes/pruebas.md` |
| T-10 a T-12 | Ver `plan.md` | Pendientes. T-10 sigue bloqueada por T-06 y P-18 |

## Historial
- 2026-12-05: relevamiento de la tienda actual, especificación v0.1, referencia visual y plan de archivos (escritos en el repo del cliente).
- 2026-12-05: P-02 respondida (efectivo solo con retiro en el local); especificación v0.2.
- 2026-12-05: P-09, P-27 y P-28 respondidas; especificación v0.3. Documentación movida al repo de la cuadrilla y borrada del repo del cliente (ADR-007).
- 2026-12-05: P-29 y P-30 respondidas; especificación v0.4. Historial del repo del cliente reemplazado por un commit vacío.
- 2026-12-05: P-31 respondida; especificación v0.5.
- 2026-12-05: P-01, P-03, P-04 y P-05 respondidas; especificación v0.6. Esquema de Prisma y migración inicial creados, verificados y mergeados en el repo del cliente.
- 2026-12-05: P-32 respondida (48 h). Especificación APROBADA v1.0. Decisiones del proyecto registradas (ADR-001 a ADR-008). Arranca el desarrollo.
- 2026-12-05: T-01, T-03 y T-04 terminadas: base Next.js + Docker de desarrollo, motor de precios y lógica de pedidos; 65 tests (52 unitarios, 13 de integración) en verde. Mergeado en `main` del repo del cliente.
- 2026-12-05: T-02, T-05 y T-08 (sin la parte de Correo) terminadas: identidad visual, login y sesión del panel, y panel completo de pedidos, catálogo, tags, promociones, carrusel, páginas, suscriptores y configuración. Despacho manual con número de seguimiento. Ajuste de contraste del rojo del botón y de los bordes (ver `diseno.md`). 117 tests (102 unitarios, 15 de integración) en verde; recorrido en Chromium sin errores. Mergeado en `main` del repo del cliente (PR #3 y #4).
- 2026-12-05: T-07 terminada: tienda pública con home, listados, búsqueda, ficha, carrito recalculado en el servidor, checkout, página del pedido, seguimiento por número y email, páginas de contenido, contacto, sitemap y robots. La configuración suma beneficios de la home y ciudad. 138 tests (120 unitarios, 18 de integración) en verde; recorrido de compra en Chromium (escritorio y celular) sin errores y sin datos personales en el pedido ni en el seguimiento. Mergeado en `main` del repo del cliente (PR #5).
- 2026-12-05: T-09 (criterios) terminada: `qa.md` (BORRADOR) con criterios verificables por funcionalidad, checklist de calidad, casos para el tester, inconsistencias y preguntas. La revisión encontró que la ficha y el carrito mostraban el descuento por medio de pago, contra P-31; corregido y mergeado en el repo del cliente (PR #6). Sin dictámenes hasta tener el reporte del tester; F-12 bloqueada por T-06 y P-18.
- 2026-12-06: suite end-to-end del tester: 76 pruebas con Playwright contra el build de producción. Cubren E2E-01 a E2E-12, accesibilidad con axe, responsive y cabeceras de seguridad.
  - Las pruebas encontraron 8 fallas, corregidas y mergeadas (PR #7): resumen del checkout desfasado al cambiar el medio de pago, cookie que el logout no borraba, búsqueda por teléfono, contraste del botón de WhatsApp y de los tags por defecto, desborde del detalle del pedido a 360 px, cabeceras del login y slug obligatorio en páginas.
  - Más pruebas del panel en el PR #8.
  - Reporte en `reportes/pruebas.md`.
  - Dictamen de QA en `qa.md` v0.2: 13 cumplen, F-08 no cumple (expiración de sesión fija, QA-5) y F-12 bloqueada.
