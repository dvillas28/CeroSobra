---
name: catalogo-sku-jumbo
description: Agrega, vuelve a verificar o retira entradas del catálogo curado de Jumbo (web/data/catalog.json) con los scripts de scripts/catalog/, leyendo cada SKU desde el JSON-LD de la ficha del producto y probando el enlace con carrito de invitado, nunca con credenciales, Playwright ni la API privada. Usar cuando se pida agregar un producto o ingrediente al catálogo, volver a verificarlo antes de una entrega o investigar un carrito de Jumbo que llegó vacío.
---

# Catálogo curado de SKU de Jumbo

Procedimiento para mantener `web/data/catalog.json`, del que salen todos los SKU de la app. Cada SKU se confirma en la ficha del producto y en un carrito de invitado, porque **un solo SKU inexistente deja vacío el carrito completo** de todos los usuarios (`docs/investigacion/jumbo-carrito-por-url.md`, §1.3 bis).

## Cuándo usarla

- Al agregar al catálogo un ingrediente o producto nuevo.
- Al volver a verificar el catálogo, por ejemplo antes de una entrega o un despliegue.
- Cuando un carrito de Jumbo llega vacío o le falta un producto, para encontrar la entrada obsoleta.
- Al retirar o reemplazar un producto que Jumbo descontinuó.

No usarla para armar el enlace al carrito (para eso está `enlace-carrito-jumbo`). Tampoco para que la app busque productos en vivo, porque la app nunca lee páginas de Jumbo.

## Campos de cada entrada

`web/data/catalog.json` es un arreglo de entradas con estos campos (`SPEC.md` §5.8 y `docs/superpowers/specs/2026-11-26-catalog-v1-design.md`):

| Campo | Qué contiene | De dónde sale |
| --- | --- | --- |
| `code` | Código estable en kebab-case (`arroz`, `trutro-pollo`). Es el que usa la IA | Lo elige quien cura; no se cambia después, porque lo usan los platos |
| `ingredient` | Ingrediente en español ("Arroz") | Quien cura |
| `productName` | Nombre del producto en la ficha | JSON-LD de la ficha (`verify.mjs --fill`) |
| `sku` | SKU como texto (`"1628"`) | JSON-LD de la ficha (`verify.mjs --fill`) |
| `url` | `https://www.jumbo.cl/<slug>/p` | Ficha del producto |
| `packageSize` | Tamaño del envase, número mayor que 0. En granel es el **tramo de venta** | Nombre o contenido neto de la ficha; en granel, `unitMultiplier` × 1000 |
| `unit` | `g`, `ml` o `unit`. Es también la unidad en que la IA expresa las cantidades | Ficha (1 kg → `1000` `g`; 1 L → `1000` `ml`; 8 un → `8` `unit`) |
| `tags` | Subconjunto de `gluten`, `lactose`, `meat`, `pork`, `fish`, `shellfish`, `egg`, `soy`, `peanut`, `tree_nuts`, `animal` | Ingredientes y advertencias de la ficha |
| `perishable` | `true` o `false` | Quien cura (frescos, lácteos y carnes son `true`) |
| `staple` | `true` si es básico (sal, aceite, especias), que viene marcado "ya lo tengo" | Quien cura |
| `category` | Sección de la lista de compras: `Frutas y verduras`, `Carnes y pescados`, `Lácteos y huevos`, `Abarrotes`, `Panadería` o `Congelados` (`CATEGORIES` en `web/lib/types.ts`). Las carnes y pescados congelados van en `Carnes y pescados`, el tofu en `Lácteos y huevos` y las especias y básicos en `Abarrotes` | Quien cura, según el pasillo de Jumbo |
| `alternatives` | `[]` en la v1 (extensión) | — |
| `verifiedAt` | Fecha `YYYY-MM-DD` de la última verificación | `verify.mjs`, nunca a mano |

