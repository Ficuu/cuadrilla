# Sistema visual: rdxmotos

- **Estado:** BORRADOR
- **Fuente:** `referencia-visual.md` (relevamiento de la tienda actual).
- **Implementación:** `src/app/globals.css` (tokens y componentes base) y `src/app/admin/admin.css` (panel), en el repo del cliente.

## 1. Principios

1. **Continuidad con la marca.** La tienda nueva tiene que sentirse igual que la actual: negro, blanco y rojo, Montserrat, títulos en mayúsculas con espaciado ancho.
2. **Accesibilidad por encima de la copia exacta.** Donde un color de la tienda actual no llega al contraste AA de WCAG 2.x, se ajusta lo mínimo para cumplirlo (ver sección 3).
3. **Sin dependencias externas.** La tipografía se sirve desde el propio servidor (sin Google Fonts) y la política de seguridad de contenido solo permite recursos propios.

## 2. Tokens

### Color

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-accent` | `#FF0000` | Rojo de marca. Solo para superficies sin texto encima (fondos decorativos, el anillo de foco con transparencia). |
| `--color-accent-button` | `#E60000` | Fondo del botón principal con texto blanco (4,8:1). Degradé hasta `#D90000` y borde inferior `#B30000`. |
| `--color-accent-dark` | `#CC0000` | Texto rojo sobre blanco, links destacados, bordes y precios en oferta (5,9:1). |
| `--color-primary` | `#000000` | Títulos, botón secundario, barra lateral del panel. |
| `--color-text` | `#36393D` | Texto de cuerpo (11,6:1). |
| `--color-text-muted` | `#5F6368` | Texto secundario, ayudas de campos (6,3:1). |
| `--color-bg` / `--color-bg-muted` | `#FFFFFF` / `#F7F7F7` | Fondo de página y fondo de secciones o del panel. |
| `--color-border` | `#ECF0F1` | Separadores decorativos (no delimitan controles). |
| `--color-border-strong` | `#8C8F94` | Bordes de campos, chips y botones de contorno (3,2:1). |
| `--color-footer` | `#36393D` | Fondo del pie. |
| `--color-whatsapp` | `#4DC247` | Botón de WhatsApp. |
| Estados | éxito `#1E7E34`, aviso `#8A5A00`, error `#B00020`, info `#1D4F91` | Cada uno con su fondo claro; texto y fondo superan 4,5:1. |

### Tipografía

- **Familia:** Montserrat 300, 400 y 700 (`@fontsource/montserrat`), con Helvetica y Arial de respaldo.
- **Escala:** 11 px (badges), 12 px (barra superior, breadcrumb, ayudas), 14 px (cuerpo), 16 px, 18 px (subtítulos), 22 px, 28 px (títulos).
- **Títulos y botones:** mayúsculas, peso 700, `letter-spacing: 2px`.

### Espacios, radios y sombras

- **Espacios:** 4, 8, 12, 16, 24, 32 y 48 px (`--space-1` a `--space-7`).
- **Radios:** 4 px en general y 8 px en tarjetas grandes.
- **Sombras:** `--shadow-sm` para tarjetas y `--shadow-md` para elementos flotantes.
- **Contenedor:** máximo 1200 px.

## 3. Decisiones de contraste

| Caso | Tienda actual | Decisión | Motivo |
|------|---------------|----------|--------|
| Botón principal con texto blanco | Fondo `#FF0000` (4,0:1) | Fondo `#E60000` → `#D90000` (≥ 4,8:1) | El texto del botón mide 14 px: necesita 4,5:1. La diferencia de tono casi no se nota. |
| Hover de botones | Baja la opacidad (aclara) | `filter: brightness(0.9)` (oscurece) | Aclarar bajaba el contraste por debajo de 4,5:1. |
| Texto rojo sobre blanco | `#FF0000` | `#CC0000` | 5,9:1. |
| Texto secundario | Gris con 60 % de opacidad (≈ 3,6:1) | `#5F6368` sólido (6,3:1) | El texto chico necesita 4,5:1. |
| Bordes de campos | Gris translúcido (1,4:1) | `#8C8F94` (3,2:1) | WCAG 1.4.11 pide 3:1 para los límites de los controles. |
| Tags configurables | Sin control | El panel avisa si el texto queda por debajo de 4,5:1 | Los colores los elige el comercio; el aviso no impide guardar. El "2X1" blanco sobre `#FF0000` actual da 4,0:1 y muestra el aviso: queda a criterio del cliente. |

## 4. Componentes base

- **Botones:**
  - `.btn-primary`: rojo; una sola acción principal por bloque.
  - `.btn-secondary`: negro; acciones secundarias, por ejemplo "Guardar imágenes".
  - `.btn-outline`: acciones de bajo peso.
  - `.btn-danger`: eliminar o cancelar, siempre con confirmación.
  - `.btn-link`.
  - `.btn-whatsapp`.
  - Modificadores `.btn-sm` y `.btn-block`.
  - Altura mínima 50 px (36 px en `.btn-sm`) para que sean fáciles de tocar.
