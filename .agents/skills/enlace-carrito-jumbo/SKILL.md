---
name: enlace-carrito-jumbo
description: Calcula los envases que necesita un menú semanal y arma el enlace al carrito de Jumbo (https://www.jumbo.cl/?sku=A,B&qty=1,2) solo con SKU del catálogo curado, con redondeo hacia arriba y cantidades enteras mayores que 0, y lo prueba con carrito de invitado. Usar al programar, cambiar o probar la función "Armar carrito en Jumbo", o cuando se pida armar a mano un enlace de carrito para una demostración.
---

# Enlace al carrito de Jumbo

Reglas y pruebas para pasar de lo que necesita el menú a un enlace que deja el carrito listo en el navegador de la persona. El carrito se arma **solo** con este enlace: está prohibido usar Playwright, scraping o la API privada de Jumbo.

## Cuándo usarla

- Al programar o cambiar el código que calcula los envases y arma el enlace (`SPEC.md` §5.5 y la regla 7 de §6).
- Al probar la función "Armar carrito en Jumbo" antes de dar la tarea por terminada.
- Cuando un carrito llega vacío o con cantidades raras y hay que encontrar la causa.
- Para armar un enlace a mano, por ejemplo para el video o el focus group, antes de que exista la app (ver "Armar un enlace a mano").

No usarla para agregar o verificar productos del catálogo (para eso está `catalogo-sku-jumbo`) ni para generar el menú.

## Datos de entrada

- **Catálogo curado** (`web/data/catalog.json`): por cada entrada, `code`, `sku`, `productName`, `url`, `packageSize`, `unit` (`g`, `ml` o `unit`), `staple` y `verifiedAt`. Los campos completos están en la skill `catalogo-sku-jumbo`.
- **Ingredientes del menú:** por cada comida, `code` del catálogo y cantidad por porción base (1,0×), en la unidad de esa entrada del catálogo.
- **Factores de porción** de quienes comen cada comida.
- **Lo que ya hay:** productos marcados "ya lo tengo" (los que tienen `staple: true` vienen marcados) y lo que hay en casa en la semana activa (§5.6).

## Reglas del cálculo

1. **Necesidad por comida** = cantidad por porción base × suma de los factores de quienes comen esa comida.
2. **Necesidad por producto** = suma de la necesidad de todas las comidas que lo usan, en la unidad del catálogo. Nunca se mezclan unidades: si una cantidad no viene en la unidad de la entrada, es un error de validación, no algo que se convierte a ojo.
3. **Descontar lo que ya hay:** un producto marcado "ya lo tengo" no va al enlace, pero conserva su destino en la lista. Lo que hay en casa se resta de la necesidad; generar el enlace otra vez no vuelve a pedir lo ya comprado.
4. **Envases** = `ceil(necesidad restante / packageSize)`. Si da 0 o menos, el producto no va al enlace. La fórmula es la misma para granel: su `packageSize` ya es el tramo de venta y en el enlace `qty=1` es un tramo (el camote a granel, `500` `g`: `qty=3` pide 1,5 kg; confirmado en `docs/PRUEBAS.md`).
5. **Sobrante** = envases × `packageSize` − necesidad restante. Si es mayor que 0, la lista muestra "te sobrarán ~X" con la unidad del catálogo.
6. **Más de 12 envases se acepta.** Jumbo no los limita en el carrito; la app no debe confiar en que Jumbo corrija una cantidad excesiva, así que revisa que el cálculo sea razonable.

## Formato del enlace

```
https://www.jumbo.cl/?sku=<SKU1>,<SKU2>,…&qty=<CANT1>,<CANT2>,…
```

- `sku` y `qty` tienen el mismo largo y el mismo orden: la cantidad *i* corresponde al SKU *i*.
- Un SKU aparece una sola vez; si dos comidas usan el mismo producto, se suman antes (regla 2).
- Solo SKU de entradas de `web/data/catalog.json` con `sku` y `verifiedAt`. Un SKU que no esté en el catálogo detiene la generación con un error; nunca se omite en silencio ni se reemplaza por otro.
- Cantidades enteras mayores que 0, sin decimales ni espacios.
- Sin `seller` ni `action`: no se sabe qué hacen y no se necesitan.
- **Un solo SKU inexistente deja vacío todo el carrito** (`docs/investigacion/jumbo-carrito-por-url.md`, §1.3 bis). Por eso la validación de los SKU contra el catálogo es obligatoria y no un detalle.
- El largo no es problema: un enlace con los 81 SKU del catálogo v1 cargó completo ("81 productos (81 unidades)").

## Qué muestra la app junto al enlace

Siempre, junto al botón "Armar carrito en Jumbo":

- la lista exacta que se envía: producto, envases y comidas de destino;
- el aviso **"Revisa tu carrito: Jumbo puede omitir productos no disponibles"** (redacción de `AGENTS.md`);
- el enlace a la ficha de cada producto, que sirve de plan B si el carrito llega vacío.

La app no muestra ni calcula precio, stock ni comuna.

## Probar con carrito de invitado

Nunca se ingresan credenciales de Jumbo. Antes de **cada** caso:

1. Borrar las cookies y el almacenamiento del sitio `jumbo.cl` para partir con un carrito de invitado vacío. Rechazar las cookies no esenciales si aparece el aviso.
2. Abrir el enlace generado y esperar unos segundos a que se abra el panel del carrito.

Al terminar, volver a borrar las cookies y el almacenamiento del sitio.

| # | Caso | Resultado esperado |
| --- | --- | --- |
| 1 | Control: un producto, 1 envase | "1 producto (1 unidad)" con el producto esperado |
| 2 | Varios productos con cantidades distintas | Cada producto con su cantidad, en el orden del enlace |
| 3 | Un producto agotado | Aparece en "Productos no disponibles"; el resto queda normal |
| 4 | Un producto con más de 12 envases | El carrito muestra la cantidad completa |
| 5 | Un producto marcado "ya lo tengo" | No aparece en el enlace ni en el carrito, pero sigue en la lista con su destino |
| 6 | Se genera el enlace otra vez sin cambios en el menú | No pide de nuevo lo ya comprado |
| 7 | Un producto a granel con 3 tramos (camote, `qty=3`) | El carrito muestra 1,5 kg |

- No se prueba a propósito un SKU inexistente: ese caso ya está documentado y la validación lo impide.
- Anotar cada caso en `docs/PRUEBAS.md` con los pasos, el resultado esperado y el obtenido, como exige `AGENTS.md`.
- Para el código, además, probar el cálculo sin navegador: necesidad exacta (sin sobrante), necesidad que obliga a redondear, necesidad 0 y SKU fuera del catálogo.

## Armar un enlace a mano

Para una demostración o para comparar con lo que genera la app:

1. Elegir los productos **desde el catálogo curado**, nunca desde jumbo.cl directamente.
2. Calcular los envases con las reglas de arriba y dejar el cálculo escrito.
3. Armar el enlace con el formato indicado y probarlo con el procedimiento de carrito de invitado.
4. Mostrarlo junto con la lista enviada y el aviso.

## Qué se entrega

1. **El enlace** generado.
2. **La lista enviada:** por producto, SKU, envases, sobrante y comidas de destino.
3. **Lo que quedó fuera** del enlace y por qué ("ya lo tengo", ya está en casa o necesidad 0).
4. **El resultado de las pruebas**, ya anotado en `docs/PRUEBAS.md`.

## Ejemplo

Con entradas reales del catálogo v1: `arroz` (SKU `1628`, `1000` `g`), `leche` (SKU `6697`, `1000` `ml`) y `camote` a granel (SKU `18784`, tramo de `500` `g`). Las cantidades del menú son hipotéticas:

- el arroz va el lunes en el almuerzo (80 g por porción, 3 personas con factor 1,0) y el jueves en la cena (80 g, 2 personas con factores 1,0 y 0,5);
- la leche va en 5 desayunos que suman 1.300 ml;
- el camote, en un plato que necesita 1.200 g.

Nada está marcado "ya lo tengo". El cálculo queda así:

- Arroz: 80 × 3 + 80 × 1,5 = 360 g → `ceil(360 / 1000)` = 1 envase; "te sobrarán ~640 g".
- Leche: 1.300 ml → `ceil(1300 / 1000)` = 2 envases; "te sobrarán ~700 ml".
- Camote: 1.200 g → `ceil(1200 / 500)` = 3 tramos (1,5 kg); "te sobrarán ~300 g".
- Enlace: `https://www.jumbo.cl/?sku=1628,6697,18784&qty=1,2,3`.

Si después se marca la leche como "ya lo tengo", el enlace queda `https://www.jumbo.cl/?sku=1628,18784&qty=1,3` y la leche sigue en la lista con sus destinos.
