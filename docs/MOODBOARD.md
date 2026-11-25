# Moodboard (DIS-04)

- **Versión:** v1, 2026-11-25. Es la entrada del sistema de diseño (DIS-05), que se hace después del focus group.
- **Dirección elegida por el autor:** apps de planificación de comidas.
- **Cómo se hizo:** la IA (Claude Code) buscó y verificó en la web las apps de referencia, y generó los esquemas del tablero visual. El detalle está en [`evidencia-ia.md`](evidencia-ia.md#moodboard-dis-04).
- **Versión para el PDF:** [`diseno/moodboard/moodboard.png`](diseno/moodboard/moodboard.png), generada desde [`moodboard.html`](diseno/moodboard/moodboard.html).

![Moodboard](diseno/moodboard/moodboard.png)

Los esquemas no son capturas de pantalla. Cada uno muestra solo el patrón que se toma de la app, con datos de nuestra app, y no usa sus logos, colores ni nombres de marca.

## Referencias

La promesa que guía la selección es *"saber que lo que compraste lo vas a usar en una comida, no comprar por comprar"*.

| # | Referencia | Qué se toma | Por qué sirve a la promesa |
|---|---|---|---|
| 1 | [Cookidoo, sección "Mi semana"](https://cookidoo.es/foundation/es-ES/pages/new-cookidoo-relaunch) | El nombre "Mi semana" para la pantalla central y la lista que se puede ver por receta o por ingrediente | Ver la lista por receta es ver el destino de cada producto |
| 2 | [Samsung Food](https://samsungfood.com/meal-planner/) | La grilla de platos de la semana y una sola acción que pasa el plan completo a la lista | Si la lista sale siempre del menú, no entra nada sin destino |
| 3 | [Jow](https://jow.com/) | El recorrido completo, de elegir platos a llenar el carrito del supermercado, con porciones según el tamaño del hogar. Se dejan fuera las ofertas y los precios | Es lo más cercano a nuestro flujo: compra solo lo que piden las recetas |
| 4 | [Plan to Eat](https://www.plantoeat.com/) | El calendario donde un plato se mueve de día y se marca como hecho, y la lista armada por rango de fechas | Inspira "correr plato" cuando alguien come afuera y la semana que parte en una fecha elegida |
| 5 | [Paprika](https://www.paprikaapp.com/) | La despensa que desmarca sola en la lista lo que ya hay, y el aviso en rojo de lo que vence | Inspira "ya lo tengo", los básicos marcados por defecto y la prioridad de los perecibles |
| 6 | [Mealime](https://www.mealime.com/) (cerró el 21 de octubre de 2026) | Las fichas por persona con restricciones, lo que no come y la porción, y las recetas acotadas en tiempo | Las porciones por persona evitan cocinar de más, y el tiempo calza con la rutina (rápido, normal, sin apuro) |
| 7 | [Ollie](https://ollie.ai/) | La IA que arma el plan respetando las alergias de cada integrante y aprende de los platos aceptados | Calza con "cambiar plato" ofreciendo primero platos ya conocidos, y con el recetario que crece |
| 8 | [Eat This Much](https://www.eatthismuch.com/) (contraejemplo) | Se evita poner calorías y macros al centro. Solo se rescata que lo que ya hay en casa se usa primero | El `SPEC.md` excluye las dietas; el ejemplo muestra lo que la app **no** debe parecer |

## Dirección que sale del moodboard

**De uso**

- La semana completa se ve en una pantalla, con cada comida como una tarjeta.
- Cada producto de la lista muestra su comida de destino, y la lista también se puede ver por plato.
- Del menú al carrito de Jumbo hay una sola acción ("Armar carrito en Jumbo").
- Mover un plato a otra comida es tan directo como arrastrarlo.
- Cada persona tiene una ficha con alias, restricciones y porción, sin datos del cuerpo a la vista.
- No aparecen precios, ofertas ni calorías.

**Visual (propuesta para DIS-05)**

| Color | Uso propuesto |
|---|---|
| Papel `#FAF7F0` | Fondo, cálido como un cuaderno de cocina |
| Tinta `#1F2A24` | Texto |
| Hierba `#3E7C59` | Destino de cada producto y acción principal |
| Mostaza `#D9A62E` | Ingredientes |
| Tomate `#C8553D` | Plato pendiente y perecibles por vencer |

La tipografía del tablero (Fraunces para títulos y Atkinson Hyperlegible para el texto) es una propuesta. La decisión final se toma en `DESIGN.md`.
