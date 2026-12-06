# Criterios de aceptación y checklist de calidad: rdxmotos

> **Estado:** BORRADOR
> <!-- BORRADOR / APROBADO. Solo un humano puede cambiarlo a APROBADO. -->
>
> **Versión:** 0.2 · **Autor:** QA · **Fecha:** 2026-12-06
> **Base:** `especificacion.md` APROBADA v1.0 y los supuestos de ADR-008 (`decisiones.md`, en PROPUESTA).

## Cómo se usa este documento

- Cada criterio tiene un ID `CA-<funcionalidad>-<número>` y sale de un criterio de la especificación o de un supuesto de ADR-008. Si cambia la respuesta a una pregunta abierta, cambian los criterios que dependen de ella (columna **Fuente**).
- Lo que no surge de la especificación no es un criterio: va a [Preguntas abiertas de QA](#5-preguntas-abiertas-de-qa).
- **Verificación:**
  - **U**: test unitario.
  - **I**: test de integración contra PostgreSQL.
  - **E2E**: navegador automatizado.
  - **M**: revisión manual o inspección del código o la configuración.
  - **C**: ambiente de test de Correo Argentino.
- **Dictamen:** cumple / no cumple / bloqueada. Se emite por funcionalidad y solo con la evidencia del tester en `reportes/pruebas.md` (sección 6). Si un criterio está bloqueado y el resto cumple, el dictamen es "cumple" con el criterio excluido nombrado en la nota.
- Datos de prueba de referencia para los ejemplos:
  - Casco de $89.990 con variantes Negro M (stock 3) y Rojo L (stock 1), y tag "2X1" asociado a una promoción "llevá 2 pagá 1".
  - Envío de $9.000, umbral de envío gratis de $150.000, transferencia con 10 % y efectivo con 15 %.
  - Retiro en el local habilitado con dirección cargada y plazo de pago de 48 h.

## 1. Criterios de aceptación por funcionalidad

### F-01: Catálogo navegable

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-01-01 | Dada la home, cuando carga, entonces se ven la barra de promo con el texto de la configuración, un header con logo, navegación, buscador y carrito con contador, el carrusel con los slides activos, los beneficios, la grilla "Destacados", el newsletter y el footer. | E2E | F-01 #1, P-22, P-23 |
| CA-01-02 | Dado el menú "Productos", cuando se despliega (con mouse o con teclado), entonces lista las categorías activas con sus subcategorías activas. Una categoría desactivada en el panel no aparece. | E2E | F-01 #2 |
| CA-01-03 | Dada una categoría o subcategoría, cuando se abre su listado, entonces muestra solo productos activos de esa categoría. | E2E | F-01, pantallas |
| CA-01-04 | Dada una búsqueda por texto, cuando se envía, entonces lista los productos activos cuyo nombre o descripción contienen el texto, sin distinguir mayúsculas. Un producto inactivo nunca aparece. | E2E | F-01 #3 |
| CA-01-05 | Dado un producto inactivo, cuando se abre su URL, entonces responde 404 y no aparece en listados, búsqueda ni sitemap. | E2E | F-01 #4 |
| CA-01-06 | Dado un producto con stock 0 en todas sus variantes, entonces se muestra con la leyenda "Sin stock" en la tarjeta y en la ficha, sin botón para agregar. Si estaba en un carrito, la cotización lo quita y avisa. | E2E, I | F-01 #4, P-14 |

### F-02: Ficha de producto

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-02-01 | La ficha muestra galería, nombre y precio. Si el precio anterior es mayor al de venta, muestra el anterior tachado y el "% OFF" redondeado al entero (por ejemplo, $115.000 → $95.000 es "17% OFF"). Sin precio anterior, o si no es mayor, no muestra ni tachado ni % OFF. | E2E | F-02 #1, P-03 |
| CA-02-02 | Los tags tipo badge visibles se muestran como círculos sobre la imagen, con el texto, el color de fondo y el color de texto configurados. | E2E | F-02 #2 |
| CA-02-03 | Los tags tipo promo visibles se muestran como texto destacado. | E2E | F-02 #3 |
| CA-02-04 | Color y talle se eligen por separado. Una combinación sin stock no se puede elegir y se ve deshabilitada. Sin talle elegido, el producto no se agrega y se explica por qué. | E2E, U | F-02 #4, P-07 |
| CA-02-05 | No se pueden agregar más unidades de una variante que su stock, contando las que ya están en el carrito. | E2E | F-02 #4 |
| CA-02-06 | Si la variante elegida tiene precio propio, la ficha muestra ese precio; si no, el del producto. | E2E, I | F-02 #5 |
| CA-02-07 | Al agregar, el contador del carrito del header se actualiza sin recargar la página. | E2E | F-02 #6 |
| CA-02-08 | Agregar Negro M y después Rojo L del mismo producto deja dos líneas en el carrito, una por combinación. | E2E | P-07 |
| CA-02-09 | La ficha y las tarjetas de producto muestran solo el precio de lista: ningún precio ni porcentaje de descuento por medio de pago. | E2E | F-15 #6, P-31 |

### F-03: Carrito

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-03-01 | El carrito se guarda en `localStorage` con variante y cantidad; el esquema de la base no tiene una tabla de carrito. | M | F-03 #1 |
| CA-03-02 | Al abrir el carrito y en el checkout, precios, stock y promociones salen del servidor. Si en `localStorage` se pone una cantidad mayor al stock, se ajusta al stock y se avisa; si se pone una variante inexistente o inactiva, se quita y se avisa. El total cobrado lo calcula el servidor. | I, E2E | F-03 #2, ADR-002 |
| CA-03-03 | 2x1 por unidades: con Negro M ×1 y Rojo L ×1 del producto con "llevá 2 pagá 1", el subtotal es $179.980, la promoción descuenta $89.990 y se cobra una unidad. | U, I, E2E | F-03 #3 |
| CA-03-04 | Con 3 unidades en 2x1 se cobran 2; con unidades de precios distintos, la bonificada es la más barata. | U | F-03 #4, P-06 |
| CA-03-05 | Con subtotal después de promociones igual o mayor al umbral, el envío es $0; con un centavo menos, se cobra el costo configurado. El descuento por medio de pago no cuenta para el umbral. | U | F-03 #5, P-08, P-29 |
| CA-03-06 | El carrito muestra solo precios de lista y promociones; no muestra el descuento por medio de pago. | E2E | F-15 #6, P-31 |

### F-04: Checkout y creación del pedido

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-04-01 | Pide nombre, email, teléfono y DNI (opcional, 7 u 8 dígitos). | E2E | F-04 #1 |
| CA-04-02 | Con envío a domicilio pide calle, número, piso y depto (opcionales), ciudad, provincia y código postal (formato `5000` o `X5000ABC`), y cobra el envío según CA-03-05. | E2E, U | F-04 #1 |
| CA-04-03 | Con envío a sucursal, la sucursal se elige de una lista de Correo filtrada por la provincia elegida. | C, E2E | F-04 #1, F-12 #5 |
| CA-04-04 | El retiro en el local se ofrece solo si está habilitado y tiene dirección. Con retiro, el envío es $0. | E2E, I | F-04 #1, F-06 #1 |
| CA-04-05 | La transferencia se ofrece con cualquier forma de entrega. El efectivo se ofrece solo si está habilitado, y elegirlo fija la entrega en retiro en el local. | E2E | F-04 #2 |
| CA-04-06 | Con un medio de pago con descuento habilitado, el resumen muestra "Descuento por …" como línea aparte y el total ya descontado. Al cambiar de medio de pago, el resumen se recalcula. | E2E | F-04 #3, F-15 #4 |
| CA-04-07 | Cada campo se valida en el servidor con el esquema. El error se muestra junto al campo, en español, y deja de verse cuando el campo se corrige. Un envío armado a mano con datos inválidos (por ejemplo, efectivo con envío a domicilio) se rechaza sin crear el pedido. | E2E, I | F-04 #4 |
| CA-04-08 | Al confirmar, el pedido queda en `PENDING_PAYMENT`, con número correlativo `RDX-000001`, `RDX-000002`, … y un token público aleatorio de 43 caracteres. | I, E2E | F-04 #5, P-26 |
| CA-04-09 | Crear el pedido no descuenta stock. Si al confirmar alguna variante no tiene stock suficiente, el servidor rechaza el pedido y dice qué variante falta. | I | F-04 #6, P-04 |
| CA-04-10 | Con plazo configurado (48 h), el pedido guarda vencimiento = creación + 48 h; con plazo vacío, no tiene vencimiento. | I | F-04 #7, P-05 |
| CA-04-11 | Desde una misma IP, superado el límite de pedidos (hoy, 10 intentos con datos válidos en 10 minutos), el checkout responde con un mensaje claro que indica cuántos minutos esperar, y no crea el pedido. | U, E2E | F-04 #8 |
| CA-04-12 | No hay ningún campo de tarjeta ni se carga ningún script de pasarela de pago. | M, E2E | F-04 #9 |
| CA-04-13 | Al crear el pedido, el carrito se vacía y se abre la página del pedido. | E2E | F-04, F-05 #1 |

### F-05: Pago por transferencia

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-05-01 | La página del pedido muestra CBU, alias y titular tomados de la configuración, el total con el descuento por transferencia si corresponde, y la instrucción de transferir indicando el número de pedido. | E2E | F-05 #1 (ver inconsistencia 6) |
| CA-05-02 | Con retiro en el local, muestra además dirección, horarios e instrucciones de retiro. | E2E | F-05 #2 |
| CA-05-03 | Hay un botón de WhatsApp al número de la configuración, con un mensaje precargado que incluye el número de pedido. | E2E | F-05 #3, P-12 |
| CA-05-04 | Desde el panel, confirmar el pago pasa el pedido a `PAID`, registra el pago y descuenta el stock en una transacción. | I, E2E | F-05 #4, F-11 #5 |

### F-06: Retiro en el local

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-06-01 | Desde la configuración se habilita o deshabilita el retiro y se cargan dirección, horarios e instrucciones. Sin dirección, el retiro no se ofrece aunque esté habilitado. | E2E, U | F-06 #1 |
| CA-06-02 | El efectivo se habilita por separado y solo se ofrece con retiro. Con el retiro deshabilitado, el efectivo no se ofrece y la configuración no deja guardarlo habilitado. | E2E, U | F-06 #2 |
| CA-06-03 | El servidor rechaza un pedido con efectivo y envío, con efectivo deshabilitado o con retiro deshabilitado. | I | F-06 #3 |
| CA-06-04 | La página del pedido con retiro muestra número, total, dirección, horarios e instrucciones; con transferencia, también los datos bancarios. | E2E | F-06 #4 |
| CA-06-05 | Un pedido con retiro nunca pasa por `SHIPPED` ni se puede despachar por Correo. | U, I | F-06 #5 |

### F-07: Seguimiento público

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-07-01 | El link público `/seguimiento/<token>` abre el seguimiento. Un token inexistente o mal formado responde 404. | E2E | F-07 #1 |
| CA-07-02 | En `/seguimiento`, número de pedido + email del comprador (sin distinguir mayúsculas en el email; el número se acepta como `RDX-000001`, `rdx-1` o `1`) llevan al seguimiento. Una combinación que no coincide responde "No encontramos un pedido con ese número y ese email", sin decir cuál de los dos falló. | E2E | F-07 #1, P-16 |
| CA-07-03 | La página muestra solo estado, fechas de cada paso, número de seguimiento y eventos del envío. No aparece nombre, dirección, teléfono, email ni DNI. | E2E | F-07 #2 |
| CA-07-04 | Si la API de Correo no responde o faltan credenciales, se ve "Sin seguimiento disponible" y la página responde 200. | C, E2E | F-07 #3, ADR-007 |

### F-08: Acceso al panel

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-08-01 | Se ingresa con usuario y contraseña; en la base la contraseña está con hash bcrypt. | U, M | F-08 #1 |
| CA-08-02 | La cookie de sesión es `httpOnly`, `secure` (en producción) y `sameSite`. | U, E2E | F-08 #2 |
| CA-08-03 | La expiración de la sesión es configurable. | M | F-08 #2 (ver inconsistencia 2) |
| CA-08-04 | Después del logout, reusar la cookie anterior no da acceso. | E2E | F-08 #2 |
| CA-08-05 | Tras varios intentos fallidos se bloquea temporalmente (hoy, 5 por usuario y 20 por IP en 15 minutos), con un mensaje claro. | U, E2E | F-08 #3 |
| CA-08-06 | No hay registro público. Toda ruta `/admin` salvo el login redirige al login sin sesión, y toda acción del panel rechaza pedidos sin sesión. | E2E, M | F-08 #4 |

### F-09: ABM de catálogo

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-09-01 | Se crean, editan y eliminan (o desactivan) categorías y subcategorías, y los cambios se ven en el menú de la tienda. | E2E | F-09 #1 |
| CA-09-02 | Se crean, editan y eliminan marcas. | E2E | F-09 #1 |
| CA-09-03 | Productos: alta, edición y baja; galería con orden editable (la primera imagen es la principal de la tarjeta). | E2E | F-09 #1 |
| CA-09-04 | Variantes por color y talle, con stock y precio opcional. | E2E, U | F-09 #1 |
| CA-09-05 | Páginas de políticas (envío, devolución, privacidad, términos): alta, edición y publicación. Las publicadas se ven en el footer y en `/paginas/<slug>`. El contenido no admite HTML ni links `javascript:`. | E2E, U | F-09 #2 |

### F-10: Tags y promociones

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-10-01 | Un tag tiene texto, color de fondo, color de texto, tipo (badge o promo) y, opcionalmente, una promoción. | E2E, U | F-10 #1 |
| CA-10-02 | Una promoción tiene tipo (`BUY_X_PAY_Y`, `PERCENTAGE`, `FREE_SHIPPING_OVER`), configuración validada según el tipo y fechas de vigencia en hora argentina. | U | F-10 #2 |
| CA-10-03 | Fuera de vigencia (antes del inicio o después del fin), la promoción no se aplica en carrito ni pedido, y sus tags no se muestran en tarjetas ni en la ficha. | U, I, E2E | F-10 #3 |

### F-11: Gestión de pedidos

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-11-01 | El listado filtra por estado y busca por número, nombre, email, teléfono y número de seguimiento. | E2E | F-11 #1 |
| CA-11-02 | El detalle muestra comprador, entrega, productos con color y talle por línea, totales, pagos e historial. | E2E | F-11 #2 |
| CA-11-03 | Solo se permiten las transiciones de la especificación según la forma de entrega (envío, retiro con transferencia, retiro con efectivo con cobro y entrega juntos). Cualquier otra se rechaza en el servidor sin cambiar nada. | U, I | F-11 #3, P-28 |
| CA-11-04 | Se puede cancelar desde `PENDING_PAYMENT`, `PAID` y `PREPARING`. Si el pedido estaba pagado, el stock se repone. | U, I | F-11 #3, P-10 |
| CA-11-05 | Cada cambio de estado queda en el historial con fecha, usuario (o "sistema") y nota opcional. | I, E2E | F-11 #4 |
| CA-11-06 | Al pasar a `PAID`, el stock baja en una transacción. Si no alcanza, la transición se rechaza, nada cambia y se informa qué variante falta. Con dos confirmaciones simultáneas por la última unidad, solo una prospera. | I | F-11 #5, ADR-006 |
| CA-11-07 | Un pedido en `PENDING_PAYMENT` vencido se cancela solo y el historial lo registra como cambio del sistema. | I | F-11 #6, P-05 |

### F-12: Envíos con Correo Argentino

Todos los criterios de esta funcionalidad dependen de T-06 y de las credenciales (P-18), salvo CA-12-07.

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-12-01 | Al despachar, se crea la orden en Correo, se guarda el número de seguimiento y el pedido pasa a `SHIPPED`. | C | F-12 #1 |
| CA-12-02 | Se descarga la etiqueta en PDF 10×15. | C | F-12 #2 |
| CA-12-03 | El panel muestra los eventos del tracking y tiene botones para copiar el link público y compartirlo por WhatsApp. | C, E2E | F-12 #3 |
| CA-12-04 | Se puede cancelar la orden en Correo cuando corresponde. | C | F-12 #4 |
| CA-12-05 | Las sucursales del checkout salen de `GET /agencies` filtradas por provincia y recepción de paquetes. | C | F-12 #5 |
| CA-12-06 | La credencial se valida con `GET /auth` antes de operar. Ninguna llamada a Correo sale del navegador, y la API key no aparece en el HTML ni en el JS servido. | C, M | F-12 #6 |
| CA-12-07 | Sin credenciales de Correo, o con la API caída, la tienda y el panel funcionan (catálogo, checkout, pedidos, despacho manual). | E2E | F-12 #7 |

### F-13: Configuración de la tienda

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-13-01 | Se editan y persisten: plazo de impagos (vacío = sin cancelación), CBU, alias, titular, costo de envío, umbral de envío gratis, retiro (habilitado, dirección, horarios, instrucciones), efectivo, descuentos por transferencia y efectivo (habilitado y porcentaje), teléfono y WhatsApp. | E2E | F-13 #1 |
| CA-13-02 | Los datos bancarios viven en `store_settings`; ni el repo ni `.env.example` contienen valores reales. | M | F-13 #2 |
| CA-13-03 | La barra de promo, los beneficios de la home y los slides se editan desde el panel. | E2E | P-22, P-23 |

### F-14: Newsletter

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-14-01 | El formulario guarda nombre (opcional) y email. | E2E | F-14 #1 |
| CA-14-02 | Un email inválido se rechaza con un error junto al campo. Un email ya suscripto se rechaza aunque cambien las mayúsculas. | E2E | F-14 #1 |
| CA-14-03 | Los suscriptores se exportan en CSV desde el panel, sin fórmulas ejecutables en las celdas. | E2E, U | P-13 |

### F-15: Descuento por medio de pago

| ID | Criterio verificable | Verif. | Fuente |
|----|----------------------|--------|--------|
| CA-15-01 | En la configuración, los descuentos por transferencia y por efectivo se habilitan por separado con un porcentaje entre 0 y 100, validado en el servidor. Habilitado sin porcentaje, no se guarda. | U, E2E | F-15 #1 |
| CA-15-02 | Deshabilitado o en 0 %, el descuento no aparece en ninguna parte. | U, E2E | F-15 #2 |
| CA-15-03 | Se calcula sobre el subtotal después de promociones, se suma a ellas, no toca el envío y redondea al centavo. Ejemplo: 2x1 de $179.980 con transferencia 10 % y envío a domicilio da descuento de $8.999 y total de $89.990 − $8.999 + $9.000. | U | F-15 #3, P-29 |
| CA-15-04 | Al elegir el medio de pago en el checkout, el servidor recalcula y el descuento aparece como línea aparte. | E2E | F-15 #4 |
| CA-15-05 | El pedido guarda el porcentaje y el monto del descuento. Cambiar después la configuración no modifica pedidos existentes. | I | F-15 #5 |
| CA-15-06 | Ficha, tarjetas y carrito muestran solo el precio de lista (igual que CA-02-09 y CA-03-06). | E2E | F-15 #6, P-31 |

## 2. Checklist de calidad

Los ítems marcados **(propuesta)** son objetivos de calidad que la especificación no fija. Se aplican si el responsable los aprueba (pregunta QA-4).

### Seguridad (restricciones técnicas de la especificación)
- [ ] Todo input del servidor (server actions, route handlers, query strings) se valida con zod antes de usarse.
- [x] Rate limit en login y en checkout (CA-04-11, CA-08-05).
- [x] Ningún dato de tarjeta (CA-04-12).
- [x] Secretos solo en variables de entorno, todas documentadas en `.env.example` sin valores reales. `.env` está en `.gitignore` y nunca se commiteó.
- [x] Cabeceras de seguridad en todas las respuestas: CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` y `Permissions-Policy`.
- [x] Cookie del panel `httpOnly`, `secure` y `sameSite` (CA-08-02).
- [ ] Llamadas a Correo solo desde el servidor (CA-12-06).
- [x] Páginas públicas sin datos personales: seguimiento (CA-07-03).
- [x] Contenido cargado desde el panel (descripciones, páginas) sin HTML crudo ni links peligrosos.
- [ ] Subida de imágenes: solo imágenes reales (por firma), hasta 5 MB, con nombre aleatorio y sin salir de la carpeta de uploads.

### Funcionalidad de punta a punta
- [x] Compra con envío a domicilio y transferencia → pago confirmado en el panel → despacho → seguimiento.
- [ ] Compra con retiro y transferencia → pagado → en preparación → entregado.
- [x] Compra con retiro y efectivo → cobro y entrega en el mismo momento.
- [ ] Pedido impago vencido → cancelado por el sistema.
- [ ] Navegadores: Chrome y Firefox de escritorio, Safari en iOS y Chrome en Android, en sus versiones actuales **(propuesta)**.

### Accesibilidad (objetivo WCAG 2.1 AA, propuesta)
- [ ] Contraste de texto de al menos 4,5:1 (3:1 en texto grande) y de bordes de controles de al menos 3:1 (ver `diseno.md`, sección 3). Incluye los tags con colores elegidos en el panel.
- [ ] Todo se opera con teclado: menú "Productos", menú de celular, carrusel, selección de color y talle, cantidades, opciones de entrega y pago, botones de copiar. El foco siempre es visible.
- [ ] Hay un link "Saltar al contenido", un solo `h1` por página y títulos en orden.
- [ ] Cada campo tiene su label, y el error se asocia al campo (`aria-invalid` y `aria-describedby`).
- [ ] Las imágenes de producto y de slides tienen texto alternativo; las decorativas usan `alt=""`.
- [ ] El carrusel se pausa con el mouse o el foco y no avanza solo con "reducir movimiento".
- [ ] Los cambios del carrito, los avisos y los errores se anuncian a lectores de pantalla (`aria-live` o `role="alert"`).
- [ ] La página declara `lang="es-AR"`.

### Responsive
- [ ] Sin scroll horizontal a 360, 390, 768, 1024, 1366 y 1920 px de ancho.
- [ ] Zonas táctiles de al menos 44×44 px.
- [ ] El botón flotante de WhatsApp no tapa botones de compra, de confirmación ni el total en celular.
- [ ] El carrusel usa la imagen vertical en celular cuando está cargada.

### Rendimiento (propuesta)
- [ ] Lighthouse en celular: rendimiento de al menos 80 en home, listado y ficha.
- [ ] LCP menor a 2,5 s en home y ficha con 4G simulado.
- [ ] Imágenes servidas en WebP con el tamaño adecuado y la primera fila de productos con prioridad. Sin scripts de terceros.

### Contenido
- [ ] Textos en español rioplatense consistente, sin menciones a tarjetas, cuotas ni cuentas de cliente.
- [x] Precios en formato `$89.990,00` en toda la tienda y el panel.
- [ ] Páginas de políticas completas antes del despliegue (hoy el seed las crea vacías; requisitos legales en P-21).
- [ ] La barra de promo y los beneficios no prometen medios de pago o envíos que no existan (P-23).

### Manejo de errores
- [x] Producto, categoría, página, pedido o seguimiento inexistentes responden 404 con la página de la tienda.
- [ ] Un error de red al cotizar el carrito muestra un mensaje y no rompe la página.
- [ ] Los errores inesperados del servidor muestran un mensaje genérico, sin trazas ni datos internos.
- [ ] Superar un rate limit (checkout, seguimiento, newsletter, login) muestra un mensaje claro.
- [ ] Correo caído o sin credenciales no rompe ninguna página (CA-07-04, CA-12-07).

### SEO
- [ ] Cada página pública tiene título y descripción propios; listados y fichas tienen URL canónica.
- [ ] La ficha incluye datos estructurados de producto (JSON-LD) con precio en ARS y disponibilidad.
- [ ] `sitemap.xml` lista home, listados, categorías activas, productos activos y páginas publicadas.
- [x] `robots.txt` excluye `/admin`, `/carrito`, `/checkout`, `/pedido/`, `/seguimiento/` y `/buscar`. Esas páginas, además, son `noindex`.

### Datos y operación
- [x] Las migraciones se aplican desde cero sobre una base vacía.
- [ ] El seed no pisa la configuración ni las páginas ya cargadas.
- [ ] La cancelación automática de impagos corre aunque nadie abra el panel.
- [ ] Backups de la base y de las imágenes definidos antes del despliegue (P-24).

## 3. Casos para el tester

Inventario de la suite al 2026-12-05 en el repo del cliente: 120 tests unitarios y 18 de integración, sin tests end-to-end.

Al 2026-12-06 el tester agregó 76 pruebas end-to-end (Playwright) que cubren E2E-01 a E2E-12, A11Y-01, RESP-01 y SEC-01. Resultados, fallas y cobertura por criterio: `reportes/pruebas.md`. Siguen pendientes C-01 a C-05 (bloqueados por P-18).

### Cobertura existente (a confirmar en el reporte del tester)

| Criterios | Tests existentes |
|-----------|------------------|
| CA-03-03, CA-03-04, CA-10-03 | `promo-buy-x-pay-y.test.ts` |
| CA-03-05 | `free-shipping.test.ts` |
| CA-15-02, CA-15-03 | `cart-totals.test.ts` (descuento por medio de pago) |
| CA-10-02 | `promotion-config.test.ts`; `admin-parse.test.ts` (fechas de promociones) |
| CA-06-05, CA-11-03, CA-11-04 | `order-state.test.ts` |
| CA-04-07 a CA-04-10, CA-06-03, CA-11-06, CA-11-07 | `orders.test.ts` (integración) |
| CA-03-02, CA-02-06 | `quote.test.ts` (integración) |
| CA-02-04, CA-01-06 (parcial), CA-09-05 (parcial), CA-10-03 (tags) | `store.test.ts` |
| CA-08-01, CA-08-02 (parcial) | `session.test.ts` |
| CA-04-11, CA-08-05 (lógica del limitador) | `rate-limit.test.ts` |
| CA-14-03 (CSV) | `admin-parse.test.ts` |

### Casos pendientes

| Caso | Criterios | Tipo | Prioridad |
|------|-----------|------|-----------|
| E2E-01: compra con domicilio y transferencia, de la ficha a la página del pedido | CA-02-*, CA-03-03, CA-04-01/02/05/06/08/13, CA-05-01/03 | E2E | Alta |
| E2E-02: compra con retiro y efectivo (el efectivo fija el retiro; descuento del 15 %) | CA-04-04/05/06, CA-06-04 | E2E | Alta |
| E2E-03: errores del checkout junto al campo y en español; el error desaparece al corregir | CA-04-07 | E2E | Alta |
| E2E-04: carrito alterado en `localStorage` (cantidad mayor al stock, variante inexistente) | CA-03-02 | E2E | Alta |
| E2E-05: seguimiento por link y por número + email; combinación incorrecta; 404 con token inválido; texto sin datos personales | CA-07-01 a CA-07-03 | E2E | Alta |
| E2E-06: ficha y carrito sin descuento por medio de pago; el checkout sí lo muestra | CA-02-09, CA-03-06, CA-15-04/06 | E2E | Alta |
| E2E-07: login, bloqueo por intentos, logout y reuso de la cookie; rutas `/admin` sin sesión | CA-08-02 a CA-08-06 | E2E | Alta |
| E2E-08: panel de pedidos: confirmar pago, preparar, despacho manual, entregar, cancelar; historial | CA-05-04, CA-11-01/02/05, CA-12-07 | E2E | Alta |
| E2E-09: catálogo desde el panel (categoría, producto con variantes, tag con promoción vencida) reflejado en la tienda | CA-01-02/05, CA-09-*, CA-10-03 | E2E | Media |
| E2E-10: newsletter (alta, inválido, duplicado con mayúsculas) y exportación CSV | CA-14-* | E2E | Media |
| E2E-11: configuración: retiro sin dirección, efectivo sin retiro, descuento sin porcentaje, cambio de descuento sin afectar pedidos viejos | CA-06-01/02, CA-13-01, CA-15-01/05 | E2E, I | Media |
| E2E-12: rate limit del checkout (11.º intento en 10 min) | CA-04-11 | E2E | Media |
| A11Y-01: recorrido con teclado y análisis automático (axe) en home, listado, ficha, carrito, checkout, pedido y panel | Checklist de accesibilidad | E2E | Media |
| RESP-01: capturas a 360, 768 y 1366 px de las pantallas principales | Checklist responsive | E2E | Media |
| SEC-01: cabeceras, cookies y ausencia de secretos en el HTML y el JS servido | Checklist de seguridad | E2E, M | Alta |
| C-01 a C-05: flujo con el ambiente de test de Correo (T-10) | CA-04-03, CA-07-04, CA-12-01 a CA-12-06 | C | Alta, bloqueada por P-18 |

## 4. Inconsistencias entre especificación, criterios y entregas

| # | Dónde | Hallazgo | Estado |
|---|-------|----------|--------|
| 1 | F-15 #6 / P-31, tienda | La ficha mostraba el precio pagando con transferencia y el carrito, los porcentajes de descuento por medio de pago. | Corregido en el PR #6 del repo del cliente y verificado por el tester (E2E-06, `reportes/pruebas.md`). |
| 2 | F-08 #2, panel | La especificación pide expiración de sesión configurable; hoy es una constante de 12 h en el código (también anotado en `estado.md`). | Abierta: decidir si se configura por variable de entorno (documentada en `.env.example`) o si se ajusta la especificación (QA-5). |
| 3 | F-04 #1, F-07 #3, F-12 | Envío a sucursal oculto en el checkout, tracking sin consulta a Correo y alta, etiqueta y cancelación en Correo sin implementar. | Bloqueada por T-06 y P-18. |
| 4 | ADR-002 | La decisión dice que el navegador usa las funciones de precios para la vista previa. La tienda, en cambio, cotiza en el servidor en cada cambio del carrito y del checkout. No es una falla, pero la decisión no describe lo construido. | Abierta: actualizar el texto de ADR-002 (team leader). |
| 5 | F-01 #3 | La búsqueda también encuentra por nombre de marca. Es más amplia que el criterio y no lo contradice. | Observación, sin acción. |
| 6 | F-05 #1 | La página del pedido pide "enviar el comprobante indicando el número de pedido". No pide poner el número de pedido en el concepto o la referencia de la transferencia, que es una lectura posible de "transferir indicando el número de pedido". | Abierta (QA-3). |
| 7 | P-31 | El footer lista "Transferencia bancaria (10% OFF)" y "Efectivo… (15% OFF)". P-31 nombra ficha, tarjetas y carrito, no el footer. | Abierta (QA-1). |
| 8 | Especificación | P-06 a P-08, P-10 a P-17, P-22, P-23, P-25 y P-26 siguen "Abiertas" en la especificación, pero se trabaja con los supuestos de ADR-008 (PROPUESTA). Los criterios que los citan cambian si la respuesta es otra. | Abierta: confirmar ADR-008 (responsable del proyecto). |

## 5. Preguntas abiertas de QA

| # | Pregunta | Para quién | Estado |
|---|----------|------------|--------|
| QA-1 | ¿El footer (y los textos de beneficios) pueden mencionar el porcentaje de descuento por transferencia y por efectivo, o P-31 también aplica ahí? | Responsable del proyecto | Abierta |
| QA-2 | La página del pedido (`/pedido/<token>`) hoy no muestra datos personales, igual que el seguimiento, porque comparten el mismo token. ¿Se confirma ese criterio? | Responsable del proyecto | Abierta |
| QA-3 | ¿Hay que pedirle al comprador que ponga el número de pedido en el concepto o la referencia de la transferencia? | Cliente | Abierta |
| QA-4 | ¿Se aprueban los objetivos propuestos de navegadores, accesibilidad (WCAG 2.1 AA) y rendimiento del checklist? | Responsable del proyecto | Abierta |
| QA-5 | Expiración de sesión del panel: ¿variable de entorno, valor editable desde el panel, o se acepta un valor fijo de 12 h y se ajusta F-08? | Responsable del proyecto | Abierta |

## 6. Dictamen por funcionalidad

**Base:** `reportes/pruebas.md` v0.1, con el repo del cliente en `main` @ `c86e9d1`:
- 120 tests unitarios, 18 de integración y 76 end-to-end, todos pasan.
- Las 8 fallas del reporte se corrigieron (PR #7) y se verificaron por regresión.
- CA-03-01 y CA-13-02 se revisaron en el código: no hay tabla de carrito; `.env.example` solo tiene valores de ejemplo; los datos bancarios viven en `store_settings`; `.env` nunca se commiteó.

| Funcionalidad | Dictamen | Nota |
|---------------|----------|------|
| F-01 Catálogo | Cumple | La apertura del menú "Productos" con teclado (parte de CA-01-02) no tiene prueba: se pide en la próxima corrida, junto con el checklist de accesibilidad. |
| F-02 Ficha | Cumple | Inconsistencia 1 verificada. |
| F-03 Carrito | Cumple | Inconsistencia 1 verificada. |
| F-04 Checkout | Cumple, sin CA-04-03 | CA-04-03 bloqueado por T-06 / P-18. |
| F-05 Transferencia | Cumple | Sujeto a QA-3: si el cliente pide el número de pedido en el concepto de la transferencia, cambia CA-05-01. |
| F-06 Retiro en el local | Cumple | — |
| F-07 Seguimiento | Cumple, sin la parte de CA-07-04 con la API caída | Sin credenciales funciona. La consulta real a Correo y su caída dependen de T-06 / P-18. |
| F-08 Acceso al panel | **No cumple** | CA-08-03: la expiración de la sesión es una constante de 12 h (inconsistencia 2). Se resuelve con QA-5, ajustando el código o la especificación. El resto de los criterios cumple. |
| F-09 Catálogo (panel) | Cumple | — |
| F-10 Tags y promociones | Cumple | — |
| F-11 Pedidos | Cumple | La búsqueda por teléfono cumple tras la falla 3 del reporte. |
| F-12 Correo Argentino | **Bloqueada** | T-06 y P-18. CA-12-07 cumple; de CA-12-03 cumple la parte del panel (copiar link y WhatsApp). |
| F-13 Configuración | Cumple | — |
| F-14 Newsletter | Cumple | Depende de P-13 (supuesto de ADR-008). |
| F-15 Descuento por medio de pago | Cumple | Inconsistencia 7 (footer) pendiente de QA-1: si P-31 también aplica al footer, F-15 pasa a no cumplir hasta cambiarlo. |

**Checklist de calidad:** marcados los ítems con evidencia completa en el reporte. El link "Saltar al contenido", las labels y `aria-invalid` se verificaron, pero falta evidencia de un solo `h1` por página y de `aria-describedby`, así que esos ítems quedan sin marcar.
- **Accesibilidad y responsive:** cumplen lo probado (axe sin problemas serios ni críticos; sin scroll horizontal a 360, 768 y 1366 px).
- **Sin verificar:**
  - Navegadores distintos de Chromium.
  - Anchos de 390, 1024 y 1920 px y zonas táctiles.
  - Carrusel con "reducir movimiento".
  - Menú de celular con teclado.
  - Rendimiento.
- Todos esos objetivos dependen de QA-4.

**Para la auditoría de seguridad**, desde las observaciones 3 y 4 del reporte:
- Límites de intentos en memoria del proceso.
- Confianza en la primera IP de `X-Forwarded-For` detrás de Caddy.

## Registro de cambios

| Versión | Fecha | Autor | Cambio | Aprobado por |
|---------|-------|-------|--------|--------------|
| 0.1 | 2026-12-05 | QA | Versión inicial: criterios por funcionalidad, checklist de calidad, casos para el tester, inconsistencias y preguntas | — |
| 0.2 | 2026-12-06 | QA | Dictamen por funcionalidad con `reportes/pruebas.md` v0.1: 13 cumplen (dos con un criterio bloqueado excluido), F-08 no cumple (CA-08-03) y F-12 queda bloqueada; checklist marcado con la evidencia; inconsistencia 1 cerrada | — |

## Estado
**BORRADOR**
