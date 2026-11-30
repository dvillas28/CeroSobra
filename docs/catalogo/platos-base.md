# Platos base del catálogo v1 (CAT-01)

Lista de platos caseros a partir de la cual se armó el catálogo curado (`web/data/catalog.json`), según el enfoque A del [diseño](../superpowers/specs/2026-11-26-catalog-v1-design.md). Cada ingrediente se escribe con su `code` del catálogo.

Sirve para dos cosas:
1. **Revisar la cobertura:** todo plato se puede cocinar solo con productos del catálogo, y todo producto del catálogo lo usa al menos un plato.
2. **Dar ejemplos al prompt del menú (APP-02):** la IA puede proponer otros platos, pero estos muestran combinaciones que funcionan con el catálogo.

**Tiempo:** rápido (hasta 20 min), normal (hasta 45 min) o sin apuro, como en `SPEC.md` §5.3. **Apto para:** se deduce de las etiquetas del catálogo. Se anota aquí solo para revisar que cada restricción de la lista cerrada tenga platos.

Los básicos (`sal`, `pimienta`, `aceite-vegetal`, `aceite-de-oliva`, `comino`, `oregano`, `aji-de-color`, `merken`, `pimenton-dulce`, `laurel`, `vinagre`, `azucar`) vienen marcados "ya lo tengo" en la lista (`SPEC.md` §5.5).

| # | Plato | Tiempo | Apto para | Ingredientes |
|---|---|---|---|---|
| 1 | Cazuela de vacuno | sin apuro | sin gluten | `carne-cubos`, `papa`, `zapallo`, `choclo-grano`, `porotos-verdes`, `cebolla`, `zanahoria`, `arroz`, `oregano`, `sal` |
| 2 | Cazuela de pollo | normal | sin gluten | `trutro-pollo`, `papa`, `zapallo`, `choclo-grano`, `cebolla`, `zanahoria`, `arroz`, `sal` |
| 3 | Porotos con riendas | sin apuro | sin lactosa | `porotos-tortola`, `spaghetti`, `zapallo`, `cebolla`, `ajo`, `longaniza`, `aji-de-color`, `aceite-vegetal`, `sal` |
| 4 | Porotos granados | normal | vegano, sin gluten | `porotos-granados`, `pasta-de-choclo`, `zapallo`, `cebolla`, `albahaca`, `aceite-vegetal`, `sal` |
| 5 | Lentejas con arroz | normal | vegano, sin gluten | `lentejas`, `arroz`, `zanahoria`, `cebolla`, `pimenton`, `ajo`, `comino`, `perejil`, `aceite-vegetal`, `sal` |
| 6 | Garbanzos guisados con espinaca | normal | vegano, sin gluten | `garbanzos`, `espinaca`, `cebolla`, `zanahoria`, `ajo`, `pimenton-dulce`, `laurel`, `aceite-de-oliva`, `sal` |
| 7 | Charquicán | normal | sin gluten | `carne-molida`, `papa`, `zapallo`, `choclo-grano`, `arvejas`, `cebolla`, `ajo`, `huevos`, `aceite-vegetal`, `sal` |
| 8 | Pastel de choclo | sin apuro | sin gluten | `pasta-de-choclo`, `carne-molida`, `cebolla`, `huevos`, `aceitunas`, `albahaca`, `leche`, `azucar`, `comino`, `sal` |
| 9 | Arroz con pollo | normal | sin gluten, sin lactosa | `trutro-pollo`, `arroz`, `arvejas`, `zanahoria`, `pimenton`, `cebolla`, `ajo`, `aceite-vegetal`, `sal` |
| 10 | Tallarines con salsa boloñesa | normal | sin cerdo | `spaghetti`, `carne-molida`, `passata`, `cebolla`, `zanahoria`, `ajo`, `queso-parmesano`, `oregano`, `sal` |
| 11 | Tallarines con salsa de tomate | rápido | vegetariano | `spaghetti`, `passata`, `cebolla`, `ajo`, `queso-parmesano`, `oregano`, `aceite-de-oliva`, `sal` |
| 12 | Spaghetti sin gluten con salsa de tomate | rápido | vegano, sin gluten | `spaghetti-sin-gluten`, `passata`, `cebolla`, `ajo`, `albahaca`, `aceite-de-oliva`, `sal` |
| 13 | Tallarines con champiñones y crema | rápido | vegetariano | `spaghetti`, `champinones`, `crema`, `ajo`, `queso-parmesano`, `pimienta`, `sal` |
| 14 | Tallarines al ajillo con camarones | rápido | sin lactosa | `spaghetti`, `camarones`, `ajo`, `perejil`, `merken`, `aceite-de-oliva`, `sal` |
| 15 | Tortilla de zapallo italiano | rápido | vegetariano, sin gluten | `huevos`, `zapallo-italiano`, `cebolla`, `queso-gauda`, `aceite-vegetal`, `sal` |
| 16 | Omelette de jamón y queso con ensalada | rápido | sin gluten | `huevos`, `jamon`, `queso-gauda`, `tomate`, `lechuga`, `aceite-de-oliva`, `sal` |
| 17 | Pollo al horno con papas | sin apuro | sin gluten, sin lactosa | `trutro-pollo`, `papa`, `ajo`, `limon`, `oregano`, `pimenton-dulce`, `aceite-vegetal`, `sal` |
| 18 | Merluza apanada con puré | normal | sin cerdo | `merluza`, `pan-rallado`, `huevos`, `harina`, `papa`, `leche`, `mantequilla`, `limon`, `aceite-vegetal`, `sal` |
| 19 | Salmón al horno con arroz y brócoli | normal | sin gluten, sin lactosa | `salmon`, `arroz`, `brocoli`, `limon`, `ajo`, `aceite-de-oliva`, `sal` |
| 20 | Bistec con arroz y ensalada chilena | rápido | sin gluten, sin lactosa | `bistec`, `arroz`, `tomate`, `cebolla`, `cilantro`, `aceite-vegetal`, `sal` |
| 21 | Chuletas de cerdo con puré | normal | sin gluten | `chuleta-cerdo`, `papa`, `leche`, `mantequilla`, `ajo`, `sal`, `pimienta` |
| 22 | Salchichas con puré y ensalada de betarraga | rápido | sin gluten | `salchichas`, `papa`, `leche`, `mantequilla`, `betarraga`, `aceite-vegetal`, `vinagre`, `sal` |
| 23 | Hamburguesas caseras con ensalada | normal | sin cerdo | `carne-molida`, `pan-hamburguesa`, `huevos`, `lechuga`, `tomate`, `palta`, `cebolla`, `mayonesa`, `sal` |
| 24 | Tacos de carne molida | rápido | sin lactosa | `tortillas-trigo`, `carne-molida`, `cebolla`, `pimenton`, `tomate`, `palta`, `limon`, `comino`, `sal` |
| 25 | Tacos de porotos negros | normal | vegano | `tortillas-trigo`, `porotos-negros`, `cebolla`, `pimenton`, `tomate`, `palta`, `cilantro`, `limon`, `comino`, `sal` |
| 26 | Wok de pollo con verduras y arroz | rápido | sin lactosa | `pechuga-pollo`, `arroz`, `pimenton`, `zapallo-italiano`, `zanahoria`, `cebolla`, `salsa-de-soya`, `aceite-vegetal` |
| 27 | Wok de tofu con verduras y maní | rápido | vegano | `tofu`, `arroz`, `brocoli`, `pimenton`, `zanahoria`, `mani`, `salsa-de-soya`, `ajo`, `aceite-vegetal` |
| 28 | Quínoa con verduras y garbanzos | normal | vegano, sin gluten | `quinoa`, `garbanzos`, `pimenton`, `zapallo-italiano`, `cebolla`, `limon`, `aceite-de-oliva`, `sal` |
| 29 | Sopa de verduras con fideos | normal | vegano | `fideos-cabellos-de-angel`, `papa`, `zanahoria`, `zapallo`, `cebolla`, `porotos-verdes`, `caldo-verduras`, `sal` |
| 30 | Sopa de pantrucas | normal | vegetariano | `harina`, `huevos`, `papa`, `zanahoria`, `cebolla`, `caldo-verduras`, `perejil`, `sal` |
| 31 | Crema de zapallo y camote | normal | vegano | `zapallo`, `camote`, `cebolla`, `bebida-avena`, `ajo`, `aceite-de-oliva`, `sal`, `pimienta` |
| 32 | Pollo arvejado con papas | normal | sin gluten, sin lactosa | `pechuga-pollo`, `arvejas`, `zanahoria`, `cebolla`, `papa`, `ajo`, `aceite-vegetal`, `sal` |
| 33 | Guiso de porotos verdes | normal | vegetariano, sin gluten | `porotos-verdes`, `papa`, `cebolla`, `choclo-grano`, `huevos`, `aji-de-color`, `aceite-vegetal`, `sal` |
| 34 | Ensalada de corbatas con atún | rápido | sin lactosa | `fideos-corbatas`, `atun`, `choclo-grano`, `tomate`, `mayonesa`, `limon`, `sal` |
| 35 | Ensalada de espinaca, nueces y queso fresco | rápido | vegetariano, sin gluten | `espinaca`, `nueces`, `queso-fresco`, `tomate`, `pepino`, `aceite-de-oliva`, `limon`, `sal` |
| 36 | Ensalada de repollo y zanahoria con huevo duro | rápido | vegetariano, sin gluten, sin lactosa | `repollo`, `zanahoria`, `huevos`, `pepino`, `limon`, `aceite-vegetal`, `sal` |

