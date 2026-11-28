# Wireframes (DIS-06)

- **Versión:** v1, 2026-11-25. Se actualiza después del focus group (FG-04).
- **Fuentes:** [`SPEC.md`](../../../SPEC.md) (secciones 5.1 a 5.7 y casos borde), [flujo de pantallas](../flujo-pantallas/README.md) (DIS-02) y [modelo de datos](../organizacion/README.md) (DIS-03).
- **Cómo se hizo:** generado con IA (Claude Code, skill `wireframer`) y revisado por el autor. Ver [`docs/evidencia-ia.md`](../../evidencia-ia.md).
- **Textos:** desde el 2026-11-26 siguen [`textos-interfaz.md`](../textos-interfaz.md) (DIS-07). Las capturas son de la v1 y no muestran 5 cambios menores de texto (ver "Cambios aplicados al prototipo" en ese documento); ninguna de las capturas elegidas para el PDF cambia.
- **Baja fidelidad:** escala de grises, letra a mano y bordes dibujados. No hay colores finales ni sistema visual, porque `DESIGN.md` se hace después del focus group. El nombre y el logo de la app quedan como `[Nombre]` y `logo`.

## Cómo abrirlo

**En línea:** [versión publicada para recibir opiniones](https://claude.ai/artifact/EUgkGccgu8Vu2SvwbNuqXu). Es privada: se comparte desde el menú Compartir de la página, y quienes la abran necesitan una cuenta de claude.ai. Los comentarios se dejan en la misma página. Los enlaces directos usan el formato `#lista` o `#lista-celular`.

**En local:** abre [`index.html`](index.html) en el navegador (necesita internet para la letra y los componentes `wired-elements`). Es un prototipo clickeable: se navega con los botones y enlaces de cada pantalla, como en la app.

- **Barra gris de arriba:** no es parte de la app. Sirve para saltar a cualquier pantalla y para cambiar entre **Computador** y **Celular**.
- **Enlace directo a una pantalla:** `index.html#semana/celular`, `index.html#lista/computador`, `index.html#onboarding/paso2/computador`, `index.html#compartida/celular`.
- **Recorrido sugerido para el focus group:** primer uso → Armar menú de la semana → Ver lista de compras (marcar "ya lo tengo") → Armar carrito en Jumbo → Ir a Mi semana → Comí afuera (marcar a todos) → Correr plato → Ajustes del hogar → Ver como lo ve la casa.

Los datos son de ejemplo: un hogar de 3 personas (Cami, Seba y Flo) con la semana del lunes 30 de noviembre al domingo 6 de diciembre, vista el miércoles 2.

## Pantallas

| # | Pantalla | Qué muestra | Capturas |
|---|---|---|---|
| 1 | **Primer uso: personas y rutina** | Asistente de 3 pasos. **Personas:** alias, tramo de edad, "¿cuánto come?" con la porción en palabras, cálculo opcional con datos del cuerpo y consentimiento, restricciones y alergias de una lista cerrada, y alimentos que no come buscados en el catálogo. **Rutina:** quién come en casa cada almuerzo y cena, y el tiempo para cocinar (rápido, normal o sin apuro); en celular se ve un día a la vez. **Inicio de la semana:** fecha de inicio, máximo de repeticiones y botón "Armar menú de la semana". | [personas, computador](capturas/01-primer-uso-personas-computador.png) · [personas, celular](capturas/01-primer-uso-personas-celular.png) · [rutina, computador](capturas/01-primer-uso-rutina-computador.png) · [rutina, celular](capturas/01-primer-uso-rutina-celular.png) |
| 2 | **Mi semana** (pantalla central) | La comida de hoy con "Comí afuera" y "Cambiar plato", el aviso del plato pendiente de la semana anterior, las comidas que quedan, la compra de la semana, lo que sobra en casa y los enlaces de la casa. Todo vuelve aquí después de la primera compra. | [computador](capturas/02-mi-semana-computador.png) · [celular](capturas/02-mi-semana-celular.png) |
| 3 | **Menú semanal** | Paso 1 del armado. Grilla de 7 días × almuerzo y cena (en celular, una tarjeta por día). Cada plato muestra tiempo, quiénes comen y "Cambiar plato". Marca las comidas sin nadie en casa, los platos repetidos ("mismo plato") y los pendientes. | [computador](capturas/03-menu-computador.png) · [celular](capturas/03-menu-celular.png) |
| 4 | **Cambiar plato** | Las reglas de esa comida (tiempo, quiénes comen, restricciones), platos del recetario del hogar con lo que aprovechan o lo que hay que comprar, y "Generar plato nuevo con IA". Avisa que el carrito nuevo trae solo lo que falta. | [computador](capturas/04-cambiar-plato-computador.png) · [celular](capturas/04-cambiar-plato-celular.png) |
| 5 | **Lista de compras** | Paso 2. Cada producto con su envase, cantidad de envases, **comidas de destino**, "te sobrarán ~…" y la casilla "Ya lo tengo". Los básicos vienen marcados. Los ingredientes del plato pendiente se descuentan solos. El resumen cuenta lo que va al carrito y tiene "Armar carrito en Jumbo". | [computador](capturas/05-lista-computador.png) · [celular](capturas/05-lista-celular.png) |
| 6 | **Carrito listo** | Paso 3. "Abrir carrito en Jumbo" con el enlace `jumbo.cl/?sku=…&qty=…`, el aviso **"Revisa tu carrito: Jumbo puede omitir productos no disponibles"**, la lista enviada con cantidades y destinos, y "Ver ficha" por producto como plan B si el carrito llega vacío. | [computador](capturas/06-carrito-computador.png) · [celular](capturas/06-carrito-celular.png) |
| 7 | **Comí afuera** | Casillas por alias para marcar quiénes comieron afuera. Si son todos, el plato queda pendiente y se ofrece correrlo a una comida posterior donde quepa (o a la semana siguiente), con aviso si lleva perecibles. Si son algunos, el plato se cocina igual. | [computador](capturas/07-comi-afuera-computador.png) · [celular](capturas/07-comi-afuera-celular.png) |
| 8 | **Enlaces compartidos** | En Ajustes del hogar. Crear un enlace con sus permisos (ver menú y lista siempre; comí afuera y ya lo tengo marcados por defecto; cambiar plato y armar carrito opcionales) y duración, copiar y revocar. Aviso de que ningún enlace muestra datos del cuerpo ni permite editar personas, rutina o la cuenta. | [computador](capturas/08-enlaces-computador.png) · [celular](capturas/08-enlaces-celular.png) |
| 9 | **Vista por enlace compartido** | Mi semana tal como la ve el resto de la casa: sin Ajustes, sin "Cambiar plato" ni "Armar carrito" (no habilitados en ese enlace). Incluye el estado "Este enlace ya no está activo". | [computador](capturas/09-vista-enlace-computador.png) · [celular](capturas/09-vista-enlace-celular.png) · [vencido](capturas/09-enlace-vencido-computador.png) |

## Para el documento de diseño (ENT-01)

El PDF tiene 3 páginas, así que en el documento se colocan solo las capturas más relevantes, y el documento lo declara. El resto de las pantallas está en este directorio y en el prototipo. Las capturas elegidas (aprobadas por el autor):

1. **Mi semana**, computador y celular lado a lado (muestra la pantalla central y el cambio de organización entre dispositivos).
2. **Lista de compras**, computador (destino, "ya lo tengo" y sobrantes: la idea central de la app).
3. **Carrito listo**, celular (el aviso y el plan B de las fichas).

Texto sugerido para el PDF: *"Se muestran las pantallas más relevantes; los wireframes de las 9 pantallas, en computador y celular, y el prototipo navegable están en `docs/diseno/wireframes/` del repositorio."*

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Prototipo clickeable (HTML y JavaScript sin dependencias de instalación) |
| `icons.js` | Íconos de `react-doodle-icons@1.0.0` (MIT) exportados a SVG para usarlos sin React |
| `capturas/` | Una captura por pantalla en computador y en celular |

## Decisiones y observaciones

- **Menú, lista y carrito son pasos de un mismo armado** (indicador "1 Menú → 2 Lista de compras → 3 Carrito en Jumbo"), y "Mi semana" es la pantalla de inicio después de la primera compra, como pidió el autor en DIS-02.
- **Precio y stock no aparecen.** El carrito solo dice que se ven en Jumbo.
- **El enlace de ejemplo no lleva SKU reales** (`sku=…`), porque el catálogo curado aún no existe (CAT-01).
- **Preguntas para el focus group** que estas pantallas permiten observar: si el destino por producto se entiende o es ruido, si el primer uso de 3 pasos se hace largo, si volverían a mitad de semana a marcar "Comí afuera" y qué permisos darían al compartir.
- **Detalle técnico:** de `wired-elements@3.0.0-rc.6` se cargan solo los componentes que funcionan (tarjeta, casilla, radio, campo de texto y búsqueda). Los desplegables y el indicador de carga se dibujan con CSS porque `wired-combo` y `wired-spinner` fallan en esa versión.
