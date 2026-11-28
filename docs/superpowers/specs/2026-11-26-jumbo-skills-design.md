# Diseño corto: skills `catalogo-sku-jumbo` y `enlace-carrito-jumbo` (AGT-05 y AGT-06)

- **Fecha:** 2026-11-26
- **Issues:** DAN-23 (AGT-05) y DAN-24 (AGT-06), proyecto P3 IIC103G.

## Intención

Dejar escrito, para los agentes que trabajan en el repositorio, lo que se aprendió sobre Jumbo en `docs/investigacion/jumbo-carrito-por-url.md`. Ahí, un error deja vacío el carrito de todos los usuarios (un SKU inexistente anula el enlace completo) o pide cantidades equivocadas. Son skills **adicionales, escritas con IA**: el mínimo de 2 skills propias ya lo cubren `autocommitear` y `revision-planificacion`, que vienen del proyecto 2.

## Objetivos, no objetivos y antiobjetivos

- **Objetivos:** un procedimiento verificable para agregar o volver a verificar entradas del catálogo, y otro para calcular, armar y probar el enlace al carrito.
- **No objetivos:** definir el formato final del catálogo (es CAT-01) y escribir código de la app.
- **Antiobjetivos:** que una skill permita inventar SKU, buscarlos en vivo, recorrer listados en lote, usar Playwright o la API privada, o ingresar credenciales de Jumbo. Tampoco debe mostrar ni calcular precio, stock o comuna.

## Restricciones

- Formato del enunciado: una carpeta en `.agents/skills/` con un `SKILL.md`, frontmatter con `name` y `description`, y un cuerpo que diga cuándo usarla, cómo trabajar y qué resultado se espera.
- Reglas de `AGENTS.md` ("Datos y Jumbo") y de `SPEC.md` (§5.5, §5.8, regla 7 de §6 y casos borde de §7).
- El aviso del carrito usa la redacción de `AGENTS.md`: "Revisa tu carrito: Jumbo puede omitir productos no disponibles".
- No se tocan las skills de terceros (`skills-lock.json`), ni `CHECKLIST.md`, `PLANIFICACION.md` o Linear.

## Enfoques

| Enfoque | A favor | En contra |
|---|---|---|
| **A. Dos skills independientes, cada una en un solo `SKILL.md`** (elegido) | Se leen enteras, siguen el estilo de las skills propias existentes y son fáciles de ajustar después de CAT-01 | Unas 5 líneas se repiten en ambas (cómo dejar limpio el carrito de invitado y la advertencia del SKU inexistente) |
| B. La prueba de invitado vive en una sola skill y la otra la cita | Nada se repite | Una skill depende de la otra y no se entiende sola |
| C. `SKILL.md` corto, con el detalle en `references/` | El `SKILL.md` queda liviano | Es más estructura de la que piden unas 100 a 150 líneas, y se aparta del estilo existente |

El autor eligió **A**.

## Diseño

### `catalogo-sku-jumbo`

- **Cuándo usarla:** al agregar una entrada al catálogo curado, al volver a verificar entradas (por fecha o porque un carrito llegó vacío) y al retirar una entrada obsoleta. No se usa para buscar productos en vivo desde la app.
- **Campos que espera** (los de §5.8; los nombres son provisorios hasta CAT-01): ingrediente, nombre del producto en Jumbo, SKU, URL de la ficha, tamaño del envase, unidad (`g`, `ml` o `unidad`), etiquetas de restricción, perecible, básico, alternativas (extensión) y fecha de última verificación (`AAAA-MM-DD`).
- **Procedimiento:**
  1. Abrir la ficha del producto (`…/p`) de a una, en el navegador o con un solo `curl`. Nunca recorrer listados de búsqueda en lote, porque los listados traen `skuId` cercanos de promociones que se confunden (§2.2 de la investigación).
  2. Leer el SKU desde el JSON-LD `Product` de esa ficha. Comparar a mano el nombre y el gramaje con lo que muestra la ficha.
  3. Probar el SKU solo, con `https://www.jumbo.cl/?sku=X&qty=1` en un carrito de invitado limpio. Si el carrito queda vacío, el SKU no sirve y no entra al catálogo.
  4. Completar los campos, con etiquetas que reflejen los ingredientes declarados en la ficha.
  5. Registrar la fecha de verificación y dejar el carrito de invitado limpio.