Sobre las etiquetas:
- `meat` incluye el pollo.
- El pescado va en `fish` y los mariscos en `shellfish`.
- `animal` marca lo de origen animal que no cubren las demás etiquetas (miel, gelatina), para que el filtro vegano sea determinista.

Precio, stock y comuna **no** son campos: la app no los guarda, no los muestra ni los calcula.

## Herramientas

Scripts de Node sin dependencias en `scripts/catalog/`. Todos hacen **una petición por segundo** con un User-Agent genérico.

| Comando | Qué hace |
| --- | --- |
| `node scripts/catalog/search.mjs "término" ...` | Lista candidatos desde la búsqueda de Jumbo: nombre, marca, unidad (`kg×0.5` en granel) y slug. **El SKU del listado es solo una pista**: los listados traen otros `skuId` cercanos de promociones |
| `node scripts/catalog/verify.mjs [--fill] [--only=code1,code2]` | Lee el JSON-LD `Product` de cada ficha y compara el SKU y el nombre. En granel revisa que `packageSize` sea el tramo. Si todo coincide, actualiza `verifiedAt` y, si no, informa el error sin tocar la entrada. `--fill` completa `sku` y `productName` vacíos. Al final imprime un enlace con los SKU verificados hoy |
| `node scripts/catalog/coverage.mjs` | Revisa que `docs/catalogo/platos-base.md` y el catálogo se cubran entre sí y cuenta los platos aptos por restricción |

## Reglas

1. **Leer fichas solo para curar.** Las fichas públicas se leen únicamente con estos scripts y solo para curar o volver a verificar el catálogo (`AGENTS.md`). Está prohibido usar Playwright, la API privada de Jumbo (`POST /api/catalog`) o leer páginas de Jumbo desde la app.
2. **El SKU sale de la ficha**, nunca del listado de búsqueda ni de la memoria. Se completa con `verify.mjs --fill` o se compara con él.
3. **Nunca se inventa ni se deduce un SKU.** Si la ficha no trae JSON-LD de producto, la entrada no se agrega.
4. **Solo carrito de invitado.** Nunca se ingresan credenciales de Jumbo, ni siquiera si el sitio las pide para seguir.
5. **Granel en tramos.** Un producto que Jumbo vende por kg se registra en `g`, con `packageSize` igual a su tramo de venta, porque en el enlace `qty=1` es un tramo. Por ejemplo, el camote a granel es `500` `g`, y `qty=3` pide 1,5 kg.
6. **Toda entrada la usa algún plato** de `docs/catalogo/platos-base.md`. Una entrada que ningún plato usa no entra.
7. **Una entrada sin verificar no se entrega.** `verifiedAt` lo escribe `verify.mjs`; no se pone a mano ni con una fecha estimada.

## Procedimiento

### 1. Fijar el alcance

- ¿Se agregan entradas, se vuelve a verificar el catálogo o se investiga un carrito vacío?
- Leer `web/data/catalog.json` y `docs/catalogo/platos-base.md` para no duplicar un `code`, un ingrediente o un SKU.

### 2. Elegir el producto (solo entradas nuevas)

1. Buscar candidatos: `node scripts/catalog/search.mjs "arroz grado 2"`.
2. Elegir una marca común con envase de hogar (arroz 1 kg, leche 1 L, aceite 1 L) y en stock (los marcados con `x` están agotados).
3. Si el producto es a granel (`kg×…`), anotar el tramo: `kg×0.5` → `packageSize: 500`, `unit: "g"`.

### 3. Agregar la entrada

- Escribir la entrada en `web/data/catalog.json` con `code`, `ingredient`, `url`, `packageSize`, `unit`, `tags`, `perishable`, `staple`, `category` y `alternatives: []`.
- Dejar `sku` y `productName` en `null`, para que salgan de la ficha, y no escribir `verifiedAt`.
- Completar `tags` con los ingredientes y advertencias de la ficha. Si la ficha no los trae, anotarlo en el resumen en vez de suponer que el producto no tiene alérgenos.

