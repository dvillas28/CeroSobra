# SPEC — Carrito de supermercado con destino

- **Versión:** v2.1 (2026-11-29): lo que sobra de los envases pasa a la semana siguiente (DIS-08, [diseño de construcción](docs/superpowers/specs/2026-11-29-build-plan-design.md)). La v2 (2026-11-28) trajo los cambios del focus group (FG-04) y la v1 salió del brainstorming del 2026-11-24.
- **Proyecto:** Proyecto 3 IIC103G, individual. Entrega el 2026-12-06 a las 22:00.
- **Fuentes:** [investigación del carrito de Jumbo](docs/investigacion/jumbo-carrito-por-url.md), [resumen del enunciado](docs/enunciado/Proyecto3_Enunciado_IIC103G_2026-2.resumen.md), [reporte del focus group](docs/focus-group/reporte.md).

## 1. Intención

Quien planifica las compras del hogar hoy compra "por tincada": echa al carro lo que parece faltar y parte termina sin usarse. En palabras del usuario objetivo, lo que busca es *"saber que lo que compraste lo vas a usar en una comida, no comprar por comprar"*.

La app le quita esa incertidumbre: arma un menú semanal para su hogar, compra solo lo que ese menú necesita, le dice para qué comida es cada producto, arma el carrito en Jumbo con un enlace y lo acompaña durante la semana para que nada quede sin destino cuando los planes cambian.

**Usuario objetivo:** la persona que planifica las compras del hogar. **Otros usuarios:** el resto de la casa, que participa en el día a día mediante un enlace compartido.

## 2. Objetivos, no objetivos y antiobjetivos

**Objetivos**

- Todo producto de la lista tiene al menos una comida de destino, visible junto al producto.
- Las cantidades alcanzan justo para quienes comen en casa en cada comida, según su porción.
- El carrito de Jumbo queda armado con un clic, en la sesión de la propia persona.
- Cuando el plan cambia ("comí afuera"), lo comprado se reasigna en vez de perderse.

**Criterio de éxito:** al terminar la semana queda muy poco en el refri o en la despensa sin haberse usado. Además, con el hogar ya configurado, armar la semana y llegar al carrito toma menos que llenar el carrito a mano en jumbo.cl (focus group, 24:15).

**No objetivos**

- Optimizar la nutrición, contar calorías como meta o armar dietas. Los datos de cada persona sirven solo para la porción.
- Precios, presupuesto, stock y comuna. Los muestra Jumbo en su carrito.
- Comprar o pagar desde la app. La persona confirma la compra en Jumbo.
- Desayuno y once (ver extensiones).

**Antiobjetivos** (la app fracasa aunque funcione si…)

- La lista incluye productos sin destino o "por si acaso", sugerencias extra o productos de impulso.
- Las cantidades sobran sistemáticamente, por ejemplo cocinando para 4 cuando 2 almuerzan en la oficina.
- El enlace deja a la persona con un carrito vacío y sin otra salida.
- Se exponen datos del cuerpo de alguien a quien solo tiene el enlace compartido.

## 3. Restricciones

- **Carrito por enlace a Jumbo:** `https://www.jumbo.cl/?sku=A,B&qty=1,2`. Sin automatizar el navegador, sin pedir credenciales de Jumbo. Las pruebas se hacen siempre con carrito de invitado. Lider está descartado porque bloquea el acceso automatizado.
- **Un SKU inexistente vacía todo el carrito.** Un SKU agotado se agrega y Jumbo lo marca como "no disponible". Jumbo no limita las cantidades sobre `cartLimit` (12). Detalle en la investigación.
- **Catálogo curado:** solo se pueden usar ingredientes del catálogo, porque solo ellos tienen un SKU verificado.
- **Servicios gratuitos.** Las cuentas usan un servicio o una librería gratuita.
- **Credenciales solo en variables de entorno** (local sin versionar y en Vercel). Subir una clave al repositorio significa nota 1,0.
- **Stack recomendado en clases:** Next.js + React + shadcn/ui, desplegado en Vercel, responsive.
- **Plazo:** la app es bonus. Lo obligatorio (documento, focus group, video) tiene prioridad si hay que recortar.

