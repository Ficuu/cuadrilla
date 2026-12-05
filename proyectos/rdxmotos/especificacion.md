# Especificación: Tienda online RDX Motos

> **Estado:** APROBADO
> <!-- BORRADOR / APROBADO. Solo un humano puede cambiarlo a APROBADO. -->
>
> **Versión:** 1.0 · **Autor:** Analista · **Aprobado por:** responsable del proyecto · **Fecha de aprobación:** 2026-12-05

## Objetivo
Reemplazar la tienda actual en Tiendanube por una web propia de venta de cascos e indumentaria de moto, que cobre solo por **transferencia bancaria** o **efectivo** y tenga un panel para gestionar catálogo, pedidos y envíos por **Correo Argentino**.

El proyecto es un éxito cuando:
- un cliente puede comprar sin crear cuenta y recibe las instrucciones de pago con su número de pedido;
- el administrador confirma el pago, despacha con Correo Argentino desde el panel y comparte un link de seguimiento;
- el flujo completo funciona en el ambiente de test de Correo Argentino.

## Usuarios

| Tipo de usuario | Descripción | Permisos principales |
|-----------------|-------------|----------------------|
| Visitante / comprador | Navega, arma el carrito y compra sin registrarse. | Ver catálogo, carrito, checkout, ver su pedido con el token, seguimiento público. |
| Administrador | Personal de RDX Motos. No hay registro público: las cuentas se crean por script (seed). | Todo el panel `/admin`. |

## Funcionalidades

### F-01: Catálogo navegable
**Prioridad:** Alta

**Historia de usuario**
Como comprador, quiero recorrer productos por categoría, marca y búsqueda para encontrar el casco o la prenda que busco.

**Criterios de aceptación**
- [ ] Dada la home, cuando carga, entonces muestra barra de promo, header (logo, navegación, buscador, carrito con contador), carrusel hero, bloque de beneficios, grilla "Destacados", newsletter y footer.
- [ ] Dado el menú "Productos", cuando se despliega, entonces lista las categorías y subcategorías cargadas en el panel.
- [ ] Dada una búsqueda por texto, cuando se envía, entonces lista los productos activos cuyo nombre o descripción coinciden.
- [ ] Dado un producto inactivo o sin stock en todas sus variantes, entonces no se puede agregar al carrito (ver P-14 sobre si se muestra).

### F-02: Ficha de producto
**Prioridad:** Alta

**Historia de usuario**
Como comprador, quiero ver fotos, precio, promoción y elegir color y talle para agregar el producto al carrito.

**Criterios de aceptación**
- [ ] Muestra galería de imágenes, nombre, precio, precio tachado y "% OFF" cuando hay precio de lista mayor al precio de venta.
- [ ] Muestra los tags tipo **badge** como círculos superpuestos a la imagen (por ejemplo "2X1", "ENVÍO GRATIS") con el texto y los colores configurados.
- [ ] Muestra los tags tipo **promo** como texto destacado (por ejemplo "¡LLEVÁ 2 Y PAGÁ 1!").
- [ ] Permite elegir color y talle por unidad (ver P-07) y no permite elegir una combinación sin stock.
- [ ] Si la variante tiene precio propio, se muestra ese precio; si no, el del producto.
- [ ] Al agregar, el contador del carrito se actualiza.

### F-03: Carrito
**Prioridad:** Alta

**Historia de usuario**
Como comprador, quiero ver mi carrito con descuentos y envío calculados antes de pagar.

**Criterios de aceptación**
- [ ] El carrito se guarda en `localStorage`; no existe tabla de carrito en la base.
- [ ] Al cargar el carrito y en el checkout, precios, stock y promociones se recalculan en el servidor; el precio guardado en el navegador nunca se usa para cobrar.
- [ ] **2x1 por unidades:** dado un carrito con un casco Negro M y un casco Rojo L del mismo producto con promoción "llevá 2 pagá 1", entonces se cobra 1 unidad aunque sean dos líneas distintas.
- [ ] Dado un carrito con 3 unidades en promoción 2x1, entonces se cobran 2 (ver P-06 sobre qué unidad es gratis y el alcance).
- [ ] Dado un subtotal igual o mayor al umbral de envío gratis configurado, entonces el envío es $0; si es menor, se cobra el costo de envío configurado.

### F-04: Checkout y creación del pedido
**Prioridad:** Alta

**Historia de usuario**
Como comprador, quiero completar mis datos y elegir cómo pagar y recibir para confirmar el pedido.

