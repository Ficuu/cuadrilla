# Referencia visual: tienda actual en Tiendanube

> **Estado:** BORRADOR · Relevamiento del 2026-12-05 sobre la tienda actual (tema "Style" de Tiendanube).
> Insumo para el agente de diseño (`diseno.md` de esta carpeta y tokens). Los valores salen de la hoja de colores del tema (`dart-main-color-*.css`) y del HTML publicado; no son inventados.
> No se copian teléfono, email, CUIT ni otros datos de contacto: se cargan desde la configuración de la tienda.

## Logo
- Fuente: `logo-…-480-0.webp` del CDN de la tienda, 480×192 px, fondo blanco.
- Contenido: "RDX" en blanco sobre tres bloques rojos inclinados y "MOTOS" en rojo debajo.
- Rojo medido en el logo: **#F10203** (≈ #F00).
- Pendiente: original vectorial (P-20 de la especificación). Hasta tenerlo, se usa el WEBP sin modificar.

## Paleta (variables del tema)

| Uso en el tema | Valor | Token propuesto |
|----------------|-------|-----------------|
| Acento / secundario (`.text-accent`, `.label-accent`, `.badge-secondary`, `.cart-total`) | `#FF0000` | `--color-accent` |
| Borde inferior de botón primario | `#CC0000` | `--color-accent-dark` |
| Botón primario | degradado `rgba(255,0,0,.7)` → `rgba(255,0,0,.9)`, texto `#FFF`, borde inferior 4px `#CC0000` | — |
| Primario (`.text-primary`, `.label-primary`, `.badge`, links) | `#000000` | `--color-primary` |
| Botón secundario | degradado `rgba(0,0,0,.7)` → `rgba(0,0,0,.9)`, texto `#FFF` | — |
| Texto general | `#36393D` | `--color-text` |
| Fondo | `#FFFFFF` | `--color-bg` |
| Bordes y separadores | `#ECF0F1` | `--color-border` |
| Fondo gris suave (`.textbanner-text`) | `hsl(0,0%,97%)` = `#F7F7F7` | `--color-bg-muted` |
| Barra de promo (`.section-advertising`) | fondo `#000`, texto `#FFF` | — |
| Header y navegación | fondo `#FFF`, links `#36393D`, ítem activo `#000` en negrita; submenú hover fondo `#000`, texto `#FFF` | — |
| Footer y footer legal | fondo `#36393D`, texto y links `#FFF` | `--color-footer` |
| Precio tachado (`.price-compare`) | `rgba(54,57,61,.6)` con `line-through` | — |
| Botón flotante de WhatsApp | `#4DC247`, circular | `--color-whatsapp` |

### Contraste (WCAG 2.2 AA)
- Blanco sobre `#FF0000`: **4,0:1**. No llega a 4,5:1 para texto normal; sí alcanza para texto grande o negrita ≥ 14 pt (3:1).
- Blanco sobre `#CC0000`: 5,89:1. Blanco sobre `#36393D`: 11,61:1.
- Decisión para diseño: usar `#FF0000` en fondos de botón con texto en negrita mayúscula (como hoy) y badges; para texto rojo sobre blanco en tamaño normal, evaluar `#CC0000`.

## Tipografía
- **Montserrat** (Google Fonts, pesos 300, 400 y 700). Licencia SIL Open Font License: compatible. Se autohospeda con `next/font`.
- Cuerpo: 14 px, color `#36393D`.
- Títulos `h1`–`h6`: mayúsculas, negrita, `letter-spacing: 2px`. Títulos de sección centrados con líneas a los costados (`#ECF0F1`). Título 28 px; subtítulo 18 px en mayúsculas.
- Botones: alto 50 px, `letter-spacing: 2px`, mayúsculas, radio 4 px, 14 px.
- Textos chicos (barra superior, breadcrumb, badges): 12 px.
- La descripción del producto usa "Bebas Neue" dentro del HTML cargado por el cliente; no es parte del tema.

## Estructura relevada

### Barra superior
- Texto de promo actual: "ENVÍO GRATIS Y 3 CUOTAS SIN INTERÉS SOLO POR ESTA SEMANA 🔥" (con tarjetas; hay que reemplazarlo, ver P-23).
- Links de cuenta: "Crear cuenta" e "Iniciar sesión" (ver P-11).

### Header
- Logo a la izquierda, navegación centrada, buscador y carrito con contador.
- Navegación actual: Inicio · Productos · Indumentaria · Halcón · Contacto · Seguimiento de envío (hoy apunta al formulario de Correo Argentino) · Políticas de Envío · Política de Devolución · Política de Privacidad · Términos del Servicio.
- En el brief, "Indumentaria" y "Halcón" pasan a ser subcategorías y marca dentro de "Productos".

### Home
- Carrusel hero: hoy tiene **un solo slide**.
- Beneficios (texto actual): "Enviamos tu compra / Entregas gratis a todo el país" · "Pagá como quieras / Tarjetas de débito, crédito, transferencia o efectivo" · "Comprá con seguridad / Tus datos siempre protegidos".
- "Destacados": tarjetas con imagen, badges circulares, nombre, precio, precio tachado y % OFF. Productos actuales: "CASCO HALCÓN RH5 2X1" ($89.990, antes $179.980, 50% OFF) y "CASCO HALCÓN H5 2X1" ($79.990, antes $159.980, 50% OFF).
- Newsletter: "Suscribite y recibí todas nuestras novedades!" con nombre y email.

### Footer
- Columnas: Navegación (mismos links del header), Medios de pago, Formas de envío, Contactanos (teléfono, email, ciudad), Información legal (copyright con razón social y CUIT).
- Redes: Instagram y Facebook.
- Link de reclamos y link a Defensa del Consumidor (ver P-21).

### Ficha de producto (ejemplo "CASCO HALCÓN RH5 2X1")
- Galería de 9 imágenes.
- Precio $89.990,00, tachado $179.980,00, etiqueta "50% OFF".
- Badges circulares de 60×60 px superpuestos arriba a la izquierda de la imagen, texto en mayúsculas de 11 px:
  - promo ("2x1"): fondo rojo (`label-accent`);
  - envío ("Envío gratis"): fondo negro (`label-primary-dark`).
- Selectores: Talle (S, M, L, XL) y Color (Negro, Rosa, Blanco), más campos "Talle Casco 1" y "Talle Casco 2" (S, M, L, XL). El producto tiene 12 variantes (talle × color).
- Descripción: "PROMOCIÓN 2X1 … Elegí el color y el talle de cada uno … LOS DOS CASCOS POR $89.990".
- Botón "Agregar al carrito". Variantes sin stock tachadas en diagonal.

**Diferencia de modelo:** en Tiendanube el 2x1 es un producto que representa el par. En la web nueva cada casco es una unidad y el 2x1 es una promoción que cuenta unidades (P-03, P-06, P-07).
