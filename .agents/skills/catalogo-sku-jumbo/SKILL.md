---
name: catalogo-sku-jumbo
description: Agrega, vuelve a verificar o retira entradas del catálogo curado de productos de Jumbo (SKU, nombre, URL de la ficha, envase, etiquetas y fecha de verificación), leyendo cada SKU desde la ficha del producto y probándolo con carrito de invitado, nunca con credenciales, scraping ni búsquedas en vivo. Usar cuando se pida agregar un producto o ingrediente al catálogo, revisar entradas vencidas o investigar un carrito de Jumbo que llegó vacío.
---

# Catálogo curado de SKU de Jumbo

Procedimiento para mantener el catálogo curado del que salen todos los SKU de la app. Cada entrada se verifica de a una, porque **un solo SKU inexistente deja vacío el carrito completo** de todos los usuarios (`docs/investigacion/jumbo-carrito-por-url.md`, §1.3 bis).

## Cuándo usarla

- Al agregar al catálogo un ingrediente o producto nuevo.
- Al volver a verificar entradas, ya sea porque su fecha de verificación es antigua o porque se va a entregar o desplegar la app.
- Cuando un carrito de Jumbo llega vacío o le falta un producto, para encontrar la entrada obsoleta.
- Al retirar o reemplazar un producto que Jumbo descontinuó.

No usarla para buscar productos en vivo desde la app ni para armar el enlace al carrito (para eso está `enlace-carrito-jumbo`).

## Campos de cada entrada

Son los campos de `SPEC.md` §5.8. Los nombres son **provisorios** hasta que CAT-01 fije el formato del catálogo; si el catálogo ya existe, se usan los nombres que tenga.

| Campo | Qué contiene | Cómo se obtiene |
| --- | --- | --- |
| `ingredient` | Ingrediente genérico que cubre ("arroz", "leche entera") | Lo define quien cura el catálogo |
| `productName` | Nombre del producto tal como aparece en la ficha | Ficha del producto |
| `sku` | SKU de Jumbo, como texto | JSON-LD `Product` de la ficha |
| `url` | URL de la ficha (`https://www.jumbo.cl/<slug>/p`) | Barra de direcciones de la ficha |
| `packageSize` | Tamaño del envase, número mayor que 0 | Nombre o descripción de la ficha |
| `unit` | `g`, `ml` o `unidad`. Es también la unidad en que la IA expresa las cantidades del menú | Ficha (1 kg → `1000` `g`; 1 L → `1000` `ml`) |
| `tags` | Etiquetas de restricción: gluten, lactosa, carne, cerdo y alérgenos de la lista cerrada | Ingredientes y advertencias de la ficha |
| `perishable` | `true` o `false` | Criterio de quien cura (frescos, lácteos, carnes = `true`) |
| `basic` | `true` si es básico de despensa (sal, aceite, especias), que viene marcado "ya lo tengo" | Criterio de quien cura |
| `alternatives` | SKU alternativos (extensión, puede quedar vacío) | Igual que `sku` |
| `lastVerified` | Fecha de la última verificación, `AAAA-MM-DD` | Fecha del día en que se completó el paso 4 |

Precio, stock y comuna **no** son campos: la app no los guarda, no los muestra ni los calcula.

## Reglas

1. **El SKU sale de la ficha del producto**, nunca del listado de búsqueda. Los listados traen otros `skuId` cercanos (promociones tipo "Lleva 6") y extraerlo "de la vecindad del nombre" asigna uno equivocado.
2. **Una ficha a la vez y a mano.** Se abre en el navegador o con un solo `curl` por ficha. Está prohibido recorrer listados en lote, automatizar la extracción, usar Playwright o el endpoint interno `POST /api/catalog`.
3. **Nunca se inventa ni se deduce un SKU.** Si no se puede leer desde la ficha, la entrada no se agrega.
4. **Solo carrito de invitado.** Nunca se ingresan credenciales de Jumbo, ni siquiera si el sitio las pide para seguir.
5. **Una entrada sin verificar no entra al catálogo.** No se agrega con campos vacíos ni con `lastVerified` futura o estimada.