**Criterios de aceptación**
- [ ] Pide nombre, email, teléfono, DNI (opcional) y la forma de entrega: envío a domicilio (pide dirección), envío a sucursal de Correo Argentino (elegida de una lista filtrada por provincia) o retiro en el local (si está habilitado). Con retiro en el local el envío es $0.
- [ ] Ofrece los medios de pago habilitados: **transferencia** con cualquier forma de entrega, y **efectivo** solo con retiro en el local. Si se elige efectivo, la entrega queda fijada en retiro en el local.
- [ ] Si el medio de pago elegido tiene descuento habilitado, el resumen muestra el descuento como una línea aparte y el total ya descontado (F-15).
- [ ] Todos los campos se validan en el servidor con un esquema; un error se muestra junto al campo.
- [ ] Al confirmar, el pedido se crea en estado `PENDING_PAYMENT`, con número correlativo `RDX-000123` y un token público aleatorio.
- [ ] El stock **no** se descuenta al crear el pedido, pero el servidor rechaza el pedido si alguna variante no tiene stock suficiente en ese momento (P-04).
- [ ] Si hay un plazo de vencimiento configurado, el pedido guarda su fecha de vencimiento (P-05).
- [ ] El checkout tiene rate limit por IP; al superarlo, responde con un error claro.
- [ ] No hay ningún campo de tarjeta.

### F-05: Pago por transferencia
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] Tras confirmar, la página del pedido muestra CBU, alias y titular desde la configuración, el total (con el descuento por transferencia, si corresponde) y la instrucción de transferir indicando el número de pedido.
- [ ] Si además eligió retiro en el local, la página muestra también la dirección, los horarios y las instrucciones de retiro.
- [ ] Se ofrece un botón de WhatsApp para enviar el comprobante con el número de pedido precargado (ver P-12).
- [ ] El administrador confirma el pago desde el panel y el pedido pasa a `PAID`.

### F-06: Retiro en el local (efectivo o transferencia)
**Prioridad:** Alta

**Historia de usuario**
Como comprador, quiero retirar mi pedido en el local y pagarlo en efectivo al retirar o por transferencia antes de ir.

**Criterios de aceptación**
- [ ] Desde la configuración se habilita o deshabilita el retiro en el local y se cargan la dirección, los horarios y un texto con instrucciones. Sin dirección cargada, el retiro no se ofrece.
- [ ] El efectivo se habilita o deshabilita por separado y **solo** se ofrece con retiro en el local: no hay contra entrega. Con el retiro deshabilitado, el efectivo tampoco se ofrece.
- [ ] El servidor rechaza un pedido con efectivo y envío, y uno con un medio de pago o una entrega deshabilitados.
- [ ] Al confirmar, la página del pedido muestra número de pedido, total, dirección, horarios e instrucciones de retiro; con transferencia, también los datos bancarios.
- [ ] Un pedido con retiro en el local no genera envío en Correo Argentino ni pasa por `SHIPPED` (ver F-11).

### F-07: Seguimiento público
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] `/seguimiento` permite consultar con el link público (token) o con número de pedido + dato de verificación (ver P-16).
- [ ] Muestra solo estado del pedido, número de seguimiento y eventos del envío; **ningún dato personal** (nombre, dirección, teléfono, email, DNI).
- [ ] Si la API de Correo no responde o faltan credenciales, muestra "Sin seguimiento disponible" y la página no falla.

### F-08: Acceso al panel
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] Login con usuario y contraseña; contraseñas con hash bcrypt.
- [ ] Cookie de sesión `httpOnly`, `secure`, `sameSite`; expiración configurable; logout la invalida.
- [ ] Rate limit en login; tras varios intentos fallidos, se bloquea temporalmente.
- [ ] No existe registro público; todas las rutas `/admin` (excepto login) exigen sesión.

### F-09: ABM de catálogo
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] ABM de categorías y subcategorías, marcas, productos (galería ordenable), variantes por color y talle con stock y precio opcional.
- [ ] ABM de páginas de políticas (envío, devolución, privacidad, términos).

### F-10: Tags y promociones
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] Un tag tiene texto, color de fondo, color de texto y tipo (`badge` o `promo`), y opcionalmente una promoción asociada.
- [ ] Una promoción tiene tipo (`BUY_X_PAY_Y`, `PERCENTAGE`, `FREE_SHIPPING_OVER`), configuración en JSON validada por tipo y fechas de vigencia.
- [ ] Fuera de vigencia, la promoción no aplica y sus tags asociados no se muestran (ver P-08).