- **Campos:**
  - `.field` con `label` visible siempre (nunca solo placeholder), ayuda `.field-hint` y error `.field-error`.
  - El error se asocia con `aria-invalid` y `aria-describedby`.
  - Los formularios conservan lo escrito cuando la validación falla.
- **Alertas:** `.alert-success`, `.alert-error`, `.alert-warning` y `.alert-info`, con borde izquierdo de 4 px. Llevan `role="status"` o `role="alert"`.
- **Precio:** precio de lista; si hay precio anterior, se muestra tachado con "% OFF" en rojo oscuro. Para lectores de pantalla, el precio tachado se anuncia como "Antes".
- **Badges:** círculo de 60 px sobre la imagen (`.badge-circle`) y texto de promoción (`.promo-text`), con los colores del tag.
- **Estado de pedido:** pastilla `.status-<ESTADO>`:
  - Pendiente de pago: aviso.
  - Pagado y en preparación: info.
  - Despachado y entregado: éxito.
  - Cancelado: error.
- **Foco:** anillo rojo translúcido de 3 px (`--focus-ring`) en todos los controles.

## 5. Panel de administración

- **Estructura:**
  - Barra lateral negra de 240 px con el logo sobre fondo blanco.
  - Navegación en tres grupos: Ventas, Catálogo y Tienda. El ítem activo lleva un borde rojo a la izquierda.
  - Contenido sobre `#F7F7F7` en tarjetas blancas.
- **Grilla:** dos columnas, con la principal a 2/3 y la lateral a 1/3; una sola columna por debajo de 900 px. En celulares, la barra lateral pasa arriba y las tablas se desplazan de costado.
- **Listados:** chips de filtro con cantidad, búsqueda, tabla y paginación de 30 por página.
- **Acciones que cambian el estado de un pedido:** el resultado se muestra arriba de la página, porque el formulario que la disparó deja de mostrarse.
- **Acciones destructivas:** botón rojo y confirmación que explica las consecuencias, por ejemplo qué pasa con el stock o con los pedidos ya hechos.

## 6. Tienda pública

- **Estructura:**
  - Barra superior negra con el texto de promoción (editable), "Seguí tu pedido" y WhatsApp.
  - Cabecera blanca fija en escritorio: logo, menú (Inicio, Productos con desplegable de categorías y marcas, Seguimiento, Contacto), buscador y carrito con contador rojo.
  - Por debajo de 960 px: menú hamburguesa, y el buscador pasa a ocupar todo el ancho.
  - Pie gris oscuro (`--color-footer`) en cuatro columnas: navegación y políticas, medios de pago, formas de envío y contacto.
  - Botón flotante de WhatsApp abajo a la derecha.
- **Home:**
  - Carrusel a todo el ancho con proporción 1920 × 720. En celular usa una imagen vertical 4:5 si está cargada.
  - El carrusel avanza cada 6 s, se pausa con el mouse o el foco y no avanza con "reducir movimiento".
  - Debajo: hasta 4 beneficios con ícono rojo, "Destacados" con el título de líneas a los costados, y el newsletter sobre `--color-bg-muted`.
- **Grilla de productos:** 4 columnas, 3 por debajo de 1000 px y 2 en celular.
  - Cada tarjeta tiene imagen cuadrada con `object-fit: contain`. Al pasar el mouse muestra la segunda foto.
  - Badges circulares arriba a la izquierda (46 px en celular) y etiqueta negra "Sin stock" abajo a la derecha.
  - Debajo de la imagen: marca, nombre, precio centrado y texto de promo en el color del tag.
- **Ficha:** galería de 1,1 fracciones con miniaturas, información a la derecha y una sola columna por debajo de 900 px.
  - Color y talle se eligen con botones (pills); el elegido va en negro, y los que no tienen stock van tachados y deshabilitados.
  - Debajo del precio se muestra el precio con transferencia.
  - La cantidad se elige con un selector − / +.
- **Carrito y checkout:** contenido a la izquierda y resumen fijo de 360 px a la derecha.
  - Los descuentos van en verde (`--color-success`) como líneas aparte; el total va arriba de un separador.
  - El checkout tiene tres tarjetas numeradas (datos, entrega, pago). Las opciones son tarjetas con radio, y la elegida lleva borde negro.
- **Pedido y seguimiento:**
  - Los datos bancarios van en una lista con botones para copiar el monto, el alias y el CBU.
  - El plazo de pago va en un aviso amarillo y el comprobante se envía con un botón verde de WhatsApp.
  - Los pasos del pedido se muestran en una línea horizontal con puntos rojos al completarse, y en vertical en celular.

## 7. Pendiente

- **Logo vectorial (P-20):** hoy se usa el WEBP de la tienda actual.
- **Revisión del sistema visual por el humano responsable.** Sobre todo el ajuste del rojo del botón y el aviso de contraste en el tag "2X1".