## 4. Enfoques considerados

### 4.1 Generación del menú

| Opción | Qué es | Costo y riesgo |
|---|---|---|
| A. IA restringida al catálogo | La IA devuelve los platos en JSON con ingredientes del catálogo y gramos; el código valida y calcula | Variedad alta; riesgo de cantidades poco realistas, acotadas por rangos |
| B. Recetario curado | Se escriben 40-60 recetas; la IA o un algoritmo solo las ordena | Muy confiable; días de trabajo y poca variedad |
| **C. A + recetario que crece** ✅ | Como A, y cada plato aceptado se guarda para reutilizarlo | Costo extra bajo, porque los platos ya se guardan para el seguimiento semanal |

**Elegida: C.** Es el enfoque híbrido (la IA propone, el código calcula y valida) más un recetario que sale casi gratis. "Cambiar un plato" puede ofrecer primero platos ya conocidos.

### 4.2 Cuentas y base de datos

| Opción | Qué es | Costo y riesgo |
|---|---|---|
| A. Supabase | Postgres y cuentas en un solo servicio gratuito | El plan gratuito se pausa tras 7 días sin uso; la app podría estar caída cuando la corrijan |
| **B. Neon + Better Auth** ✅ | Postgres en Neon (integración con Vercel) y cuentas con la librería Better Auth | Una pieza más que configurar; no se pausa |
| C. Firebase | Cuentas y base de datos de documentos | El modelo relacional (hogar, personas, semana, enlaces) se consulta y valida peor |

**Elegida: B.**

### 4.3 Otras decisiones con alternativas

| Tema | Elegida | Descartadas (y por qué) |
|---|---|---|
| Envases que sobran | **C:** el menú intenta usar el envase completo y lo que igual sobra se muestra | A, solo mostrar (no resuelve); B, cuadre perfecto (frágil) |
| Lo que ya hay en casa | **B:** marcar "ya lo tengo" en la lista | A, ignorarlo (rompe la promesa); C, inventario previo (esfuerzo antes de ver resultados) → extensión |
| Cambios de plan | **B:** "comí afuera" también durante la semana, con la compra hecha | A, solo antes de comprar (no calza con cómo se decide comer afuera) |
| Identidad | **Cuentas con correo y contraseña + enlace compartido con permisos** | Solo enlace (no permite guardar datos del cuerpo con seguridad); solo navegador (se pierde entre dispositivos) |
| Porción | **C:** porción declarada por defecto y cálculo opcional con datos del cuerpo | A sola (5 datos y datos sensibles para todos); B sola (pierde el cálculo, que el autor quiere) |
| Quién come cada comida | **B:** rutina semanal por persona | A, todos comen todo (sobra comida); C, ajustar comida a comida (14 ajustes por semana) |
| Comidas cubiertas | Almuerzo y cena, de lunes a domingo | Desayuno y once → extensión "básicos de la semana" |

## 5. Diseño

### 5.1 Cuenta y hogar

- La persona se registra con correo y contraseña (Better Auth). Cada cuenta tiene un hogar.
- La configuración del hogar incluye la **rutina** (5.3) y el **máximo de repeticiones de un plato por semana** (configurable, 2 por defecto).

### 5.2 Personas y porción

- Cada persona del hogar tiene un **alias** (no se piden nombres reales), sus **restricciones** y un **factor de porción**, por ejemplo 0,8×, 1,0× o 1,3×.
- **Restricciones** *(decisión del agente)*: se eligen de una **lista cerrada** (vegetariano, vegano, sin gluten, sin lactosa, sin cerdo, alergias a los alérgenos principales: maní, frutos secos, mariscos, pescado, huevo, soya). Los **alimentos que no come** se eligen entre los ingredientes del catálogo, no se escriben como texto libre. Así la validación es determinista.
- **Camino rápido (por defecto):** tramo de edad (niño, adolescente, adulto, adulto mayor) + "come poco, normal o harto". El código lo traduce a un factor.
- **Camino "calcular con mis datos" (opcional):** peso, altura, edad, sexo y nivel de actividad → Mifflin-St Jeor → calorías diarias → factor.
- Los dos caminos terminan en el mismo factor. El menú, la lista y las cantidades solo conocen el factor.
- El resultado se muestra en palabras ("según tus datos, tu porción es grande (1,3×)") y se puede ajustar a mano.
- **Consentimiento:** los datos del cuerpo se guardan en la cuenta solo si quien crea la cuenta acepta un consentimiento explícito a nombre del hogar. Sin consentimiento, el cálculo ocurre en el navegador y solo se guarda el factor con la marca "calculado con datos". Los datos del cuerpo de cada persona se pueden borrar desde su ficha.

