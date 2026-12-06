# Reporte de pruebas: rdxmotos

> **Estado:** BORRADOR
> <!-- BORRADOR / APROBADO. Solo un humano puede cambiarlo a APROBADO. -->
>
> **Versión:** 0.1 · **Autor:** Tester · **Fecha:** 2026-12-06
> **Base:** `qa.md` v0.1 (BORRADOR), sección 3 "Casos para el tester". Repo del cliente en `main` @ `c86e9d1` (PRs #7 y #8 mergeados).

## 1. Resumen

| Suite | Pruebas | Resultado |
|-------|---------|-----------|
| Unitarias (Vitest) | 120 | 120 pasan |
| Integración contra PostgreSQL (Vitest) | 18 | 18 pasan |
| End-to-end (Playwright, Chromium) | 76 | 76 pasan, sin reintentos (las primeras 71, en dos corridas seguidas) |
| `npm run check` (tipos) y `npm run lint` | — | Sin errores |

- Las pruebas encontraron **8 fallas** (sección 4). Las 8 se corrigieron en el PR #7 del repo del cliente y la suite completa se volvió a correr después (regresión).
- Quedan **10 observaciones** que no son fallas (sección 5) y casos sin cubrir o bloqueados (sección 7).
- El tester no emite dictamen de cumplimiento: eso lo hace QA en `qa.md`, sección 6.

## 2. Entorno

- **Software:**
  - Node 22.23 y Next.js 16.5 con `output: "standalone"`. Las pruebas corren contra el build de producción (`node .next/standalone/server.js`, `NODE_ENV=production`), no contra el modo desarrollo.
  - PostgreSQL 16.15 local, con tres bases: desarrollo, integración (`DATABASE_URL_TEST`) y end-to-end (`DATABASE_URL_E2E`).
  - Playwright 1.63 con Chromium (escritorio, 1366 × 900, `es-AR`, zona horaria `America/Argentina/Buenos_Aires`).
  - `@axe-core/playwright` 4.14 para accesibilidad.
- **Datos:**
  - Antes de cada prueba la base end-to-end se vacía y se cargan los mismos datos de referencia (`e2e/support/data.ts`).
  - Los datos coinciden con los de `qa.md`: casco de $89.990 con Negro M (3) / Negro L (0) / Rojo L (1) en 2x1, envío $9.000, umbral $150.000, transferencia 10 %, efectivo 15 %, plazo 48 h y retiro con dirección. Hay además otro casco con precio anterior, guantes con precio propio por talle, un producto sin stock, uno inactivo, una promoción vencida, una categoría oculta, un slide y una página publicada y otra sin publicar.
  - Datos ficticios, sin datos de clientes ni credenciales reales.
- **Aislamiento:** cada prueba usa su propia IP (`X-Forwarded-For`) para no compartir los límites de intentos, que viven en memoria del proceso. Las pruebas corren de a una (comparten la base).
- **Sin credenciales de Correo Argentino.** Es el escenario de CA-12-07.
- **Cómo correrla** (también en el encabezado de `playwright.config.ts`):
  1. `DATABASE_URL=$DATABASE_URL_E2E npx prisma migrate deploy`
  2. `npm run build`
  3. `DATABASE_URL_E2E=... npm run test:e2e`

## 3. Suite end-to-end

| Archivo | Pruebas | Qué cubre |
|---------|---------|-----------|
| `catalogo.spec.ts` | 11 | Home, menú, listados, búsqueda, inactivos, sin stock, precio anterior, tags, promoción vencida, solo precio de lista |
| `ficha-carrito.spec.ts` | 9 | Color y talle, stock máximo, precio propio, líneas por combinación, carrito alterado en `localStorage`, 2x1, sin descuentos por medio de pago |
| `checkout.spec.ts` | 12 | Compras de punta a punta, errores de campos, stock que baja antes de confirmar, sin tarjetas ni terceros, opciones según configuración, página del pedido |
| `seguimiento.spec.ts` | 6 | Link público, búsqueda por número + email, 404, sin datos personales, retiro, cancelado |
| `panel-acceso.spec.ts` | 6 | Rutas sin sesión, login, cookie, `next` externo, bloqueo por intentos, logout |
| `panel-pedidos.spec.ts` | 6 | Flujo completo de un pedido con envío, búsqueda y filtros, cancelación, efectivo, falta de stock al confirmar el pago |
| `panel-catalogo.spec.ts` | 5 | Categoría, tag, producto, variantes, imágenes y su reflejo en la tienda; marcas; páginas |
| `panel-contenido.spec.ts` | 5 | Edición, ocultamiento y baja de productos; edición y despublicación de páginas; carrusel; acción del panel con la sesión vencida |
| `newsletter-config.spec.ts` | 6 | Newsletter y CSV, validaciones de configuración, cambios que no tocan pedidos viejos, límite de pedidos |
| `calidad.spec.ts` | 10 | axe en 12 pantallas de la tienda y 11 del panel, teclado, responsive, cabeceras, robots/noindex, secretos en lo servido |

Mapa de casos de `qa.md` a pruebas:
- **E2E-01:** `checkout`, "domicilio + transferencia, de la ficha a la página del pedido".
- **E2E-02:** `checkout`, "el efectivo fija el retiro en el local…".
- **E2E-03:** `checkout`, "errores junto a cada campo…".
- **E2E-04:** `ficha-carrito`, las dos pruebas de "carrito" sobre `localStorage`.
- **E2E-05:** `seguimiento`, las 6 pruebas.
- **E2E-06:** `catalogo`, "ficha y tarjetas sin descuento por medio de pago"; `ficha-carrito`, "el carrito no muestra descuentos…"; `checkout`, "cambiar el medio de pago recalcula el resumen".
- **E2E-07:** `panel-acceso`, las 6 pruebas, y `panel-contenido`, "con la sesión vencida, una acción del panel no cambia nada…".
- **E2E-08:** `panel-pedidos`, las 6 pruebas.
- **E2E-09:** `panel-catalogo`, las 5 pruebas, y `panel-contenido`, las 4 de productos, páginas y carrusel.
- **E2E-10:** `newsletter-config`, "alta, email inválido, duplicado…".
- **E2E-11:** `newsletter-config`, las 4 pruebas de "configuración".
- **E2E-12:** `newsletter-config`, "el 11.º pedido en 10 minutos…".
- **A11Y-01, RESP-01 y SEC-01:** `calidad`.

En el repo del cliente los nombres de las pruebas no llevan IDs de criterios (ADR-007). Este mapa y la sección 6 son la trazabilidad.

## 4. Fallas encontradas

Todas en el entorno de la sección 2. "Corregida" significa corregida en el PR #7 (commit `a92eb99`) y verificada por la prueba que la encontró y por la suite completa.

### Falla 1: el resumen del checkout mezcla el medio de pago nuevo con los montos anteriores
- **Severidad:** media. Muestra un total que no corresponde a lo elegido, y el comprador podía confirmar en ese momento. El pedido igual se calculaba bien en el servidor.
- **Pasos:**
  1. Guantes M ×2 en el carrito.
  2. En `/checkout`, completar los datos y elegir "Efectivo".
  3. Leer el resumen apenas cambia la opción.
- **Esperado:** "Descuento por efectivo (15%) −$4.500,00 · Envío Gratis · Total $25.500,00", o el botón deshabilitado mientras se recalcula.
- **Obtenido:** "Descuento por efectivo (10%) −$3.000,00 · Envío $9.000,00 · Total $36.000,00". La etiqueta era nueva y los montos, de la cotización anterior. Durante la espera de 250 ms antes de cotizar, "Confirmar pedido" seguía habilitado.
- **Evidencia:** prueba "el efectivo fija el retiro en el local…" (`checkout.spec.ts`).
- **Corrección:** mientras la cotización no corresponde a la selección actual, el botón queda deshabilitado, y la etiqueta del descuento sale de la última cotización.
- **Estado:** corregida.

### Falla 2: el logout no borra la cookie de sesión del navegador
- **Severidad:** baja. La sesión se invalidaba en la base, así que la cookie que quedaba no daba acceso (CA-08-04 se cumplía). Pero quedaba guardada hasta vencer.
- **Pasos:**
  1. Ingresar al panel.
  2. Tocar "Salir".
  3. Mirar las cookies del navegador.
- **Esperado:** `__Host-rdx_session` borrada.
- **Obtenido:** la cookie seguía presente. El borrado no repetía `Secure` y `Path=/`, y el navegador rechaza cualquier cambio a una cookie `__Host-` sin esos atributos.
- **Evidencia:** prueba "después del logout, la cookie anterior no da acceso" (`panel-acceso.spec.ts`).
- **Estado:** corregida.

### Falla 3: la búsqueda de pedidos por teléfono falla con espacios o guiones (CA-11-01)
- **Severidad:** media. Impide encontrar pedidos por teléfono en el caso normal.
- **Pasos:**
  1. Crear un pedido con teléfono "11 4444-9999".
  2. En `/admin/pedidos`, buscar "4444-9999" o "1144449999".
- **Esperado:** aparece el pedido.
- **Obtenido:** sin resultados. La búsqueda quitaba los separadores del texto buscado pero los comparaba contra el teléfono tal como se guardó.
- **Evidencia:** prueba "el listado filtra por estado y busca por…" (`panel-pedidos.spec.ts`).
- **Corrección:** se compara solo por dígitos del lado de la base.
- **Estado:** corregida.

### Falla 4: el contraste del botón de WhatsApp es 2,3:1 (accesibilidad)
- **Severidad:** media, contra el objetivo WCAG 2.1 AA propuesto (QA-4).
- **Pasos:** analizar con axe `/contacto` o la página de un pedido.
- **Esperado:** texto con contraste de al menos 4,5:1.
- **Obtenido:** blanco sobre `#4dc247`, 2,3:1. Regla `color-contrast`, impacto "serious".
- **Corrección:** `--color-whatsapp` pasa a `#15803d` (5,0:1). El botón flotante usa la misma variable.
- **Estado:** corregida. Ver la observación 5.

### Falla 5: los colores por defecto de un tag nuevo no cumplen el contraste
- **Severidad:** baja. El panel ya avisa del contraste bajo, pero el valor inicial de un tag nuevo lo incumplía.
- **Pasos:** analizar con axe `/admin/tags`, con la vista previa del formulario "Nuevo tag".
- **Obtenido:** blanco sobre `#ff0000`, 4,0:1.
- **Corrección:** el fondo por defecto pasa a `#cc0000` (5,9:1), el rojo de los datos de ejemplo.
- **Estado:** corregida.

### Falla 6: el detalle del pedido del panel desborda a 360 px (responsive)
- **Severidad:** media en celular. Toda la página se desplazaba de costado.
- **Pasos:** a 360 px de ancho, abrir `/admin/pedidos/<id>`.
- **Esperado:** sin scroll horizontal. La tabla de productos se desplaza dentro de su contenedor.
- **Obtenido:** documento de 564 px de ancho. La grilla de una columna usaba `1fr`, que crece hasta el ancho mínimo de la tabla.
- **Evidencia:** prueba "sin scroll horizontal a 360 px" (`calidad.spec.ts`), con captura adjunta en el reporte de Playwright.
- **Corrección:** las columnas pasan a `minmax(0, 1fr)`.
- **Estado:** corregida.

### Falla 7: `/admin/login` no envía `X-Robots-Tag` ni `Cache-Control: no-store`
- **Severidad:** baja. La página ya tenía `<meta name="robots" content="noindex">`.
- **Pasos:** `GET /admin/login` y mirar las cabeceras.
- **Obtenido:** las cabeceras estaban en todo `/admin` menos en el login.
- **Estado:** corregida.

### Falla 8: crear una página exige el slug, a diferencia del resto del panel
- **Severidad:** baja (usabilidad).
- **Pasos:** en `/admin/paginas/nueva`, completar título y contenido, dejar el slug vacío y tocar "Crear página".
- **Esperado:** como en categorías, marcas y productos, el slug se arma con el título.
- **Obtenido:** "Revisá los campos marcados" con "Solo minúsculas, números y guiones" en el slug.
- **Estado:** corregida (el slug es opcional y se arma con el título).

## 5. Observaciones (no son fallas)

1. **Variantes:** al crear variantes, el aviso "Se crearon N variantes" queda dentro de la sección "Agregar colores y talles", que se pliega sola cuando el producto pasa a tener más de una variante. La tabla sí muestra las variantes nuevas. Mejora de usabilidad sugerida para frontend.
2. **Límite de pedidos (CA-04-11):** cuenta solo los intentos con datos válidos. Corregir un campo no consume intentos, como dice el criterio. La prueba crea 10 pedidos reales y el 11.º se rechaza.
3. **Límites en memoria:** los límites de intentos viven en la memoria del proceso. Se reinician con cada despliegue y no se comparten entre réplicas. Con una sola instancia en el VPS es aceptable; anotarlo para la auditoría de seguridad.
4. **IP del cliente:** `clientIp` toma la primera IP de `X-Forwarded-For`. Detrás de Caddy es confiable solo si Caddy reemplaza esa cabecera en vez de agregarle la IP que manda el cliente. A verificar en la configuración de despliegue (auditoría de seguridad y devops).
5. **Color de WhatsApp:** el cambio de la falla 4 también oscurece el botón flotante. Que diseño confirme el tono (`diseno.md`).
6. **Footer:** sigue mostrando "(10% OFF)" y "(15% OFF)". Es la inconsistencia 7 de `qa.md`, pendiente de QA-1. No se probó como falla.
7. **Navegadores:** solo se probó Chromium de escritorio. No se probaron Firefox, Safari en iOS ni Chrome en Android, que el checklist propone (QA-4).
8. **Anchos:** se probaron 360, 768 y 1366 px. No se probaron 390, 1024 ni 1920 px ni zonas táctiles de 44 px.
9. **Cookie `Secure`:** en las pruebas la cookie viaja por `http://localhost`, que el navegador trata como contexto seguro. En producción depende del HTTPS de Caddy.
10. **Rendimiento:** no se midió (Lighthouse y LCP del checklist, propuesta en QA-4).

## 6. Cobertura por criterio

Referencias:
- **E2E:** pasa en la suite de este reporte.
- **U / I:** cubierto por tests unitarios o de integración existentes que pasan.
- **Parcial:** verificado solo en parte; la nota dice qué falta.
- **M:** requiere revisión manual; no la hizo el tester.
- **Bloqueado:** depende de T-06 / P-18.

| Criterio | Cobertura | Nota |
|----------|-----------|------|
| CA-01-01 | E2E | |
| CA-01-02 | E2E | También: una categoría desactivada en el panel sale del menú (`panel-catalogo`). Apertura del menú con teclado: no probada (ver A11Y). |
| CA-01-03 | E2E | |
| CA-01-04 | E2E | |
| CA-01-05 | E2E | Incluye sitemap. |
| CA-01-06 | E2E | Tarjeta, ficha y carrito. |
| CA-02-01 | E2E | |
| CA-02-02, CA-02-03 | E2E, U | |
| CA-02-04 | E2E, U | |
| CA-02-05, CA-02-07 | E2E | |
| CA-02-06 | E2E, I | |
| CA-02-08 | E2E | |
| CA-02-09 | E2E | |
| CA-03-01 | M | Verificado al pasar: el esquema no tiene tabla de carrito y la clave de `localStorage` guarda variante y cantidad. |
| CA-03-02 | E2E, I | Cantidad mayor al stock, variante inexistente, variante inactiva y precio inventado. |
| CA-03-03 | E2E, U, I | |
| CA-03-04 | E2E, U | 3 unidades → 2 cobradas (E2E). Bonificación de la unidad más barata: U. |
| CA-03-05 | E2E, U | Umbral exacto → gratis; por debajo → se cobra (E2E). "Un centavo menos": U. |
| CA-03-06 | E2E | |
| CA-04-01, CA-04-02 | E2E, U | Formatos de DNI y código postal: U; error de código postal: E2E. |
| CA-04-03 | Bloqueado | Solo se verificó que la opción no se ofrece sin el listado de Correo. |
| CA-04-04, CA-04-05, CA-04-06 | E2E | |
| CA-04-07 | E2E, I | Error junto al campo, en español, foco y borrado al corregir (E2E). Envío armado a mano rechazado sin crear nada: I. |
| CA-04-08 | E2E, I | |
| CA-04-09 | E2E, I | |
| CA-04-10 | E2E, I | 48 h: E2E e I. Pedido sin vencimiento cuando no hay plazo: I. Que el plazo vacío se guarde como `NULL`: E2E. |
| CA-04-11 | E2E, U | |
| CA-04-12 | E2E | También: ninguna petición a terceros en el checkout. |
| CA-04-13 | E2E | |
| CA-05-01, CA-05-02, CA-05-03 | E2E | |
| CA-05-04 | E2E, I | |
| CA-06-01, CA-06-02 | E2E, U | |
| CA-06-03 | I | |
| CA-06-04 | E2E | |
| CA-06-05 | E2E, U, I | |
| CA-07-01, CA-07-02, CA-07-03 | E2E | |
| CA-07-04 | Parcial | Sin credenciales: responde 200 y muestra "Sin seguimiento disponible por el momento" (E2E). Con la API de Correo caída: bloqueado. |
| CA-08-01 | E2E, U | bcrypt: U. |
| CA-08-02 | E2E, U | `httpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, prefijo `__Host-`; no es legible desde JS. |
| CA-08-03 | M | No conformidad conocida: constante de 12 h (inconsistencia 2, QA-5). |
| CA-08-04 | E2E | |
| CA-08-05 | E2E, U | Bloqueo por usuario (E2E). Límite por IP: U. |
| CA-08-06 | E2E | Rutas `/admin` sin sesión → login, sin registro, CSV → 401. Una acción del panel con la sesión borrada de la base no cambia nada y lleva al login. |
| CA-09-01 | E2E | Alta de subcategoría, desactivación (sale del menú, 404) y eliminación bloqueada si tiene subcategorías. |
| CA-09-02 | E2E | |
| CA-09-03 | E2E | Alta, edición, ocultamiento, baja, imágenes y orden de la galería (la primera es la principal). |
| CA-09-04 | E2E, U | |
| CA-09-05 | E2E, U | Alta, edición, publicación y despublicación, pie, sin HTML ni `javascript:`, borrador → 404. |
| CA-10-01 | E2E, U | |
| CA-10-02 | U | |
| CA-10-03 | E2E, U, I | |
| CA-11-01 | E2E | Tras la falla 3. |
| CA-11-02 | E2E | |
| CA-11-03 | U, I, E2E | E2E: rechazar el diálogo no cambia nada; sin "Confirmar pago" ni "Pasar a preparación" en efectivo. |
| CA-11-04 | E2E, U, I | |
| CA-11-05 | E2E, I | |
| CA-11-06 | E2E, I | Concurrencia: I. |
| CA-11-07 | I | |
| CA-12-01, CA-12-02, CA-12-04, CA-12-05, CA-12-06 | Bloqueado | |
| CA-12-03 | Parcial | Copiar link y WhatsApp en el panel (E2E). Eventos de tracking: bloqueado. |
| CA-12-07 | E2E | Despacho manual y tienda funcionando sin credenciales. |
| CA-13-01 | E2E | Verificado con barra, alias, porcentaje, costo de envío, umbral vacío, plazo vacío y horarios; el resto de los campos comparte el mismo guardado. |
| CA-13-02 | M | |
| CA-13-03 | E2E | Barra de promo, beneficios y slides (alta con link y ocultamiento). |
| CA-14-01, CA-14-02 | E2E | |
| CA-14-03 | E2E, U | |
| CA-15-01 | E2E, U | |
| CA-15-02 | E2E, U | Deshabilitado (E2E). 0 %: U. |
| CA-15-03 | E2E, U | El ejemplo del criterio da exactamente $89.991,00 de total. |
| CA-15-04 | E2E | |
| CA-15-05 | E2E, I | |
| CA-15-06 | E2E | |

### Checklist de calidad verificado

- **Seguridad:**
  - Cabeceras en tienda, panel y API: CSP sin `unsafe-eval`, `frame-ancestors 'none'`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` y sin `X-Powered-By`.
  - La cookie del panel cumple lo pedido.
  - En el HTML, el JS y las respuestas RSC servidos no aparecen el secreto de sesión, URLs de base, nombres de variables de entorno ni hashes bcrypt.
  - Seguimiento y página del pedido sin datos personales.
  - Contenido de páginas sin HTML crudo ni `javascript:`.
  - Subida de imágenes PNG desde el panel. Firma, tamaño y nombre: U, no E2E.
- **Accesibilidad:**
  - axe (WCAG 2.0/2.1 A y AA) sin problemas serios ni críticos en 12 pantallas de la tienda y 11 del panel, después de las fallas 4 y 5.
  - Link "Saltar al contenido", selección de talle y agregado al carrito con teclado, foco visible.
  - Errores con `aria-invalid` y foco en el primer campo con error.
- **Responsive:** sin scroll horizontal a 360, 768 y 1366 px en 10 pantallas de tienda y panel, después de la falla 6. Hay capturas adjuntas al reporte de Playwright.
- **SEO:** `robots.txt` y `noindex` en carrito, checkout, pedido, seguimiento y panel; la ficha es indexable.
- **Manejo de errores:**
  - 404 para producto inactivo, categoría oculta, página sin publicar y token inválido.
  - Mensajes claros en los límites de login y checkout.

## 7. Sin cubrir o bloqueado

- **Correo Argentino:** C-01 a C-05 bloqueados por T-06 / P-18 (CA-04-03, CA-07-04 con la API, CA-12-01 a CA-12-06).
- **Revisión manual (M):** CA-03-01 (vista al pasar), CA-08-03, CA-13-02 y los ítems M del checklist de seguridad. Corresponden a la auditoría de seguridad o a QA.
- **Sin prueba E2E:**
  - Carrusel (pausa y "reducir movimiento").
  - Menú de celular y menú "Productos" con teclado.
  - Límites de seguimiento y newsletter.
  - Error de red al cotizar.
  - Cancelación automática de impagos con el servidor corriendo (sí está cubierta por I).
- **Fuera de este entorno:** navegadores distintos de Chromium y rendimiento (observaciones 7 y 10).

## Registro de cambios

| Versión | Fecha | Autor | Cambio | Aprobado por |
|---------|-------|-------|--------|--------------|
| 0.1 | 2026-12-06 | Tester | Primera corrida completa: suite E2E de 71 pruebas, 8 fallas (corregidas en el PR #7 del repo del cliente), observaciones y cobertura por criterio. Después, 5 pruebas más para cubrir productos, páginas, carrusel y acciones sin sesión (PR #8): 76 en total | — |

## Estado
**BORRADOR**