### F-11: Gestión de pedidos
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] Listado con filtro por estado y búsqueda (número, nombre, email, teléfono, tracking).
- [ ] Detalle con comprador, entrega, productos (con color y talle por línea), totales, pagos e historial.
- [ ] Transiciones válidas según la forma de entrega (P-28, aceptada). Cualquier otra se rechaza en el servidor:
  - Envío (domicilio o sucursal): `PENDING_PAYMENT → PAID → PREPARING → SHIPPED → DELIVERED`.
  - Retiro en el local pagado por transferencia: `PENDING_PAYMENT → PAID → PREPARING → DELIVERED`.
  - Retiro en el local pagado en efectivo: el admin registra el cobro y la entrega en el mismo momento (`PENDING_PAYMENT → PAID → DELIVERED`, dos entradas en el historial).
  - `CANCELLED` desde los estados que se definan en P-10.
- [ ] Cada cambio de estado queda en el historial con fecha, usuario y nota opcional.
- [ ] Al pasar a `PAID`, se descuenta el stock de cada variante en una transacción; si no alcanza, la transición se rechaza y se informa qué variante falta.
- [ ] Un pedido en `PENDING_PAYMENT` cuya fecha de vencimiento pasó se cancela automáticamente; el historial lo registra como cambio del sistema (P-05).

### F-12: Envíos con Correo Argentino
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] Al despachar, el panel crea la orden en Correo Argentino (`POST /orders`), guarda el número de seguimiento y el pedido pasa a `SHIPPED`.
- [ ] Permite descargar la etiqueta en PDF (`POST /labels`, formato `10x15`).
- [ ] Muestra el historial de eventos (`GET /tracking`) y un botón para copiar el link público de seguimiento y otro para compartirlo por WhatsApp.
- [ ] Permite cancelar la orden en Correo (`PATCH /orders/{trackingNumber}/cancel`) cuando corresponda.
- [ ] La lista de sucursales del checkout sale de `GET /agencies` filtrada por provincia y recepción de paquetes.
- [ ] Antes de operar se valida la credencial con `GET /auth`; todas las llamadas salen del servidor.
- [ ] Sin credenciales o con la API caída, el resto de la tienda y del panel funciona.

### F-13: Configuración de la tienda
**Prioridad:** Alta

**Criterios de aceptación**
- [ ] Edita: plazo en horas para cancelar pedidos impagos (vacío = sin cancelación automática), CBU, alias, titular, costo de envío, umbral de envío gratis, retiro en el local habilitado con dirección, horarios e instrucciones, efectivo habilitado, descuento por transferencia y descuento por efectivo (cada uno habilitado o no, con su porcentaje), teléfono y WhatsApp.
- [ ] Los datos bancarios se guardan en `store_settings` (base de datos), no en el repositorio.

### F-14: Newsletter
**Prioridad:** Media — **depende de P-13**

**Criterios de aceptación** (provisorios)
- [ ] El formulario guarda nombre y email; se rechazan emails inválidos y duplicados.

### F-15: Descuento por medio de pago
**Prioridad:** Alta

**Historia de usuario**
Como administrador, quiero ofrecer opcionalmente un descuento por pagar con transferencia o en efectivo.

**Criterios de aceptación**
- [ ] Desde la configuración, el descuento por transferencia y el descuento por efectivo se habilitan por separado, cada uno con su porcentaje (entre 0 y 100, validado en el servidor).
- [ ] Con el descuento deshabilitado o en 0 %, no se muestra.
- [ ] El descuento se calcula sobre el **subtotal de productos ya descontadas las promociones** (2x1, porcentaje) y se suma a ellas; no se aplica sobre el envío (P-29).
- [ ] Al elegir el medio de pago en el checkout, el total se recalcula y el descuento aparece como una línea aparte. El cálculo lo hace el servidor.
- [ ] El pedido guarda el porcentaje y el monto descontado vigentes al crearlo; un cambio posterior en la configuración no altera pedidos existentes.
- [ ] La ficha de producto, las tarjetas de producto y el carrito muestran solo el precio de lista: el descuento por medio de pago aparece recién en el checkout, al elegir el medio de pago (P-31).

## Pantallas principales