### 5.3 Rutina y tiempo para cocinar

- Grilla semanal de 14 comidas (almuerzo y cena × 7 días). Cada día muestra su fecha ("lun 30 nov"), no solo el nombre del día.
- **Por persona:** qué comidas hace en casa (por ejemplo, "almuerzo lunes a viernes: no").
- **Por hogar:** tiempo disponible en cada comida: **rápido** (hasta 20 min), **normal** (hasta 45 min) o **sin apuro**.
- **Invitados por comida:** un número (0 por defecto) en cada comida de la semana, sin alias, edad ni restricciones. Cada invitado suma una porción normal (1,0×). Se fija al armar la semana y se puede cambiar durante ella; no queda en la rutina.
- La rutina se configura una vez. Las excepciones se cubren con "comí afuera" (5.6).

### 5.4 Menú semanal

1. El servidor le pide a la IA un menú para las comidas de la semana, entregándole: el catálogo (código, nombre, envase), las restricciones de las personas que comen en cada comida, el tiempo disponible de cada comida, el máximo de repeticiones, lo que hay en casa (5.6) para que lo prefiera y la indicación de preferir ingredientes que aprovechen envases completos.
2. La IA devuelve JSON: por cada comida, un plato con nombre, tiempo estimado y lista de ingredientes (código de catálogo + cantidad para una porción base de 1,0×, **en la unidad de esa entrada del catálogo**: g, ml o unidad).
3. El código **valida** (sección 6). Si falla, reintenta pidiendo corregir lo que no pasó.
4. El código calcula las cantidades: cantidad por porción base × (suma de los factores de quienes comen esa comida + número de invitados).
5. Cada plato aceptado se guarda en el **recetario** del hogar.

La persona puede **cambiar un plato**: la app ofrece primero platos del recetario que cumplan las reglas de esa comida y, si no hay o la persona lo pide, genera uno nuevo con la IA. Cada cambio recalcula la lista y los destinos.

Los platos repetidos se permiten hasta el máximo configurado y se muestran como "mismo plato".

**Repetir el menú de la semana pasada:** al armar una semana nueva, la persona puede partir del menú anterior en vez de pedir uno a la IA. Cada plato vuelve a la misma comida (lunes almuerzo → lunes almuerzo) y pasa por las reglas de la sección 6 con la rutina actual; si uno no las cumple, esa comida queda para cambiar el plato. Es el camino corto para la semana que se repite. Los platos pendientes entran primero, igual que en un menú nuevo.

### 5.5 Lista de compras y carrito

- La lista agrupa por producto del catálogo, y los productos se ordenan en secciones según su **categoría** (5.8), para saber a qué pasillo ir. Cada producto muestra:
  - las comidas de destino ("Arroz 1 kg → lunes almuerzo, jueves cena");
  - la cantidad de envases, redondeada hacia arriba;
  - si sobra parte de un envase, el aviso "te sobrarán ~800 ml".
- **"Ya lo tengo":** cada producto se puede marcar; sale del carrito pero conserva su destino ("ya lo tienes"). Los **básicos** (sal, aceite, especias) vienen marcados por defecto y se pueden desmarcar.
- Los ingredientes de platos **pendientes** de la semana anterior (5.6) se descuentan solos, como un "ya lo tengo" automático.
- **Botón "Armar carrito en Jumbo":** genera `https://www.jumbo.cl/?sku=…&qty=…` con los productos no marcados.
- Junto al botón, la app muestra siempre:
  - la lista exacta que envía;
  - el aviso "Revisa tu carrito: Jumbo puede omitir productos no disponibles";
  - un enlace a la ficha de cada producto en Jumbo, que sirve de plan B si el carrito llega vacío.