### 4. Verificar contra la ficha

```
node scripts/catalog/verify.mjs --fill --only=<code>
```

- `ok` significa que se completaron el SKU y el nombre y se actualizó `verifiedAt`.
- `ERROR` significa que la entrada no se tocó. Revisar la URL o el tramo de granel y repetir.
- `aviso … agotado hoy` es válido, porque Jumbo lo marca "no disponible" en el carrito.
- Comparar a mano el nombre de la ficha con el gramaje registrado. Si la ficha muestra un contenido neto, el script lo imprime.

Para volver a verificar todo el catálogo, correr `node scripts/catalog/verify.mjs` sin opciones.

### 5. Revisar la cobertura (solo entradas nuevas o retiradas)

- Agregar o ajustar en `docs/catalogo/platos-base.md` un plato que use la entrada.
- Correr `node scripts/catalog/coverage.mjs`, que debe terminar sin `ERROR`.

### 6. Probar el enlace con carrito de invitado

1. Abrir un perfil incógnito y borrar el almacenamiento y las cookies del sitio `jumbo.cl`, para partir con un carrito de invitado vacío. Rechazar las cookies no esenciales si aparece el aviso.
2. Abrir el enlace que imprimió `verify.mjs`. Trae los SKU verificados hoy, con `qty=1`.
3. Esperar a que se abra el panel del carrito y confirmar que muestra **N productos**, con N igual a la cantidad de SKU del enlace.
4. Volver a borrar el almacenamiento y las cookies del sitio.

| Resultado | Qué significa | Qué hacer |
| --- | --- | --- |
| Están todos los productos | SKU válidos | Seguir al paso 7 |
| Alguno aparece en "Productos no disponibles" | Válido pero agotado | Se puede dejar; anotarlo en el resumen |
| "Tu carro está vacío" | Hay al menos un SKU inexistente o descontinuado | Dividir la lista en mitades y probar cada una hasta encontrar el SKU malo. Retirarlo o reemplazarlo y volver al paso 4 |
| Aparece otro producto | SKU equivocado | Volver al paso 4 con la URL correcta |

### 7. Registrar

- Anotar la prueba en `docs/PRUEBAS.md` con el caso, los pasos, el resultado esperado y el obtenido, como exige `AGENTS.md`.
- Al retirar una entrada, revisar qué platos de `platos-base.md` la usan e informarlo en vez de borrarla en silencio.

## Qué se entrega

Un resumen breve con:

1. **Agregadas:** `code`, producto, SKU y envase de cada una.
2. **Verificadas:** cuántas siguen válidas (`verify.mjs`) y el resultado del enlace en carrito de invitado.
3. **Retiradas o reemplazadas:** cuáles y por qué (inexistente, descontinuada o SKU equivocado), y qué platos las usaban.
4. **Avisos:** productos agotados al verificar, fichas sin ingredientes declarados y cualquier dato que no se pudo confirmar.

## Ejemplo

Así quedó la entrada `camote` en la v1 del catálogo:

1. `search.mjs "camote"` mostró "Camote Peruano Granel" como `kg×0.5`.
2. Se agregó con `code: "camote"`, `url: "https://www.jumbo.cl/camote-peruano-granel/p"`, `packageSize: 500`, `unit: "g"`, `tags: []`, `perishable: true`, `staple: false`, y con `sku` y `productName` en `null`.
3. `verify.mjs --fill --only=camote` completó el SKU `18784` y el nombre desde la ficha, y actualizó `verifiedAt`.
4. En carrito de invitado, `https://www.jumbo.cl/?sku=18784,10583&qty=1,1` mostró el camote en 500 g (y el trutro a granel en 850 g), lo que confirma que `qty=1` es un tramo (`docs/PRUEBAS.md`).
