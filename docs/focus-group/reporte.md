# Reporte del focus group (FG-04)

Fuente de la sección "Reporte del focus group" del documento de diseño (ENT-01). Se armó con las notas de la [pauta](pauta.md) y la transcripción de la grabación, que queda fuera del repositorio. Los cambios están aplicados en [`SPEC.md`](../../SPEC.md) v2 y en los [textos de interfaz](../diseno/textos-interfaz.md).

## Cómo se hizo

- **Fecha y lugar:** viernes 27 de noviembre de 2026, presencial, en la casa del autor. La sesión grabada dura 28:51.
- **Participantes:** 3 personas juntas en la misma conversación. El enunciado pide al menos 5; el autor decidió seguir con 3 (2026-11-26).
- **Consentimiento:** se avisó al comenzar que se grababa y que lo vería el equipo docente. Las tres personas dijeron que sí en voz alta (01:04 a 01:08). La cámara apuntó a las pantallas, sin mostrar caras.
- **Qué se mostró:** la [propuesta](propuesta.md) leída en voz alta y el [prototipo en baja fidelidad](../diseno/wireframes/README.md), no la app. Dos personas lo recorrieron en el computador y una en el celular.
- **Extracto:** 6:20, armado según [`extracto.md`](extracto.md). Se entrega por Canvas.

## Quiénes participaron

| Código | Quién es | Quién compra en su casa |
|---|---|---|
| P1 | Mujer de 51 años, vive con su esposo | Ella, los días de semana |
| P2 | Hombre de 19 años, vive con su hermano | Se turnan entre los dos |
| P3 | Hombre de 49 años, vive con su esposa | Él, los fines de semana |

Las tres personas planifican o hacen las compras de su hogar, que es el usuario objetivo de la app.

## Qué se observó

**Primer uso (personas y rutina)**

- Al agregar a una persona esperaban una confirmación de que quedó sumada a la casa (05:28).
- Valoraron que, si una alergia no está en la lista, se pueda buscar el ingrediente (06:30).
- P2 preguntó por el desayuno (06:57) y por los líquidos (09:38). La app planifica solo almuerzo y cena, y la pantalla no lo decía.
- P3 pidió la fecha de cada día y no solo el nombre ("lunes 14 de noviembre"), porque los feriados y las fiestas cambian el plan. P1 estuvo de acuerdo (07:40).
- P1, desde el celular, notó que no hay cómo sumar invitados o personas que comen de vez en cuando. Propuso indicar solo un número en la misma rutina, sin edad ni sexo, "para no enredarse con muchos datos" (08:38).
- Propusieron una "semana tipo", porque la semana se repite (09:43).
- Una persona esperaba el flujo al revés: elegir primero los platos y que de ahí salgan los ingredientes (10:00).

**Menú y cambiar plato**

- En el celular, el menú se ve con mucha información junta (13:00).
- Una persona dijo que a veces decide en la mañana qué cocinar y compra en ese momento (12:04). Se habló de ir al supermercado dos veces por semana (11:26).
- P1 preguntó si podría agregar recetas propias para no repetir siempre lo mismo (17:30). Creían que el recetario tenía 5 o 10 platos y no unos 40 (19:45).

**Mi semana, comí afuera y enlace compartido**

- El uso día a día no quedó claro y hubo confusión (15:08 a 16:24).
- Del enlace compartido, propusieron que el resto de la casa pueda marcar cambios, pero no alterar el menú (16:52).

**Lista de compras y carrito**

- P3 preguntó cuánto tiempo toma llegar al carrito de Jumbo desde una semana nueva, con la casa ya configurada. Dijo que la clave del éxito es demorarse menos que eligiendo cada producto en la web de Jumbo y que, si toma mucho, la gente se desmotiva (24:15 y 25:51). El resto de la sesión se discutió esto.
- P1 propuso tener la lista para ir a cualquier tienda o para quien no usa celular, aunque sea "un pantallazo" (27:30 y 28:02).
- P3 sugirió agrupar la lista por tipo de producto, para saber a qué pasillo ir (28:17).
- P2 preguntó por un modo económico con presupuesto ("que no se pase de cincuenta lucas") (19:55).

**Diseño**

- A P3 le gustó el wireframe simple, en blanco y negro y "medio a mano" (21:39).
- A todos les gustaron los colores del moodboard y dijeron que no se confunden con los de Jumbo ni con los de otro supermercado (22:30).