| Pantalla | Propósito | Funcionalidades |
|----------|-----------|-----------------|
| Home `/` | Vidriera: hero, beneficios, destacados, newsletter | F-01, F-14 |
| Listado `/productos`, `/productos/[categoría]` | Navegar por categoría y subcategoría | F-01 |
| Búsqueda `/buscar?q=` | Resultados de búsqueda | F-01 |
| Ficha `/producto/[slug]` | Ver y agregar al carrito | F-02 |
| Carrito `/carrito` | Revisar líneas, promos y envío | F-03 |
| Checkout `/checkout` | Datos, entrega y pago | F-04 |
| Pedido `/pedido/[token]` | Confirmación e instrucciones de pago o de retiro | F-05, F-06 |
| Seguimiento `/seguimiento` y `/seguimiento/[token]` | Estado del envío sin datos personales | F-07 |
| Contacto y políticas | Contacto, envío, devolución, privacidad, términos | F-09 |
| Admin: login, pedidos, catálogo, tags, promociones, páginas, configuración | Gestión | F-08 a F-13 |

## Integraciones
- **Correo Argentino, API Paq.ar 2.0** (manual "Plataforma de Integración – API 2.0", abril 2023). Test: `https://apitest.correoargentino.com.ar/paqar/v1/`; producción: `https://api.correoargentino.com.ar/paqar/v1/`, según `CORREO_ENV`. Autenticación con headers `Authorization: Apikey <CORREO_API_KEY>` y `agreement: <CORREO_AGREEMENT>`. Endpoints: `/auth`, `/orders`, `/orders/{trackingNumber}/cancel`, `/labels`, `/tracking`, `/agencies`. Acceso: lo provee el cliente (P-18).
- No hay pasarela de pago.

## Restricciones técnicas
Indicadas por el cliente:
- Next.js (App Router) con TypeScript; server actions o route handlers.
- PostgreSQL con Prisma; usar `prisma/schema.prisma` provisto **tal cual** como punto de partida; migraciones con `prisma migrate dev`.
- Docker: `docker-compose.yml` para desarrollo (app + Postgres), `Dockerfile` de producción (Next standalone, usuario sin root), compose de producción separado. `output: "standalone"`.
- Deploy en un VPS de Contabo con Docker Compose detrás de Caddy (HTTPS).
- Validación de todos los inputs en servidor (zod), rate limit en login y checkout, cabeceras de seguridad, secretos en variables de entorno documentadas en `.env.example`.
- Estilo visual replicado de la tienda actual: ver `referencia-visual.md` en esta carpeta.

## Fuera de alcance
- Pagos con tarjeta o pasarelas (Mercado Pago, etc.) y cuotas.
- Cuentas de cliente (registro / login de compradores), salvo que P-11 diga lo contrario.
- Facturación electrónica (ARCA/AFIP), salvo que P-21 diga lo contrario.
- Cotización de envío por peso o destino contra la API de Correo (el costo es fijo y configurable).
- Aviso al comprador de que el pedido está listo para retirar: se gestiona por fuera de este sistema (P-30).
- App móvil.

## Preguntas abiertas

### Bloqueantes

| # | Pregunta | Para quién | Respuesta | Estado |
|---|----------|------------|-----------|--------|
| P-01 | El repo `Ficuu/rdxmotos` está vacío: **no existe `prisma/schema.prisma`**. ¿Pueden subirlo o pasarlo? El modelo de datos depende de él. | Cliente | No había esquema: se crea desde cero (Prisma 7, PostgreSQL) y se valida con una migración real. | Respondida |
| P-02 | **Efectivo**: ¿retiro en local, contra entrega o ambos? | Cliente | Solo retiro en el local, configurable desde el panel (habilitado, dirección, horarios, instrucciones). | Respondida |
| P-03 | **Precio unitario con 2x1**: hoy el producto "CASCO HALCÓN RH5 2X1" vale $89.990 por **los dos** cascos (tachado $179.980, 50% OFF). En el modelo nuevo cada casco es una unidad: ¿cuál es el precio de **un** casco suelto? ¿Qué precio tachado y qué % OFF se muestran en la ficha cuando aplica 2x1? | Cliente | Precio de lista de un casco: $89.990 (el precio actual del par). Con el 2x1, dos cascos cuestan $89.990. El tachado y el % OFF se muestran solo si el producto tiene precio anterior cargado. | Respondida |
| P-04 | **Stock al pasar a PAID**: entre la creación del pedido y el pago, dos compradores pueden pedir la última unidad. Con efectivo el pago ocurre recién al retirar, así que el riesgo dura hasta que el comprador va al local. ¿Se acepta ese riesgo? Propuesta: el checkout valida stock disponible al crear el pedido y la transición a PAID se rechaza si ya no alcanza, avisando al admin. | Cliente | Se acepta la propuesta: el checkout valida el stock al crear el pedido y el paso a PAID se rechaza si ya no alcanza, avisando al admin. | Respondida |
| P-05 | **Vencimiento de pedidos impagos**: ¿un pedido en PENDING_PAYMENT se cancela solo después de N horas o días? ¿O siempre a mano? | Cliente | Sí, se cancelan solos. El plazo en horas se configura desde el panel; vacío = sin cancelación automática. Aplica también al plazo de retiro. | Respondida |