- Al generar el enlace, la app registra lo comprado para esa semana.
- **"Imprimir lista":** la lista se puede imprimir o guardar como PDF (desde el navegador), agrupada por categoría y con la cantidad de envases, para comprar en cualquier tienda. No incluye SKU ni enlaces.

### 5.6 Seguimiento durante la semana

- **Semana** *(decisión del agente)*: 7 días desde la fecha de inicio que elige la persona al armar el menú. Las comidas que ya pasaron no se incluyen. Hay una semana activa por hogar; la siguiente se arma cuando la persona lo pide.
- **Lo que hay en casa:** la app lleva, por hogar y a través de las semanas, lo comprado (más lo que se marcó "ya lo tengo" esa semana) menos lo que usaron las comidas ya cocinadas. Lo que sobra de los envases pasa a la semana siguiente: el menú nuevo intenta usarlo y la lista lo descuenta. Lo perecible que sobra cuenta solo una semana más. Si el menú cambia después de comprar (se cambia un plato, se corre uno), el nuevo carrito trae **solo lo que falta** respecto de lo que hay en casa. Generar el enlace otra vez no duplica lo ya comprado.
- La app muestra las comidas que quedan de la semana.
- **"Comí afuera"**: quien lo marca elige **quiénes** comieron afuera, con una casilla por alias. Cualquiera con ese permiso (dueño o enlace) puede marcar por cualquiera; los enlaces no están atados a una persona. Si todos los que comían ahí quedan marcados, el plato queda **pendiente** porque sus ingredientes ya están en casa. Si quedan marcados solo algunos, el plato se cocina igual y la porción sobrante no se reasigna en la v1.
- Con un plato pendiente, la app ofrece **correrlo a una comida posterior** de la misma semana, solo a comidas donde quepa en tiempo. El plato que estaba ahí se corre a su vez y lo que no alcance a entrar pasa a la semana siguiente. Un plato corrido se cocina con lo que ya hay en casa, aunque en la nueva comida coman otras personas; no se vuelve a comprar.
- Los platos con ingredientes **perecibles** (campo del catálogo) se priorizan al correr.
- Al armar la semana siguiente, los platos pendientes entran primero y sus ingredientes se descuentan de la lista.

### 5.7 Enlace compartido con permisos

- El dueño de la cuenta genera enlaces privados para el resto de la casa (por ejemplo, `…/h/k7f2-x9qa`). Se pueden tener varios, cada uno con sus permisos.
- **Permisos** que se marcan al generar el enlace:
  - ver el menú y la lista: siempre activo;
  - marcar "comí afuera": marcado por defecto;
  - marcar "ya lo tengo": marcado por defecto;
  - cambiar un plato;
  - generar el enlace al carrito de Jumbo.
- **Nunca permitido por enlace:** ver datos del cuerpo, editar personas o rutina, tocar la cuenta.
- **Duración:** la elige el dueño en días (7 por defecto). El dueño puede revocar el enlace en cualquier momento. Un enlace vencido o revocado muestra un mensaje claro y no da acceso.

### 5.8 Catálogo

Por cada entrada:
- ingrediente;
- categoría (por ejemplo, abarrotes, frutas y verduras, carnes, lácteos), para agrupar la lista;
- nombre del producto en Jumbo;
- SKU;
- URL de la ficha;
- tamaño del envase y su unidad (g, ml o unidad), que es también la unidad en que la IA expresa las cantidades;
- **etiquetas** para validar restricciones (contiene gluten, lactosa, carne, cerdo, y los alérgenos de la lista cerrada);
- si es perecible;
- si es básico;
- alternativas (extensión);
- fecha de última verificación.

Se verifica en la ficha de cada producto (no en el listado de búsqueda) antes de usarlo en la app. El catálogo v1 está en `web/data/catalog.json` con 81 entradas verificadas (CAT-01, 2026-11-26) y crece si hay tiempo; el menú solo puede ser tan variado como el catálogo.