## Qué se aprendió

Respuesta a las dudas que se llevaron (`SPEC.md` v1, §9):

| Duda | Qué respondió el grupo |
|---|---|
| ¿Sirve ver para qué comida es cada producto? | No lo cuestionaron. Lo que pidieron de la lista fue agruparla por tipo y poder llevarla impresa. |
| ¿Volverían a mitad de semana para marcar "comí afuera"? | **Sin respuesta clara.** El uso día a día confundió y no se llegó a discutir. |
| ¿Declarar la porción o calcularla con datos? | Prefieren pocos datos: para los invitados pidieron solo un número, "para no enredarse". Nadie pidió el cálculo con peso y altura. |
| ¿"Ya lo tengo" o registrar la despensa? | **No se discutió.** |
| ¿Compartirían el hogar por enlace? ¿Con qué permisos? | Sí, con un acceso controlado: que el resto marque cambios, pero que no altere el menú. Calza con los permisos por defecto de la v1. |
| ¿Calzan los tres tiempos para cocinar? | **No se discutió.** |

Lo más importante que se aprendió no estaba entre las dudas: **para el grupo, el valor de la app está en el tiempo que ahorra**. Si armar la semana toma más que llenar el carrito a mano, no la usarían. Por eso se agregó "Repetir el menú de la semana pasada" y se medirá el tiempo del flujo en la prueba con una persona (APP-04).

También se aprendió que la sesión no alcanzó para probar el seguimiento durante la semana, que es la parte más propia de la idea. La explicación de "Mi semana" fue confusa, y eso se corrige en los textos de esa pantalla.

## Qué se cambió

| Observación | Cambio | Dónde |
|---|---|---|
| Fecha de cada día (07:40) | Cada día muestra su fecha ("lun 30 nov") | `SPEC.md` §5.3 y §5.6 |
| Feriados (07:40) | Quedan como extensión | `SPEC.md` §8 |
| Invitados (08:38) | Número de invitados por comida, con porción normal (1,0×) cada uno | `SPEC.md` §5.3 y §5.4 |
| Semana tipo (09:43) y tiempo del flujo (24:15) | "Repetir el menú de la semana pasada" y meta de tiempo para APP-04 | `SPEC.md` §5.4 |
| Lista por tipo (28:17) | Campo `category` en el catálogo y lista agrupada por él | `SPEC.md` §5.5 y §5.8 |
| Lista para cualquier tienda (28:02) | Botón "Imprimir lista" | `SPEC.md` §5.5 |
| Desayuno y líquidos (06:57, 09:38) | La rutina dice "Planificamos almuerzo y cena" | `textos-interfaz.md` |
| Confirmación al agregar (05:28) | Mensaje al agregar a una persona | `textos-interfaz.md` |
| Uso día a día (15:08) | "Mi semana" explica qué hacer hoy y cuándo volver | `textos-interfaz.md` |
| Tamaño del recetario (19:45) | "Cambiar plato" dice cuántos platos hay | `textos-interfaz.md` |

## Qué no se cambió y por qué

- **Bebidas y productos que no son de un plato:** chocan con el antiobjetivo "la lista incluye productos sin destino". Quedan con el desayuno en la extensión "básicos de la semana".
- **Recetas propias:** siguen fuera de la v1 por alcance. Lo que se corrige es la idea de que hay pocas recetas.
- **Presupuesto:** precios y presupuesto son un no objetivo. Los muestra Jumbo en su carrito.
- **Elegir primero los platos:** "Cambiar plato" ya cubre ese caso y la app parte de la rutina para no sobrar comida.
- **Comprar dos veces por semana o el mismo día:** el SPEC ya lo permite, porque un carrito nuevo trae solo lo que falta. No se cambia.
- **Menú denso en el celular:** se resuelve en la app siguiendo `DESIGN.md`, no en el SPEC.

## Limitaciones

- Participaron 3 personas y no 5.
- "Comí afuera", "ya lo tengo", los tiempos para cocinar y los permisos del enlace se vieron poco o nada, así que esas decisiones de la v1 siguen sin validar.
- El moderador es el autor de la idea y en varios momentos explicó el alcance (desayuno, líquidos, recetas propias) en vez de preguntar qué harían en su lugar.