### Reglas de negocio

| # | Pregunta | Para quién | Respuesta | Estado |
|---|----------|------------|-----------|--------|
| P-06 | **Alcance del 2x1**: ¿aplica solo entre unidades del mismo producto, o entre todos los productos con ese tag (por ejemplo un RH5 + un H5)? Si los precios difieren, ¿la unidad gratis es la más barata? Con 3 unidades, ¿se cobran 2? | Cliente | | Abierta |
| P-07 | **Selector por unidad**: la captura muestra un selector de color y un talle por unidad ("Talle Casco 1", "Talle Casco 2"), pero el brief dice que cada casco puede tener su propio color y talle. ¿Color y talle por unidad, o color único y talle por unidad? | Cliente | | Abierta |
| P-08 | **Combinación de promociones**: ¿el 2x1 se combina con un descuento porcentual? ¿El envío gratis sobre monto se calcula sobre el subtotal antes o después del 2x1? El badge "ENVÍO GRATIS" del producto, ¿es envío gratis para ese producto sin importar el monto? | Cliente | | Abierta |
| P-09 | **Descuento por transferencia o efectivo**: ¿hay precio especial por medio de pago? | Cliente | Sí: descuento opcional para transferencia y para efectivo, configurable (F-15). | Respondida |
| P-10 | **Cancelación**: ¿desde qué estados se puede cancelar (¿también PAID, PREPARING, SHIPPED?)? Si se cancela un pedido pagado, ¿se repone el stock automáticamente? ¿Cómo se registra la devolución del dinero? | Cliente | | Abierta |
| P-11 | La barra superior actual tiene "Crear cuenta / Iniciar sesión". Sin cuentas de cliente, ¿qué links van ahí? Propuesta: "Seguí tu pedido" y WhatsApp. | Cliente | | Abierta |
| P-12 | **Comprobante de transferencia**: ¿el comprador lo manda por WhatsApp o lo sube en la web? | Cliente | | Abierta |
| P-13 | **Newsletter**: ¿dónde se usan los suscriptores (exportar CSV, herramienta de email marketing)? ¿Hay que enviar emails transaccionales (pedido creado, pago confirmado, despachado)? Si sí, ¿qué proveedor de email? | Cliente | | Abierta |
| P-14 | Productos sin stock: ¿se muestran como "Sin stock" o se ocultan? | Cliente | | Abierta |
| P-15 | **Envío**: hoy se anuncia "Entregas gratis a todo el país". ¿Costo fijo único o distinto para domicilio y sucursal? ¿Cuál es el umbral de envío gratis? | Cliente | | Abierta |
| P-16 | El seguimiento por número de pedido, ¿pide un segundo dato (email o últimos dígitos del teléfono) para evitar que alguien recorra números? | Cliente | | Abierta |
| P-17 | **DELIVERED**: ¿se marca a mano o automáticamente cuando el tracking de Correo informa la entrega? | Cliente | | Abierta |
| P-27 | ¿Se puede elegir **retiro en el local pagando por transferencia**, o el retiro es exclusivo del efectivo? | Cliente | El retiro admite efectivo y transferencia. El efectivo sigue siendo solo con retiro. | Respondida |
| P-28 | **Estados de un pedido con retiro**: no pasa por `SHIPPED`. Propuesta: `PENDING_PAYMENT → PAID → PREPARING → DELIVERED`; si paga en efectivo al retirar, el admin marca `PAID` y `DELIVERED` en el mismo momento. | Cliente | Propuesta aceptada (F-11). | Respondida |
| P-29 | **Alcance del descuento por medio de pago**: ¿sobre qué base se calcula y se combina con las promociones? | Cliente | Sobre el subtotal ya descontadas las promociones; se suma a ellas. No aplica al envío. | Respondida |
| P-30 | **Retiro en el local**: ¿hay que avisarle al comprador cuando el pedido está listo para retirar? | Cliente | Sí, pero se gestiona por fuera de este sistema (fuera de alcance). El plazo para retirar sigue en P-05. | Respondida |
| P-31 | ¿La ficha de producto muestra el precio con descuento por transferencia como referencia ("$X con transferencia"), como hace Tiendanube? | Cliente | No: solo el precio de lista. | Respondida |
| P-32 | ¿Cuántas horas de plazo se cargan al arrancar para cancelar pedidos impagos? (Se puede cambiar desde el panel.) | Cliente | 48 horas. | Respondida |