- **Resultado esperado:** entradas con todos los campos completos y verificadas una a una, y un resumen de lo agregado, lo verificado y lo retirado, con el motivo.

### `enlace-carrito-jumbo`

- **Quién la usa:** el agente que programa y prueba la función "Armar carrito en Jumbo". Incluye una sección corta para armar un enlace a mano, por ejemplo para el video o el focus group, o para comparar con lo que genera el código.
- **Reglas del cálculo:**
  - Sumar por producto lo que piden las comidas, ya multiplicado por los factores de porción, en la unidad del catálogo.
  - Descontar lo marcado "ya lo tengo" y lo que hay en casa (§5.6).
  - Envases = `ceil(necesidad / tamaño del envase)`. Si da 0, el producto no va en el enlace.
  - Sobrante = envases × tamaño − necesidad. Se muestra como "te sobrarán ~X".
- **Formato del enlace:**
  - `https://www.jumbo.cl/?sku=A,B&qty=1,2`, con `sku` y `qty` en el mismo orden, un SKU por producto, solo SKU del catálogo verificado y cantidades enteras mayores que 0.
  - Sin `seller` ni `action`.
  - Más de 12 envases se acepta (Jumbo no lo limita).
- **Lo que la app muestra junto al enlace:** la lista exacta que se envía, el aviso de `AGENTS.md` y el enlace a la ficha de cada producto como plan B.
- **Casos de prueba con carrito de invitado limpio:**
  - control con un producto;
  - varios productos;
  - producto agotado, que Jumbo muestra en "Productos no disponibles";
  - más de 12 envases;
  - un producto marcado "ya lo tengo", que no aparece en el enlace.

  Se anotan en `docs/PRUEBAS.md`. No se prueba a propósito con un SKU inexistente desde la app: ese caso ya está documentado y la regla 7 lo impide.
- **Resultado esperado:** el enlace, la lista enviada con el destino y los envases de cada producto, y el resultado de las pruebas.

### Archivos

- `.agents/skills/catalogo-sku-jumbo/SKILL.md` y `.agents/skills/enlace-carrito-jumbo/SKILL.md`.
- Symlinks `.claude/skills/<nombre> -> ../../.agents/skills/<nombre>`, igual que en las skills existentes.
- Una fila en el resumen y una sección de detalle en `docs/evidencia-ia.md`.
- Commits con `autocommitear` en la rama `docs/jumbo-skills`. El PR hacia `dev` se abre solo con autorización del autor.

## Lo que queda al constructor

La redacción, el ejemplo hipotético de cada skill (por ejemplo, arroz de 1 kg para tres comidas) y el orden interno de las secciones, siempre dentro del estilo de `revision-planificacion`.

## Actualización tras CAT-01 (2026-11-26)

CAT-01 fijó el formato en `data/catalog.json` (rama `feat/catalog-v1`) y cambió tres cosas de este diseño:

1. **Campos:** `code`, `staple` y `verifiedAt` reemplazan a los nombres provisorios. Además, `unit` es `g`, `ml` o `unit`, y las etiquetas quedan en inglés.
2. **Lectura de fichas:** el autor decidió en CAT-01 que, para curar, el agente lee las fichas con los scripts de `scripts/catalog/`, a una petición por segundo, y lo dejó escrito en `AGENTS.md`. Esto reemplaza la decisión 1 de este diseño ("una ficha a la vez y a mano"). La prueba en carrito de invitado se hace con el enlace que imprime `verify.mjs`, con los SKU nuevos o con todos, y no SKU por SKU. Si el carrito llega vacío, se divide la lista en mitades.
3. **Granel:** `packageSize` es el tramo de venta y `qty=1` es un tramo. La fórmula de envases no cambia.

Los ejemplos de las dos skills usan entradas reales del catálogo, en vez del SKU ficticio.