## Cobertura de restricciones

Cada restricción de la lista cerrada (`SPEC.md` §5.2) tiene varios platos posibles. `node scripts/catalog/coverage.mjs` recalcula esta tabla a partir de las etiquetas del catálogo y falla si un plato usa un código que no existe, si un producto no lo usa ningún plato o si la columna "Apto para" no coincide con las etiquetas.

| Restricción | Platos aptos (de 36) |
|---|---|
| vegetariano | 16 |
| vegano | 9 |
| sin gluten | 21 |
| sin lactosa | 26 |
| sin cerdo | 32 |
| alergia al maní | 35 |
| alergia a frutos secos | 35 |
| alergia a mariscos | 35 |
| alergia al pescado | 33 |
| alergia al huevo | 26 |
| alergia a la soya | 34 |

## Decisiones del agente

- El **caldo de verduras** y la **bebida de avena** se etiquetan con `gluten` por precaución: el caldo en tableta suele llevar trigo, y la avena puede tener trazas. Los platos sin gluten no los usan.
- El **trutro de pollo** se vende por peso en tramos de 850 g, y el **camote** a granel en tramos de 500 g. El catálogo los registra en g con ese tramo como envase, porque en el enlace `qty=1` es un tramo (confirmado con carrito de invitado, `docs/PRUEBAS.md`).
- Las **aceitunas** se registran por su peso drenado (200 g), que es lo que usa la receta, no por el neto (340 g).
- El **atún** se registra por su peso drenado (91 g de 140 g neto), por la misma razón.
