# Plan de trabajo y de archivos: Tienda RDX Motos

> **Estado:** BORRADOR · Se adelanta a pedido del cliente. Se confirma cuando la especificación (`especificacion.md`) esté APROBADA; hasta entonces no se escribe código.
> Los números P-NN remiten a las preguntas abiertas de la especificación.

## 1. Estructura de archivos del repo del cliente

Solo código, pruebas y configuración. La documentación de trabajo vive en esta carpeta del repo de la cuadrilla (ADR-007); el README técnico lo escribe el documentador en `docs/README.md` de esta carpeta y se copia al repo del cliente al entregar, sin referencias a la cuadrilla.

```
rdxmotos/
├── .env.example                  # todas las variables, sin valores reales
├── .gitignore · .dockerignore    # .env* ignorado salvo .env.example; uploads/ ignorado
├── docker-compose.yml            # desarrollo: app (next dev, hot reload) + postgres
├── docker-compose.prod.yml       # producción: app (standalone) + postgres + caddy
├── Dockerfile                    # multi-stage: deps → build → runner (node, usuario no root)
├── Caddyfile                     # HTTPS automático, HSTS, proxy a app:3000
├── next.config.ts                # output: "standalone", cabeceras de seguridad, imágenes
├── package.json · tsconfig.json · vitest.config.ts · eslint.config.mjs
├── prisma/
│   ├── schema.prisma             # creado y mergeado (PR #1)
│   ├── migrations/               # generadas con `prisma migrate dev`
│   └── seed.ts                   # admin inicial desde env, store_settings por defecto, páginas de políticas vacías
├── public/brand/                 # logo y favicon (P-20)
├── src/
│   ├── middleware.ts             # exige sesión en /admin/* excepto /admin/login
│   ├── app/
│   │   ├── layout.tsx            # fuente Montserrat (next/font), metadatos
│   │   ├── globals.css           # tokens de diseño (variables CSS)
│   │   ├── (store)/
│   │   │   ├── layout.tsx        # barra de promo, header, footer, botón WhatsApp
│   │   │   ├── page.tsx          # home: hero, beneficios, destacados, newsletter
│   │   │   ├── productos/page.tsx
│   │   │   ├── productos/[...categoria]/page.tsx
│   │   │   ├── producto/[slug]/page.tsx
│   │   │   ├── buscar/page.tsx
│   │   │   ├── carrito/page.tsx
│   │   │   ├── checkout/page.tsx
│   │   │   ├── pedido/[token]/page.tsx        # confirmación + instrucciones de pago
│   │   │   ├── seguimiento/page.tsx           # formulario de consulta
│   │   │   ├── seguimiento/[token]/page.tsx   # estado sin datos personales
│   │   │   ├── contacto/page.tsx
│   │   │   └── [pagina]/page.tsx              # políticas (envío, devolución, privacidad, términos)
│   │   ├── admin/
│   │   │   ├── login/page.tsx
│   │   │   └── (panel)/
│   │   │       ├── layout.tsx                 # menú lateral, verificación de sesión
│   │   │       ├── page.tsx                   # resumen: pedidos por estado
│   │   │       ├── pedidos/page.tsx           # listado, filtros, búsqueda
│   │   │       ├── pedidos/[id]/page.tsx      # detalle, pagos, estado, envío, historial
│   │   │       ├── productos/(page|nuevo|[id]).tsx   # con variantes y galería
│   │   │       ├── categorias/ · marcas/ · tags/ · promociones/ · paginas/
│   │   │       └── configuracion/page.tsx
│   │   └── api/
│   │       ├── cart/quote/route.ts            # recalcula carrito (precios, stock, promos, envío)
│   │       ├── agencies/route.ts              # sucursales de Correo para el checkout (cacheado)
│   │       ├── admin/orders/[id]/label/route.ts   # PDF de la etiqueta
│   │       └── health/route.ts
│   ├── actions/                  # server actions (validan con zod y verifican sesión)
│   │   ├── checkout.ts · newsletter.ts · tracking.ts
│   │   └── admin/ auth.ts · orders.ts · shipping.ts · products.ts · catalog.ts · promotions.ts · settings.ts
│   ├── components/
│   │   ├── ui/                   # Button, Input, Select, Badge (circular), Price, Modal, Toast
│   │   ├── store/                # TopBar, Header, NavMenu, SearchBox, CartIcon, HeroCarousel,
│   │   │                         # Benefits, ProductCard, ProductGallery, VariantPicker,
│   │   │                         # UnitPicker (talle/color por unidad), CartView, CheckoutForm, Footer
│   │   └── admin/                # DataTable, OrderStatusBadge, StatusChanger, TrackingTimeline,
│   │                             # CopyLinkButton, ProductForm, VariantGrid, TagForm, PromotionForm
│   ├── lib/
│   │   ├── env.ts                # lectura y validación de variables con zod (falla al arrancar si falta algo crítico)
│   │   ├── db.ts                 # PrismaClient único
│   │   ├── money.ts              # enteros en centavos, formato es-AR
│   │   ├── pricing/
│   │   │   ├── cart-totals.ts    # PURO: líneas → subtotal, promociones, descuento por medio de pago, envío, total
│   │   │   ├── promotions.ts     # PURO: BUY_X_PAY_Y por unidades, PERCENTAGE, FREE_SHIPPING_OVER
│   │   │   └── promotion-config.ts   # esquemas zod del JSON de config por tipo
│   │   ├── cart/storage.ts       # cliente: lectura/escritura en localStorage (solo ids y cantidades)
│   │   ├── orders/
│   │   │   ├── state-machine.ts  # PURO: transiciones válidas
│   │   │   ├── order-number.ts   # RDX-000123 desde una secuencia de Postgres
│   │   │   ├── create-order.ts   # transacción: recotiza, valida stock, crea pedido + líneas + historial
│   │   │   └── transition.ts     # cambia estado, descuenta/repone stock, registra historial
│   │   ├── correo/
│   │   │   ├── client.ts         # fetch con headers Apikey + agreement, timeout, URL según CORREO_ENV
│   │   │   ├── types.ts          # tipos de request/response (según manual, P-18)
│   │   │   ├── orders.ts · labels.ts · tracking.ts · agencies.ts
│   │   │   └── tracking-parser.ts   # PURO: respuesta de /tracking → eventos normalizados
│   │   ├── auth/ password.ts (bcrypt) · session.ts · require-admin.ts
│   │   ├── security/ rate-limit.ts · headers.ts
│   │   ├── validation/           # esquemas zod: checkout, producto, variante, tag, promoción, settings
│   │   └── settings.ts           # store_settings con valores por defecto
│   └── types/
├── tests/
│   ├── unit/
│   │   ├── cart-totals.test.ts       # totales, precio por variante, descuento por medio de pago, redondeo
│   │   ├── promo-buy-x-pay-y.test.ts # 2x1 por unidades: líneas con distinto color y talle, 3 unidades, vigencia
│   │   ├── free-shipping.test.ts     # umbral exacto, por debajo, por encima
│   │   ├── order-state.test.ts       # transiciones válidas e inválidas para envío y para retiro en el local
│   │   └── correo-tracking.test.ts   # parseo de eventos, respuestas vacías y con error
│   └── fixtures/correo/              # respuestas de ejemplo de la API (sin datos personales)
└── README.md                     # se copia al entregar desde proyectos/rdxmotos/docs/README.md
```