### Contenido, datos y operación

| # | Pregunta | Para quién | Respuesta | Estado |
|---|----------|------------|-----------|--------|
| P-18 | **Correo Argentino**: ¿tienen contrato con acuerdo (`agreement`) y API key de test? ¿Pueden compartir el PDF del manual API 2.0 (los campos exactos del alta de orden dependen de él)? Hacen falta también los datos del remitente (dirección de despacho) y peso y medidas por producto o por tipo de paquete. | Cliente | | Abierta |
| P-19 | **Migración del catálogo**: ¿se importan productos, imágenes y textos de políticas desde Tiendanube (exportación CSV), o se cargan a mano? ¿Hay que redirigir las URLs viejas? | Cliente | | Abierta |
| P-20 | **Logo**: el sitio actual solo tiene un WEBP de 480×192. ¿Hay un original vectorial (SVG/AI/PDF)? | Cliente | | Abierta |
| P-21 | **Requisitos legales**: ¿se mantiene el "Botón de arrepentimiento" y el link a Defensa del Consumidor que tiene el footer actual? ¿Hace falta el QR de datos fiscales o facturación? | Cliente | | Abierta |
| P-22 | **Hero y banners**: ¿se administran desde el panel (no está en la lista de ABM)? Hoy hay un solo slide. | Cliente | | Abierta |
| P-23 | **Textos**: la barra de promo actual dice "ENVÍO GRATIS Y 3 CUOTAS SIN INTERÉS…" y el beneficio de pago dice "Tarjetas de débito, crédito…". Sin tarjetas, ¿qué textos van? ¿Se editan desde el panel? | Cliente | | Abierta |
| P-24 | **Infraestructura**: ¿dominio definitivo? ¿El VPS de Contabo ya existe? ¿Dónde se guardan las imágenes de productos (volumen del VPS u Object Storage)? ¿Qué política de backups de la base? | Cliente | | Abierta |
| P-25 | ¿Cuántos administradores habrá? ¿Hace falta distinguir roles (por ejemplo, solo despacho)? | Cliente | | Abierta |
| P-26 | Formato del número de pedido: ¿6 dígitos con ceros a la izquierda empezando en `RDX-000001`, o continúa la numeración de Tiendanube? | Cliente | | Abierta |

## Registro de cambios

| Versión | Fecha | Autor | Cambio | Aprobado por |
|---------|-------|-------|--------|--------------|
| 0.1     | 2026-12-05 | Analista | Versión inicial a partir del brief y del relevamiento de la tienda actual | — |
| 0.2     | 2026-12-05 | Analista | P-02 respondida: efectivo solo con retiro en el local, configurable. Se reescribe F-06, se ajustan F-04, F-13 y P-04, y se agregan P-27 y P-28 | — |
| 0.3     | 2026-12-05 | Analista | P-09, P-27 y P-28 respondidas: retiro en el local con efectivo o transferencia, descuento opcional por medio de pago (nueva F-15) y estados por forma de entrega. Se agregan P-29 y P-30. La especificación pasa al repo de la cuadrilla | — |
| 0.4     | 2026-12-05 | Analista | P-29 y P-30 respondidas: descuento sobre el subtotal con promociones, sin envío; aviso de retiro fuera de alcance. Se agrega P-31 | — |
| 0.5     | 2026-12-05 | Analista | P-31 respondida: la ficha muestra solo el precio de lista; el descuento por medio de pago se ve en el checkout | — |
| 0.6     | 2026-12-05 | Analista | P-01, P-03, P-04 y P-05 respondidas: esquema creado desde cero, precio unitario del casco, validación de stock al crear el pedido y cancelación automática configurable. Se agrega P-32 | — |
| 1.0     | 2026-12-05 | Analista | P-32 respondida (48 horas). Especificación aprobada | Responsable del proyecto |

## Estado
**APROBADO**
<!-- BORRADOR: en elaboración o con cambios pendientes de aprobación.
     APROBADO: revisado y aprobado por un humano. Cualquier cambio posterior la devuelve a BORRADOR. -->