### 5.9 Orden de construcción

Si el plazo obliga a recortar, se construye en este orden, para que el recorrido del video funcione aunque falte lo último:

1. **Imprescindible:** cuenta, hogar con personas (porción rápida) y rutina, menú con IA, lista con destino y "ya lo tengo", carrito en Jumbo.
2. **Segundo:** "comí afuera" con platos pendientes y lo que hay en casa; cambiar un plato.
3. **Tercero:** enlace compartido con permisos; cálculo de porción con datos del cuerpo.

## 6. Reglas que el código verifica

1. Todo ingrediente de un plato existe en el catálogo.
2. Ningún plato contiene un ingrediente cuyas etiquetas choquen con una restricción, o que esté entre los alimentos que no come, de alguien que come esa comida.
3. El tiempo estimado del plato no supera el tiempo disponible de la comida.
4. Ningún plato aparece más veces en la semana que el máximo configurado.
5. La cantidad por porción base de cada ingrediente está dentro de un rango razonable para ese ingrediente.
6. Todo producto de la lista tiene al menos un destino.
7. El enlace al carrito solo contiene SKU del catálogo verificado y cantidades enteras mayores que 0.
8. Ninguna ruta del enlace compartido devuelve datos del cuerpo ni permite una acción no marcada en sus permisos.

## 7. Casos borde

| Caso | Comportamiento |
|---|---|
| El carrito de Jumbo llega vacío (SKU obsoleto) | La lista con enlaces por ficha siempre está visible; el aviso invita a usarla |
| Producto agotado en Jumbo | Jumbo lo marca "no disponible"; la app ya avisó "revisa tu carrito" |
| Ninguna comida de la semana tiene a alguien en casa | No hay menú ni lista; mensaje que lo explica |
| Restricciones que el catálogo no puede cubrir en una comida | Se informa qué comida no se pudo armar y por qué, sin inventar ingredientes |
| La IA no pasa la validación tras los reintentos | Mensaje claro y opción de reintentar; no se muestra un menú inválido |
| Un plato pendiente no cabe en ninguna comida restante | Pasa a la semana siguiente |
| Cantidad grande de un producto (> 12 envases) | Se acepta, porque Jumbo no la limita; se calcula con envases razonables |
| Enlace compartido vencido o revocado | Mensaje "Este enlace ya no está activo"; no muestra datos |
| Se retira el consentimiento de datos del cuerpo | Se borran; se conserva solo el factor |

## 8. Extensiones (fuera de la v1)

- Básicos de la semana para desayuno y once (lista corta editable con destino "desayuno/once").
- Inventario de despensa al inicio.
- Alternativas por ingrediente cuando un producto no está disponible.
- Reasignar porciones sobrantes cuando solo algunos comen afuera.
- Recuperar la contraseña por correo (si el servicio de correo gratuito lo complica).
- Marcar los feriados en la grilla de la semana (focus group, 07:40).
- Recetas propias del hogar (focus group, 17:30).

## 9. Lo que respondió el focus group

La sesión del 2026-11-27 respondió parte de las dudas de la v1. El detalle está en el [reporte](docs/focus-group/reporte.md).

- **Para qué comida es cada producto:** no se cuestionó; pidieron agrupar la lista y poder imprimirla (5.5).
- **Porción:** prefieren pocos datos; para los invitados basta un número (5.3).
- **Enlace compartido:** sí, con un acceso controlado, como los permisos por defecto de 5.7.
- **Siguen sin validar:** volver a mitad de semana para "comí afuera", "ya lo tengo" frente a la despensa y los tres tiempos para cocinar. Se prueban en APP-04.

## 10. Decisiones que quedan al constructor

- Esquema de tablas, rutas y componentes.
- Proveedor y modelo de IA (con su clave solo en variables de entorno), cantidad de reintentos y formato exacto del JSON.
- Tabla de traducción de tramo de edad y apetito a factor, y de calorías a factor.
- Rangos razonables de gramos por ingrediente.
- Generación del identificador del enlace compartido (no adivinable).
- Cómo se mantiene coherente el estado si dos personas marcan cosas al mismo tiempo.
