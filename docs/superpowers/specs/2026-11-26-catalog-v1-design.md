# Diseño: catálogo curado v1 (CAT-01)

- **Fecha:** 2026-11-26 (J3; la tarea estaba en J7 y se adelanta).
- **Tarea:** CAT-01 · Catálogo curado v1 con SKU verificados (DAN-19).
- **Tamaño:** proyecto mediano (datos, un script de verificación y pruebas con carrito de invitado; sin código de la app).

## Intención

La IA solo puede proponer platos con ingredientes del catálogo (`SPEC.md` §3), así que la variedad del menú depende del catálogo. Además, un solo SKU inexistente deja vacío todo el carrito (`docs/investigacion/jumbo-carrito-por-url.md` §1.3 bis), lo que rompería el enlace de todas las personas. CAT-01 entrega ~80 productos de Jumbo verificados en su ficha, listos para que APP-02 (menú) y APP-03 (carrito) los usen sin volver a buscarlos.

Se adelanta porque es el riesgo principal del plan y no depende del focus group.

## Objetivos, no objetivos y antiobjetivos

**Objetivos**
- ~80 entradas con todos los campos de `SPEC.md` §5.8.
- Cada plato de la lista base se puede cocinar solo con ingredientes del catálogo.
- Un solo enlace con todos los SKU, abierto en un carrito de invitado, carga todos los productos.
- La verificación se puede repetir con un comando, que actualiza la fecha de cada entrada.

**No objetivos**
- Alternativas por ingrediente (extensión según `SPEC.md` §5.8): el campo existe y queda vacío.
- Precio, stock y comuna (`AGENTS.md`).
- Rangos de cantidad por porción (`SPEC.md` §6, regla 5): se definen en APP-02.
- Recorrer el supermercado por categorías (enfoque B): queda para una v2 si sobra tiempo.

**Antiobjetivos**
- Un SKU que no salió de la ficha del producto (por ejemplo, uno sacado del listado de búsqueda, donde hay SKU de promociones cerca de cada producto).
- Entradas que ningún plato usa.
- Un envase que no calza con su unidad (por ejemplo, un aceite registrado en g).

## Decisiones del autor

- **El agente lee las fichas con `curl`** (una petición por producto, solo al curar). La prohibición de scraping en `AGENTS.md` se refiere a la app, no a la curación del catálogo. Se deja escrito en `AGENTS.md`.
- **Enfoque A:** se parte de los platos. El enfoque B queda para después.

## Enfoques

| Enfoque | Qué es | Resultado |
|---|---|---|
| **A. Desde los platos** | ~30 platos caseros chilenos y de diario → ingredientes → un producto por ingrediente | ✅ Elegido: cada entrada sirve a algún plato |
| B. Desde las categorías del supermercado | Lo más común de despensa, lácteos, carnes, verduras y congelados | Para después: cubre más, pero deja productos sin plato |

## Qué se construye

### 1. Lista base de platos · `docs/catalogo/platos-base.md`
~30 platos caseros (cazuela, porotos, lentejas, charquicán, pastel de choclo, arroz con pollo, tallarines con salsa, tortilla de verduras, ensaladas, guisos, preparaciones rápidas para "rápido (hasta 20 min)"), con vegetarianos y sin gluten suficientes para que las restricciones de la lista cerrada tengan platos. Cada plato lista sus ingredientes con el `code` de catálogo. Sirve para revisar la cobertura y como ejemplo para el prompt de APP-02.

### 2. Catálogo · `data/catalog.json`
Un arreglo de entradas con estos campos (nombres en inglés, como pide `AGENTS.md`):

| Campo | Contenido | §5.8 |
|---|---|---|
| `code` | Código estable en kebab-case (`arroz-grano-largo`), el que usa la IA | código |
| `ingredient` | Ingrediente en español ("Arroz") | ingrediente |
| `productName` | Nombre del producto en la ficha de Jumbo | nombre |
| `sku` | SKU leído del JSON-LD de la ficha | SKU |
| `url` | `https://www.jumbo.cl/<slug>/p` | URL de la ficha |
| `packageSize` | Tamaño del envase (número) | envase |
| `unit` | `g`, `ml` o `unit` | unidad |
| `tags` | Subconjunto de `gluten`, `lactose`, `meat`, `pork`, `fish`, `shellfish`, `egg`, `soy`, `peanut`, `tree_nuts`, `animal` | etiquetas |
| `perishable` | `true` / `false` | perecible |
| `staple` | `true` / `false` (sal, aceite, especias: vienen marcados "ya lo tengo") | básico |
| `alternatives` | `[]` en la v1 | alternativas |
| `verifiedAt` | Fecha `YYYY-MM-DD` de la última verificación | fecha |

### 3. Scripts · `scripts/catalog/`
`search.mjs` lista candidatos desde la búsqueda y `coverage.mjs` revisa que platos y catálogo se cubran entre sí. `verify.mjs` (Node sin dependencias): por cada entrada pide la ficha (`url`), lee el JSON-LD `Product` y compara el SKU y el nombre con el catálogo. Si coinciden, actualiza `verifiedAt`. Si no, la marca como fallida y no toca nada. Hace una petición por segundo, con un User-Agent genérico. Al final imprime el enlace de prueba con todos los SKU. La skill AGT-05 lo usa para volver a verificar.

### 4. Pruebas con carrito de invitado (`docs/PRUEBAS.md`)
1. **Todos los SKU en un enlace:** cargan todos (los agotados aparecen como "no disponibles", lo que es válido). Si llega vacío, se divide la lista en mitades hasta encontrar el SKU malo.
2. **Granel:** con un producto a granel (tomate, `unitMultiplier` 0.5), comprobar si `qty=1` significa 0,5 kg o 1 kg.

### 5. Regla en `AGENTS.md`
En "Datos y Jumbo": leer fichas con `curl` está permitido solo para curar o volver a verificar el catálogo, una petición por producto. La app nunca lo hace.

## Queda al constructor

- La lista exacta de platos e ingredientes, y qué producto elegir para cada ingrediente: marca común, envase típico de hogar (arroz 1 kg, leche 1 L, aceite 1 L) y la unidad que corresponda.
- **Granel** *(decisión del agente)*: `unit: "g"` y `packageSize` igual al tramo de venta (`unitMultiplier` × 1000, por ejemplo 500 g). **Confirmado el 2026-11-26:** `qty=1` es un tramo (`docs/PRUEBAS.md`).
- **Etiqueta `animal`** *(decisión del agente)*: marca lo de origen animal que no cubren las demás etiquetas (miel, gelatina), para que el filtro vegano sea determinista. `meat` incluye el pollo; el pescado va en `fish`.
- De dónde sale el gramaje cuando la ficha no lo trae en un campo: del nombre del producto ("Arroz Grado 2 1 kg"), revisado a mano.

## Al cerrar
- `npm`/lint/build no aplican (todavía no existe el proyecto Next.js). El script se prueba ejecutándolo.
- Pruebas registradas en `docs/PRUEBAS.md` y entrada en `docs/evidencia-ia.md`.
- CHECKLIST, PLANIFICACION y Linear se actualizan con `revision-planificacion`.
- Rama `feat/catalog-v1` → PR a `dev` (squash), solo con autorización del autor.
