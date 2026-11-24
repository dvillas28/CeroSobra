# Investigación: armar el carrito de Jumbo con un enlace

- **Fecha de la verificación:** 2026-11-24
- **Pregunta:** ¿se puede entregar al usuario un enlace que deje un carrito de supermercado listo en *su propio* navegador, sin Playwright, sin scraping de carrito y sin pedirle claves?
- **Respuesta corta:** **Sí, en Jumbo (jumbo.cl)**, mediante una función interna del front, no documentada. **En Lider no** (bloquea peticiones automatizadas).

## 1. Resultados verificados

### 1.1 El enlace estándar de VTEX NO funciona en Jumbo
[VTEX documenta](https://newhelp.vtex.com/docs/tutorials/how-to-assemble-the-cart-url) `/checkout/cart/add?sku=…&qty=…&seller=…&sc=…`. En `www.jumbo.cl` (consultado con `curl`) estas rutas devuelven **404**:

- `/checkout/cart/add?sku=1&qty=1&seller=1&sc=1`
- `/api/checkout/pub/orderForm`
- `/api/catalog_system/pub/products/search?ft=leche`

El sitio es un front propio en **Next.js** (`assets.jumbo.cl/_next/…`); las imágenes de producto siguen viniendo de dominios VTEX (`vtexassets.com`, `vteximg.com.br`).

### 1.2 Pero el front de Jumbo implementa su propio "carrito por URL"
Leyendo los bundles JavaScript públicos de la home se encontró un componente `CartFromUrl` que, al cargar cualquier página, lee de la URL:

| Parámetro | Significado | Formato |
|---|---|---|
| `sku` | SKU de cada producto | lista separada por comas |
| `qty` (o `quantity`) | cantidad de cada producto, en el mismo orden | lista separada por comas; si falta o es inválida, usa 1 |
| `seller` | vendedor | lista separada por comas; si falta usa un valor por defecto del sitio |
| `action` | **efecto desconocido** (se lee, no se probó) | texto |

Luego llama a `addItems(..., { updateAll: true })`, abre el panel del carrito y borra esos parámetros de la URL.

### 1.3 Prueba real (sesión de invitado, sin cuenta ni compra)
URL abierta: `https://www.jumbo.cl/?sku=6697,6695&qty=2,1`

Resultado: el panel mostró **"2 productos (3 unidades)"**:
- SKU 6697 → *Leche Colun Entera 1 L* × 2 = **$2.160** (2 × $1.080).
- SKU 6695 → *Leche Colun Descremada 200 ml* × 1 = **$680**.

(La asignación de nombre al SKU 6695 la deduje del panel, no la conocía de antemano: es un recordatorio de que el SKU debe salir de una fuente confiable, ver 2.2.)

### 1.3 bis. Casos borde (probados el 2026-11-24, cada uno con almacenamiento y cookies del sitio borrados = carrito de invitado vacío)

| # | URL | Resultado observado |
|---|---|---|
| Control | `/?sku=6697&qty=1` | "1 producto (1 unidad)": Leche Colun Entera 1 L, $1.080 |
| a | `/?sku=6697,99999999&qty=1,1` (válido + **inexistente**) | **"Tu carro está vacío"**, estable durante 20 s. **No se agregó ni el SKU válido.** |
| b | `/?sku=6697,42271&qty=1,1` (válido + **agotado**) | "2 productos": la leche queda normal y el salmón (SKU 42271) aparece en una sección **"Productos no disponibles (1)"**. Jumbo lo avisa solo. |
| c | `/?sku=6697&qty=50` (**cantidad sobre cartLimit 12**) | "1 producto (50 unidades)", $54.000. **No limita a 12** en el carrito. Si el límite se aplica más adelante (checkout), no se probó. |

Conclusiones:
1. **Un SKU inexistente anula todo el enlace** (comportamiento todo o nada). Un SKU agotado, en cambio, se agrega y Jumbo lo marca como no disponible.
2. Esto coincide con la prueba combinada anterior (`?sku=42271,99999999,6690&qty=1,1,50`), que tampoco agregó nada: lo causó el SKU inexistente.
3. Un SKU **descontinuado** podría comportarse como inexistente (no se probó). Por eso el catálogo curado debe mantenerse al día.

### 1.4 Lider bloquea el acceso automatizado
`curl` a `https://www.lider.cl/` responde **307 → `/blocked`** (WAF). No se intentó esquivar. Se descarta Lider para este proyecto.

## 2. Cómo se obtienen los SKU

### 2.1 Dónde están
- En el HTML de la página de búsqueda (`/busqueda?ft=leche`) cada producto trae `items[].skuId`, `cartLimit` (12 en los casos vistos) y precios. Ejemplo: SKU `6697` = *Leche Colun Entera 1 L*.
- En la página de producto (`…/p`) el JSON-LD `Product` incluye el SKU. Ejemplo: *Salmón Ahumado En Caliente 200 g* → `42271`.
- La disponibilidad aparece en el JSON-LD como `schema.org/InStock` u `OutOfStock`.

### 2.2 Advertencia
En páginas de listado hay **otros `skuId` cercanos** (promociones tipo "Lleva 6"), así que extraer el SKU "de la vecindad del nombre" puede asignar uno equivocado (ocurrió al intentarlo con el salmón). Para armar el catálogo conviene **leer el SKU desde la página de cada producto** y verificar nombre y gramaje a mano.

### 2.3 No hay API pública de búsqueda confirmada
El front usa un endpoint interno (`POST /api/catalog`) que no se probó ni se documenta aquí. Por eso la decisión de diseño es un **catálogo curado** (ver sección 4).

## 3. Lo que NO se pudo determinar

- **Reproducción independiente del caso exitoso:** en el navegador del autor el carrito mostró *Leche Colun Descremada 200 ml* ×1 ($680) y *Leche Colun Entera 1 L* ×2 ($2.160), coincidente con la sección 1.3 (el plátano del carrito no provino de estos enlaces).
- Si el límite por producto (`cartLimit`, 12 en los casos vistos) se aplica en el checkout (exige login, no probado).
- Si un SKU **descontinuado** (que existió) se comporta como uno inexistente.
- Significado de `action` y de `seller`.
- Comportamiento con una sesión **iniciada** (el checkout exige login; no se ingresaron credenciales).
- Si el enlace respeta el local o la comuna elegidos por la persona.
- Si el acceso desde un servidor (p. ej. Vercel) a las páginas de producto se bloquea. Desde un computador personal con `curl` respondió 200.
- **Soporte del enlace para terceros.** La revisión de los términos publicados no aclaró si Jumbo autoriza o mantiene el enlace para apps externas (ver sección 6).

## 4. Decisiones de diseño derivadas

1. **Feature estrella = enlace a Jumbo.** La app genera un enlace `?sku=…&qty=…` que la persona abre en su navegador. El carrito queda en *su* sesión y ve sus propios precios. No se usa Playwright, no se manejan claves.
2. **Plan B documentado:** lista en la app con un enlace por producto (`https://www.jumbo.cl/<slug>/p`) por si el enlace de carrito cambia o deja de funcionar.
3. **Catálogo curado** de ~100-200 ingredientes comunes, cada entrada con: ingrediente, nombre del producto, SKU, URL de ficha, tamaño del envase (para calcular cuántos envases) y fecha de última verificación.
4. **Precio, stock y comuna quedan fuera de alcance** (decisión del autor): el usuario los ve en su carrito de Jumbo.
5. **Un solo SKU inexistente vacía el carrito completo** (sección 1.3 bis). Consecuencias para el diseño:
   - El catálogo se valida antes de entregar la app y se revisa cada cierto tiempo (fecha de última verificación por entrada). Una entrada obsoleta rompe el enlace de *todos* los usuarios.
   - La app muestra la lista exacta que envía y, si el carrito llega vacío, ofrece el **plan B** (un enlace por producto) en vez de dejar a la persona sin salida.
6. **SKU agotado = opción B:** Jumbo ya muestra "Productos no disponibles" en su propio carrito. La app solo avisa "revisa tu carrito" y muestra la lista enviada. Las alternativas por ingrediente (opción C) quedan como extensión.
7. **Cantidad:** el carrito acepta cantidades sobre el `cartLimit` sin limitarlas. La app debe calcular envases razonables (no confiar en que Jumbo corrija).
8. **Largo de la URL:** una lista semanal de ~40 ítems ocupa ~450 caracteres, muy por debajo de los límites habituales.

## 5. Notas de la prueba

- Se rechazaron las cookies no esenciales en el banner de Jumbo.
- Todas las pruebas se hicieron como **invitado**, sin cuenta. Al terminar se borraron el almacenamiento y las cookies del sitio en el navegador integrado, así que no quedó ningún carrito de prueba allí. Para aislar cada caso se repitió ese borrado antes de cada enlace.
- Comandos y fuentes: lectura del HTML y de los bundles JS públicos con `curl`; prueba funcional en el navegador integrado.

## 6. Revisión de los términos de Jumbo (INV-03)

- Se revisó el texto publicado el 2026-11-24. Los términos indican como última actualización el 3 de agosto de 2026. No se encontró una cláusula que autorice o prohíba expresamente la precarga del carrito mediante `?sku=…&qty=…` desde una app externa, ni cláusulas específicas sobre la extracción y reutilización de SKU, fichas o fotos. Las secciones 12 y 13 describen los precios y las promociones de la plataforma, así como la disponibilidad de stock y los límites de compra. [Términos y condiciones de Jumbo.cl y Jumbo App](https://www.jumbo.cl/informaciones-legales/terminos-y-condiciones)
- La sección 11 de la política de privacidad cubre enlaces desde Jumbo hacia sitios y servicios de terceros. [Política de Privacidad de Jumbo](https://www.jumbo.cl/informaciones-legales/politica-de-privacidad)

El prototipo incluirá el botón para abrir el carrito precargado en Jumbo y mostrará siempre la lista con enlaces a las fichas verificadas. Jumbo muestra los precios y la disponibilidad y la persona confirma la compra en su sitio. Si el equipo quiere depender de la precarga como integración estable, queda por confirmar con Jumbo si admite ese uso y si ofrece una vía documentada. [Centro de Ayuda de Jumbo](https://ayuda.jumbo.cl/)
