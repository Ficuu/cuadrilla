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
| `plan.md` | BORRADOR (vigente) |
| `decisiones.md` | ADR-001 a ADR-008 en PROPUESTA |

## Tareas

| # | Tarea | Estado |
|---|-------|--------|
| Esquema de base de datos y migración inicial | — | Hecha (PR #1 del repo del cliente) |
| T-01 | Base del proyecto | Hecha (PR #2 del repo del cliente) |
| T-02 | Tokens y componentes base | Pendiente |
| T-03 | Motor de precios y promociones con tests | Hecha (PR #2) |
| T-04 | Máquina de estados, creación de pedido, stock, vencimiento | Hecha (PR #2); falta programar la tarea periódica de vencimiento (con el panel, T-08) |
| T-05 a T-12 | Ver `plan.md` | Pendientes |

## Historial
- 2026-12-05: relevamiento de la tienda actual, especificación v0.1, referencia visual y plan de archivos (escritos en el repo del cliente).
- 2026-12-05: P-02 respondida (efectivo solo con retiro en el local); especificación v0.2.
- 2026-12-05: P-09, P-27 y P-28 respondidas; especificación v0.3. Documentación movida al repo de la cuadrilla y borrada del repo del cliente (ADR-007).
- 2026-12-05: P-29 y P-30 respondidas; especificación v0.4. Historial del repo del cliente reemplazado por un commit vacío.
- 2026-12-05: P-31 respondida; especificación v0.5.
- 2026-12-05: P-01, P-03, P-04 y P-05 respondidas; especificación v0.6. Esquema de Prisma y migración inicial creados, verificados y mergeados en el repo del cliente.
- 2026-12-05: P-32 respondida (48 h). Especificación APROBADA v1.0. Decisiones del proyecto registradas (ADR-001 a ADR-008). Arranca el desarrollo.
- 2026-12-05: T-01, T-03 y T-04 terminadas: base Next.js + Docker de desarrollo, motor de precios y lógica de pedidos; 65 tests (52 unitarios, 13 de integración) en verde. Mergeado en `main` del repo del cliente.