## 2. Variables de entorno (`.env.example`)

| Variable | Uso |
|----------|-----|
| `DATABASE_URL` | Conexión de Prisma |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Contenedor de Postgres |
| `APP_URL` | URL pública, para armar links de seguimiento |
| `SESSION_SECRET` | Firma de la cookie de sesión (≥ 32 bytes aleatorios) |
| `ADMIN_SEED_USERNAME`, `ADMIN_SEED_PASSWORD` | Solo para `prisma db seed`; no se usan en ejecución |
| `CORREO_ENV` | `test` o `prod` |
| `CORREO_API_KEY`, `CORREO_AGREEMENT` | Credenciales de Paq.ar |
| `UPLOADS_DIR` | Carpeta de imágenes de productos (P-24) |
| `DOMAIN` | Dominio para Caddy (solo producción) |

Datos bancarios, costo de envío, umbral, retiro en el local (habilitado, dirección, horarios, instrucciones), efectivo habilitado, descuentos por transferencia y por efectivo, teléfono y WhatsApp **no** van en env: viven en `store_settings`.

## 3. Decisiones técnicas propuestas
Se registran en `decisiones.md` de esta carpeta como PROPUESTA cuando se apruebe la especificación.

1. **Dinero en enteros (centavos)** en toda la lógica; en la base, `Decimal(14,2)`. Conversión solo al leer/escribir la base y al mostrar.
2. **Motor de precios puro** (`lib/pricing`), sin acceso a base, usado por el carrito (vista previa) y por el servidor (fuente de verdad al crear el pedido). Es lo que cubren los tests de totales, 2x1 y envío gratis.
3. **Orden de cálculo**: subtotal de productos → promociones (2x1, porcentaje) → descuento por medio de pago sobre ese resultado → envío (gratis por umbral o costo fijo; $0 con retiro) → total.
4. **2x1 por unidades**: se expanden las líneas en unidades, se agrupan por alcance de la promoción (P-06), se ordenan por precio y se bonifican `floor(n / X) * (X − Y)` unidades, empezando por las más baratas (propuesta, a confirmar en P-06).
5. **Sesión de admin en base**: la cookie guarda un id opaco y aleatorio; la base guarda su hash y vencimiento, así el logout y la revocación son inmediatos. Si el esquema no trae tabla de sesiones, se propone agregarla (P-01).
6. **Rate limit en memoria** (una sola instancia en el VPS), detrás de una interfaz para pasar a Postgres o Redis si se escala.
7. **Número de pedido** desde una secuencia de Postgres; **token público** de 32 bytes aleatorios en base64url.
8. **Stock**: al pasar a `PAID`, `UPDATE … SET stock = stock - n WHERE id = … AND stock >= n` por variante dentro de una transacción; si alguna falla, se revierte todo.
9. **Cliente de Correo**: timeout corto, sin reintento automático de `POST /orders` (para no duplicar envíos), estado del intento guardado antes de llamar. Tracking cacheado unos minutos; sucursales cacheadas 24 h. Cualquier error se traduce en "Sin seguimiento disponible".
10. **Cabeceras**: CSP, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` y `X-Content-Type-Options` desde `next.config.ts`; HSTS en Caddy.
11. **Tests** con Vitest.

## 4. Modelo de datos
Creado desde cero (P-01) y mergeado en el repo del cliente (`prisma/schema.prisma` y migración inicial). Prisma 7.10.1 con PostgreSQL; la URL de la base va en `prisma.config.ts`.

| Área | Tablas |
|------|--------|
| Panel | `admin_users`, `admin_sessions` (solo el hash del token) |
| Configuración y contenido | `store_settings` (fila única), `pages`, `hero_slides`, `newsletter_subscribers` |
| Catálogo | `categories` (árbol), `brands`, `products`, `product_images`, `product_variants`, `_product_categories` |
| Tags y promociones | `tags`, `promotions`, `_product_tags` |
| Pedidos | `orders`, `order_items`, `order_status_history`, `payments` |
| Envíos | `shipments`, `shipment_events` |

Puntos de diseño:
- Montos en `Decimal(14,2)`; la lógica trabaja en centavos enteros. Un `Int` en centavos limitaba los montos a unos $21 millones, poco margen con la inflación.
- Número de pedido con `autoincrement` (si hay que continuar la numeración de Tiendanube, P-26, se ajusta la secuencia en una migración).
- El alcance de `BUY_X_PAY_Y` y `PERCENTAGE` son los productos con un tag asociado a la promoción; el detalle (`scope`, `buy`, `pay`, `percent`, `minSubtotal`) va en el JSON de `config`, validado con zod.
- Totales, descuentos y promociones aplicadas se congelan en el pedido; las líneas copian nombre, color, talle y precio.
- `orders.expires_at` + `store_settings.unpaid_order_expiry_hours` para la cancelación automática (P-05).
- Peso y medidas por producto, opcionales hasta tener la definición de Correo (P-18); el envío guarda el paquete declarado.
- Sin roles de administrador por ahora (P-25).
- `hero_slides` existe para el carrusel; su ABM depende de P-22.

Verificación hecha: `prisma validate`, `prisma migrate dev` sobre PostgreSQL 16 (22 tablas) y prueba de humo con el cliente generado (pedido 2x1 con dos variantes, descuento de stock condicionado, envío con eventos y restricciones de borrado).

## 5. Tareas por agente (después de la aprobación)

| # | Tarea | Responsable | Depende de | Terminado cuando |
|---|-------|-------------|------------|------------------|
| T-01 | Base del proyecto: Next, TS, ESLint, Vitest, Docker dev, `.env.example`, cliente de Prisma sobre el esquema ya creado, seed | DevOps + Backend | — | `docker compose up` levanta app y base; `npm run check` y `npm test` pasan |
| T-02 | Tokens y componentes base desde `referencia-visual.md` | Diseño | Aprobación | `diseno.md` de esta carpeta y variables CSS en el repo del cliente |
| T-03 | Motor de precios, promociones y descuento por medio de pago, con tests | Backend + Tester | T-01, P-03, P-06, P-08, P-29 | Tests de totales, 2x1 y envío gratis en verde |
| T-04 | Máquina de estados (envío y retiro en el local), creación de pedido, stock en `PAID`, con tests | Backend + Tester | T-01, P-04, P-10, P-28 | Tests de transiciones en verde |
| T-05 | Auth de admin, sesión, rate limit, cabeceras | Backend | T-01 | Login, logout y bloqueo por intentos verificados |
| T-06 | Cliente de Correo (`auth`, `orders`, `cancel`, `labels`, `tracking`, `agencies`) y parser de tracking con tests | Backend | T-01, P-18 | Tests del parser en verde; `GET /auth` OK en test |
| T-07 | Tienda: home, listados, búsqueda, ficha, carrito, checkout, pedido, seguimiento, políticas | Frontend | T-02, T-03, T-04 | Criterios F-01 a F-07 cumplidos |
| T-08 | Panel: pedidos, envíos, catálogo, tags, promociones, páginas, configuración | Frontend + Backend | T-04, T-05, T-06 | Criterios F-08 a F-13 cumplidos |
| T-09 | Criterios de aceptación y checklist | QA | Aprobación | `qa.md` de esta carpeta publicado |
| T-10 | Flujo completo en el ambiente de test de Correo | Tester + QA | T-07, T-08, credenciales | Pedido creado → pagado → despachado → tracking → etiqueta PDF, con evidencia en `reportes/` de esta carpeta |
| T-11 | Auditoría de seguridad | Seguridad | T-10 | Sin hallazgos críticos ni altos abiertos |
| T-12 | `Dockerfile`, compose de producción, Caddy; guía de despliegue en Contabo y README en `docs/` de esta carpeta | DevOps + Documentador | T-11, P-24 | Staging desplegado y documentado |

## 6. Requisitos del entorno para la verificación
- La red del entorno de trabajo tiene que permitir `apitest.correoargentino.com.ar` (y luego `api.correoargentino.com.ar`), y las credenciales de test deben cargarse como secretos del entorno, nunca en el repo.
- Hoy `Ficuu/rdxmotos` y `Ficuu/cuadrilla` son **públicos**. En ningún caso se suben `.env`, datos bancarios, datos de compradores ni respuestas reales de Correo con datos personales; los fixtures se anonimizan.
