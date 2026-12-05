# Decisiones del proyecto: rdxmotos

Formato y estados como en `docs/decisiones.md` de la cuadrilla. Las decisiones tomadas por un agente quedan en **PROPUESTA** hasta que un humano las acepte.

## ADR-001: Dinero en centavos enteros en la lógica y Decimal en la base
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Contexto: los cálculos con decimales de punto flotante redondean mal; un `Int` en centavos en la base limita cada monto a unos $21 millones.
- Decisión: columnas `Decimal(14,2)`; la lógica de precios (`lib/pricing`) trabaja con enteros en centavos y redondea al centavo en cada descuento.
- Consecuencias: una conversión al leer y escribir la base; cálculos exactos y testeables.

## ADR-002: Motor de precios puro y recalculado en el servidor
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Contexto: el carrito vive en `localStorage` y el navegador no es confiable.
- Decisión: funciones puras sin acceso a la base calculan subtotal → promociones → descuento por medio de pago → envío → total. El navegador las usa para la vista previa; el servidor recarga precios, stock y promociones desde la base y recalcula antes de crear el pedido.
- Consecuencias: un solo cálculo, cubierto por tests; el precio guardado en el navegador nunca se usa para cobrar.

## ADR-003: Alcance de las promociones por tags
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Contexto: un tag puede estar asociado a una promoción (especificación F-10).
- Decisión: cada promoción tiene `scope` en su configuración: `TAGGED` (por defecto) aplica a los productos con algún tag asociado a la promoción; `ALL`, a todos. `FREE_SHIPPING_OVER` con `TAGGED` da envío gratis a todo el pedido si incluye algún producto con el tag y se alcanza el mínimo (con mínimo 0 es el badge "ENVÍO GRATIS"). La configuración JSON se valida con zod por tipo; una configuración inválida se ignora y se informa en el log.
- Consecuencias: el admin define el alcance etiquetando productos; no hace falta otra tabla.

## ADR-004: Sesión del panel en base con token opaco
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Decisión: la cookie (`httpOnly`, `secure`, `sameSite=lax`) lleva un token aleatorio de 32 bytes; la base guarda su hash SHA-256 y el vencimiento. Logout y revocación son inmediatos.

## ADR-005: Rate limit en memoria
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Contexto: la app corre como una sola instancia en el VPS.
- Decisión: ventana deslizante en memoria por IP para login y checkout, detrás de una interfaz reemplazable por Postgres o Redis si se escala.
- Consecuencias: el límite se reinicia si se reinicia el contenedor; aceptable para una instancia.

## ADR-006: Stock condicionado y cancelación automática
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Decisión: al pasar a `PAID`, `UPDATE … SET stock = stock - n WHERE id = … AND stock >= n` por variante en una transacción; si alguna no alcanza se revierte todo. Los pedidos impagos se cancelan solos al pasar `expires_at` (48 h por defecto, configurable): la cancelación corre al consultar pedidos en el panel y en una tarea periódica dentro de la app.

## ADR-007: Cliente de Correo Argentino tolerante a fallas
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Decisión: timeout corto; sin reintento automático de `POST /orders`; tracking cacheado en `shipment_events`; sucursales cacheadas 24 h en memoria. Cualquier error se muestra como "Sin seguimiento disponible" sin romper la página.

## ADR-008: Supuestos de trabajo para preguntas abiertas que no bloquean
- Fecha: 2026-12-05
- Estado: PROPUESTA
- Contexto: la especificación se aprobó con preguntas abiertas que no frenan el desarrollo. Para no detenerlo se trabaja con estos supuestos, que se cambian si la respuesta es otra.
- Decisión:
  - P-06: el 2x1 agrupa todas las unidades de los productos con el tag de la promoción; se bonifican `floor(n / buy) × (buy − pay)` unidades, empezando por las más baratas y, a igual precio, por las últimas agregadas ("el segundo es gratis").
  - P-07: color y talle se eligen por unidad (cada unidad es una línea del carrito).
  - P-08: las promociones de producto se aplican en orden (primero `BUY_X_PAY_Y`, después `PERCENTAGE` sobre lo que queda); una unidad bonificada no recibe otro descuento y, si varios porcentajes aplican a una unidad, se usa el mayor. El umbral de envío gratis se compara con el subtotal después de promociones. El badge "ENVÍO GRATIS" se arma con una promoción `FREE_SHIPPING_OVER` de mínimo 0 asociada al tag (ver ADR-003).
  - P-10: se puede cancelar desde `PENDING_PAYMENT`, `PAID` y `PREPARING`; si el pedido estaba pagado, el stock se repone. La devolución del dinero se registra como nota.
  - P-11: la barra superior muestra "Seguí tu pedido" y WhatsApp.
  - P-12: el comprobante se envía por WhatsApp con el número de pedido precargado.
  - P-13: sin emails transaccionales; los suscriptores se exportan en CSV desde el panel.
  - P-14: los productos sin stock se muestran con la leyenda "Sin stock" y sin botón de compra.
  - P-15: un solo costo de envío para domicilio y sucursal.
  - P-16: el seguimiento por número de pedido pide también el email del comprador.
  - P-17: `DELIVERED` se marca a mano; el panel sugiere hacerlo cuando el tracking informa la entrega.
  - P-22: los slides del hero se administran desde el panel.
  - P-23: la barra de promo y los textos de beneficios se editan desde la configuración.
  - P-25: un solo rol de administrador.
  - P-26: la numeración arranca en `RDX-000001`.
- Consecuencias: P-18 (credenciales y datos de Correo), P-19 (migración del catálogo), P-20 (logo vectorial), P-21 (requisitos legales) y P-24 (dominio, imágenes y backups) siguen abiertas y se resuelven antes del despliegue.