## Procedimiento

### 1. Fijar el alcance

- ¿Se agregan entradas nuevas, se vuelven a verificar existentes o se investiga un carrito vacío?
- Leer el catálogo actual (si existe) para no duplicar un ingrediente o un SKU.

### 2. Encontrar la ficha

- Buscar el producto en jumbo.cl como lo haría una persona y abrir su ficha (la URL termina en `/p`).
- Preferir envases comunes que aprovechen bien las cantidades de un menú casero (por ejemplo, arroz de 1 kg antes que de 5 kg).

### 3. Leer los datos desde la ficha

- Leer el SKU desde el bloque JSON-LD `"@type": "Product"` de la ficha (en el navegador, desde el código fuente; con `curl`, buscando `application/ld+json`).
- Comparar a mano que el nombre del JSON-LD coincida con el que muestra la ficha.
- Leer el gramaje y convertirlo a la unidad del catálogo (`1 kg` → `1000 g`, `1 L` → `1000 ml`, `6 un` → `6 unidad`).
- Revisar los ingredientes y advertencias de la ficha para completar `tags`. Si la ficha no los trae, anotarlo en el resumen en vez de suponer que no contiene alérgenos.

### 4. Probar el SKU con carrito de invitado

1. En el navegador, borrar las cookies y el almacenamiento del sitio `jumbo.cl` para partir con un carrito de invitado vacío. Rechazar las cookies no esenciales si aparece el aviso.
2. Abrir `https://www.jumbo.cl/?sku=<SKU>&qty=1`, con **un solo SKU**.
3. Esperar a que se abra el panel del carrito (unos segundos) y confirmar que aparece **ese** producto, con el nombre esperado.
4. Volver a borrar las cookies y el almacenamiento del sitio.

| Resultado | Qué significa | Qué hacer |
| --- | --- | --- |
| Aparece el producto esperado | SKU válido | Seguir al paso 5 |
| Aparece en "Productos no disponibles" | SKU válido pero agotado | Se puede agregar; anotarlo en el resumen |
| "Tu carro está vacío" | SKU inexistente o descontinuado | No agregarlo; si ya estaba en el catálogo, retirarlo o reemplazarlo |
| Aparece otro producto | SKU equivocado | No agregarlo; volver al paso 3 |

### 5. Escribir la entrada

- Completar todos los campos de la tabla y poner `lastVerified` con la fecha del día.
- Al volver a verificar una entrada existente, actualizar solo lo que cambió y la fecha.
- Al retirar una entrada, revisar si algún plato del recetario o una semana activa la usa, e informarlo en vez de borrarla en silencio.

### 6. Verificar

- Releer cada entrada escrita y confirmar que no tiene campos vacíos (salvo `alternatives`), que el SKU es texto y que la unidad es `g`, `ml` o `unidad`.
- Confirmar que ningún SKU ni ingrediente quedó duplicado.
- Confirmar que el carrito de invitado quedó limpio.

## Qué se entrega

Un resumen breve con:

1. **Agregadas:** ingrediente, producto, SKU y envase de cada una.
2. **Verificadas:** las que siguen válidas, con la nueva fecha.
3. **Retiradas o reemplazadas:** cuáles y por qué (inexistente, descontinuada o SKU equivocado), y qué platos las usaban.
4. **Avisos:** productos agotados al momento de verificar, fichas sin ingredientes declarados y cualquier dato que no se pudo confirmar.

## Ejemplo hipotético

El SKU `12345` es ficticio y no debe copiarse al catálogo. Se pide agregar "arroz". En jumbo.cl se abre la ficha de un arroz grado 1 de 1 kg. El JSON-LD trae el SKU `12345` y el mismo nombre que muestra la ficha. Con el carrito de invitado limpio, `https://www.jumbo.cl/?sku=12345&qty=1` muestra "1 producto (1 unidad)" con ese arroz. La entrada queda con `packageSize: 1000`, `unit: "g"`, `tags: []`, `perishable: false`, `basic: false` y `lastVerified: "2026-11-26"`. Si el carrito hubiera quedado vacío, el arroz no se agrega y el resumen lo informa.
