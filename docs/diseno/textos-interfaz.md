# Textos de interfaz (DIS-07)

- **Versión:** v3, 2026-11-29, con el nombre de la app (AGT-03). La v2 (2026-11-28) incorporó los cambios del [focus group](../focus-group/reporte.md) (FG-04). Con el nombre se revisaron los textos y ninguno más cambia, porque ninguno nombraba la app.
- **Fuentes:** [wireframes](wireframes/README.md) (DIS-06), [`SPEC.md`](../../SPEC.md) (secciones 5 y 7) y las reglas de [`AGENTS.md`](../../AGENTS.md).
- **Uso:** es la referencia de los textos para el prototipo del focus group y para la app (APP-01 en adelante). Si la app necesita un texto que no está aquí, se agrega a este documento con las mismas reglas.

## Reglas

1. **Español de Chile y trato de "tú".** Se usan palabras de la casa ("come harto", "correr un plato", "ya lo tengo"), sin tecnicismos ni anglicismos.
2. **Cada botón nombra la acción que ejecuta:** verbo + objeto ("Armar carrito en Jumbo", "Correr plato", "Revocar enlace"). No se usan "Enviar", "Aceptar", "OK" ni "Continuar" sin decir a dónde.
3. **Cada mensaje de error dice qué falta y cómo seguir.** Tiene dos partes: lo que pasó o falta, y la acción que lo resuelve ("Marca al menos a una persona para continuar").
4. **Un permiso no habilitado también dice cómo seguir:** a quién pedírselo.
5. **Sin precios, stock ni comuna.** Cuando haga falta, se dice que se ven en Jumbo.
6. **Nombres de personas:** siempre el alias que eligió el hogar. Los ejemplos usan Cami, Seba y Flo.
7. **El nombre de la app es CeroSobra**, escrito junto y con dos mayúsculas. Va en la barra lateral, en la barra superior del celular y en el título de la pestaña. El prototipo del focus group conserva `[Nombre]`, porque es evidencia de lo que vio el grupo.

## Textos fijos

| Texto | Dónde aparece | Por qué no cambia |
|---|---|---|
| **Revisa tu carrito: Jumbo puede omitir productos no disponibles.** | Carrito listo, junto al enlace | Lo exige `AGENTS.md` |
| **Si el carrito llega vacío o falta algo, agrégalo desde su ficha.** | Carrito listo, sobre la lista enviada | Es el plan B de `SPEC.md §7` |
| **Abre tu carrito en jumbo.cl. Precio y stock los ves allá.** | Lista de compras, bajo "Armar carrito en Jumbo" | Deja claro que la app no muestra precio ni stock |
| **Ningún enlace muestra los datos del cuerpo ni permite editar personas, rutina o tu cuenta.** | Crear enlace | Es la regla 8 de `SPEC.md §6` |

> `SPEC.md §5.5` decía "Jumbo puede **marcar productos como** no disponibles". Se corrigió en FG-04 (2026-11-28), con permiso del autor, para usar el mismo texto de `AGENTS.md`: "Jumbo puede **omitir** productos no disponibles".

## Navegación

| Elemento | Computador | Celular |
|---|---|---|
| Pantalla central | Mi semana | Mi semana |
| Menú | Menú | Menú |
| Lista | Lista de compras | Lista |
| Ajustes | Ajustes del hogar | Ajustes |
| Cuenta | Mi cuenta | (ícono de persona) |
| Tema (agregado en APP-06) | Sistema · Claro · Oscuro (íconos con su nombre; el grupo se llama "Tema" solo para lectores de pantalla) | Cambiar tema (menú con Sistema, Claro y Oscuro) |
| Vista compartida | Entraste con un enlace compartido | enlace compartido · Salir |
| Pasos del armado | 1 Menú —— 2 Lista de compras —— 3 Carrito en Jumbo | igual |

## Textos por pantalla

### 0. Portada y cuenta

Se agregaron al construir APP-02 (2026-11-29), porque los wireframes no tenían estas pantallas. La portada se amplió en APP-09 (2026-11-30). La cuenta pide solo correo y contraseña.

| Elemento | Texto |
|---|---|
| **Portada** · Título | Que nada de lo que compres quede sin usar *(APP-09; antes "CeroSobra", que ahora va en el encabezado)* |
| Ayuda | Arma el menú de tu semana y compra solo lo que necesita. Cada producto de la lista sabe para qué comida es. |
| Botones | **Crear cuenta** · Ya tengo cuenta: **Iniciar sesión** |
| Recorte 1 | Martes · Almuerzo: Cazuela de pollo · Cena: Tortilla de acelga |
| Recorte 2 | Pechuga de pollo · 1 kg, con las etiquetas "Mar almuerzo" y "Jue cena" |
| Recorte 3 | **15 productos** listos para tu carrito en Jumbo |
| Texto para lectores de pantalla | Ejemplo: el menú del martes, la pechuga de pollo que se compra para el almuerzo del martes y la cena del jueves, y 15 productos listos para tu carrito en Jumbo. |
| Pasos | Paso 1 · Cuéntanos quién come en casa — Paso 2 · La IA arma tu menú — Paso 3 · Revisa la lista con destinos — Paso 4 · Abre tu carrito en Jumbo |
| Título de los pasos (solo lectores de pantalla) | Cómo se usa |
| Recorte del cierre | Miércoles · Almuerzo — **Comí afuera.** Las lentejas pasan al jueves. |
| Cierre · Título | Si cambian los planes, nada se pierde |
| Cierre · Texto | Marca "Comí afuera" y el plato se corre a otro día. Comparte la semana con tu casa con un enlace. |
| **Crear cuenta** · Título | Crea tu cuenta |
| Ayuda | Con tu cuenta guardas tu hogar, la rutina y el menú de cada semana. |
| Campos | Correo · Contraseña (ayuda: Al menos 8 caracteres.) |
| Botón | **Crear cuenta** |
| Enlace | ¿Ya tienes cuenta? Inicia sesión |
| **Iniciar sesión** · Título | Inicia sesión |
| Campos | Correo · Contraseña |
| Botón | **Iniciar sesión** |
| Enlace | ¿No tienes cuenta? Crea una |
| Cerrar sesión | **Cerrar sesión** |

### 1. Primer uso

| Elemento | Texto |
|---|---|
| Ayuda superior | Configura tu hogar una vez: después solo armas la semana |
| Pasos | 1 Personas —— 2 Rutina —— 3 Inicio de la semana |
| **Paso 1** · Título | ¿Quiénes comen en tu casa? |
| Ayuda | Usa un alias, no hace falta el nombre real. La porción de cada persona ajusta las cantidades de la lista. |
| Campos | Alias (ej.: Cami, Papá, Flo) · Tramo de edad (Niño o niña, Adolescente, Adulto, Adulto mayor) · ¿Cuánto come? (Come poco, Normal, Come harto) |
| Resultado de la porción | Su porción es **normal (1,0×)**. Puedes ajustarla a mano. |
| Enlace | Calcular la porción con sus datos (opcional) |
| Datos del cuerpo | Peso (kg) · Altura (cm) · Edad · Sexo · Actividad física |
| Consentimiento | Acepto guardar estos datos en la cuenta, a nombre del hogar |
| Ayuda del consentimiento | Sin tu consentimiento, el cálculo se hace en este navegador y solo se guarda la porción. Nadie que entre con un enlace compartido ve estos datos. |
| Restricciones | Vegetariano · Vegano · Sin gluten · Sin lactosa · Sin cerdo |
| Alergias | Maní · Frutos secos · Mariscos · Pescado · Huevo · Soya |
| Alimentos que no come | Busca un ingrediente, ej.: champiñones |
| Botones | **Quitar persona** · **Editar** · **Agregar persona** · **Calcular porción** · **Continuar a la rutina** |
| Confirmación al agregar | Agregaste a Flo a tu casa. |
| Ajuste a mano | Porción a mano (ej.: 1,3) · ayuda: Déjalo vacío para usar la porción según cuánto come. |
| Confirmar quitar persona | ¿Quitas a Flo de tu casa? También sale de la rutina. · **Quitar persona** · **Mantener a Flo** |
| Ficha cerrada | Flo · Niño o niña · Normal · porción pequeña (0,6×) · no come champiñones |
| Buscar alimento sin resultados | No encontramos ese alimento en el catálogo. Prueba con otro nombre. |
| **Paso 2** · Título | ¿Quién come en casa cada día? |
| Ayuda | Marca las comidas que cada persona hace en casa y cuánto tiempo tienen para cocinar. Lo configuras una vez; si un día cambia el plan, usa "Comí afuera". |
| Tiempo para cocinar | Toca el tiempo para cambiarlo: rápido (hasta 20 min), normal (hasta 45 min) o sin apuro. |
| Comidas que cubre | Planificamos almuerzo y cena. El desayuno y la once no entran en la lista. |
| Días | lun 30 nov · mar 1 dic · … (cada día con su fecha) |
| Botones | **Volver a personas** · **Continuar al inicio de la semana** |
| **Paso 3** · Título | ¿Desde qué día armamos la semana? |
| Ayuda | El menú cubre 7 días desde la fecha que elijas. Las comidas que ya pasaron no se incluyen. |
| Campos | Primer día · Máximo de veces que se repite un plato en la semana · Invitados por comida |
| Invitados | ¿Vienen invitados? Suma cuántos en cada comida. Cada uno cuenta como una porción normal. |
| Repetir semana | Usa el menú de la semana pasada para no armarlo de nuevo. Los platos que no calcen con la rutina de esta semana quedan para cambiar. |
| Resumen | Tu semana · lun 30 nov – dom 6 dic · 11 comidas en casa · 3 almuerzos sin nadie en casa · 1 plato pendiente de la semana pasada |
| Cargando | Armando tu menú con lo que hay en el catálogo… |
| Botones | **Volver a la rutina** · **Armar menú de la semana** · **Repetir el menú de la semana pasada** |
| Botón de tiempo (lector de pantalla) | Tiempo para cocinar del lun 30 nov, almuerzo: rápido. Toca para cambiarlo. |
| Invitados por comida | Invitados del lun 30 nov, almuerzo |
| Confirmación | Tu menú está listo. Revísalo y cambia lo que no te guste. |

### 2. Mi semana

| Elemento | Texto |
|---|---|
| Título | Mi semana |
| Subtítulo | lun 30 nov – dom 6 dic · quedan 9 comidas |
| Qué hacer hoy | Abre Mi semana antes de cocinar: te dice qué toca hoy y qué ingredientes usa. Si alguien come afuera, márcalo aquí y el plato no se pierde. |
| Comida de hoy | Hoy · miércoles 2 · cena · Usa: spaghetti, carne molida, salsa de tomate, cebolla. Todo ya está en casa. |
| Plato pendiente | **Charquicán** quedó pendiente la semana pasada. Sus ingredientes ya están en casa y lo tienes el viernes 4 en la cena. |
| Secciones | Lo que queda de la semana · Compra de la semana · En casa · Resto de la casa |
| Compra | Carrito armado el dom 29 nov · 13 productos. Si cambias un plato, el carrito nuevo trae solo lo que falta. |
| En casa | Sobra de envases: arroz ~350 g, lentejas ~450 g, huevos ~4. La próxima semana el menú intentará usarlos. |
| Etiquetas | pendiente · mismo plato |
| Botones y enlaces | **Comí afuera** · **Cambiar plato** · **Armar semana siguiente** · Ver lista de compras · Ver lo que enviaste a Jumbo · Administrar enlaces |
| Vista compartida | Entraste con un enlace compartido. Puedes ver el menú y la lista, y marcar "Comí afuera" y "Ya lo tengo". |
| Permiso no habilitado | "Cambiar plato" y "Armar carrito en Jumbo" no están habilitados en este enlace. Si los necesitas, pídeselo a quien te compartió el enlace. |
| Próxima comida (si hoy ya no queda ninguna, agregado en APP-07) | Próxima comida · jueves 3 · almuerzo |
| Plato pendiente de esta semana (APP-07) | **Tallarines con salsa boloñesa** quedó pendiente y sus ingredientes ya están en casa. Córrelo a otra comida o pasará primero a la semana siguiente. · **Correr plato** |
| Quien comió afuera (APP-07) | Comió afuera: Seba |
| Invitados de cada comida (APP-07) | 2 invitados · lector de pantalla: Sumar un invitado al jue 3 dic, cena · Quitar un invitado del jue 3 dic, cena |
| Compra sin carrito todavía (APP-07) | Todavía no armas el carrito de esta semana. |
| En casa sin sobras (APP-07) | Todavía no sobra nada de los envases. Cuando compres, aquí verás lo que queda para la próxima semana. |
| Semana terminada (APP-07) | Ya pasaron todas las comidas de esta semana. Arma la semana siguiente para seguir. |

### 3. Menú semanal

| Elemento | Texto |
|---|---|
| Título | Menú de la semana |
| Subtítulo | lun 30 nov – dom 6 dic · 11 comidas en casa |
| Comida vacía | Nadie almuerza en casa · Nadie cena en casa |
| Ayuda | "Mismo plato": se repite como máximo 2 veces en la semana. Cada cambio recalcula la lista y los destinos. |
| Botones | **Cambiar plato** · **Ver lista de compras** |
| Tarjeta de comida | Hoy · 20 min · (Cami) (Seba) · 2 invitados · Mismo plato |
| Comida que ya pasó | Ya pasó |
| Comida sin plato | Sin plato todavía. |
| Mientras se vuelve a armar | Armando las comidas que faltan… |
| Comida cuyo plato se corrió (APP-07) | El plato se corrió a otra comida |
| Confirmación al cambiar un plato (APP-07) | Cambiaste a Charquicán: la lista se recalculó. |
| Aviso de instalación (PWA-02) | Ten tu menú a mano · Abre CeroSobra desde el ícono de tu celular. · **Instalar CeroSobra** · **Ocultar aviso** |

### 4. Cambiar plato

| Elemento | Texto |
|---|---|
| Título | Cambiar plato |
| Subtítulo | Jueves 3, cena · hoy está: **Zapallitos italianos rellenos** |
| Reglas de la comida | normal · hasta 45 min · comen Cami, Seba, Flo · sin lactosa (Cami) · sin champiñones (Flo) |
| Sección | Del recetario de tu hogar · 36 platos (el número real del recetario) |
| Detalle de cada plato | 40 min · ya está 1 vez en el menú (máx. 2) · Aprovecha: papas y arvejas que te sobran · Hay que comprar: porotos, tallarines |
| Plato con IA | ¿Ninguno te convence? La IA propone un plato nuevo con ingredientes del catálogo que cumpla las reglas de esta comida. |
| Cargando | Buscando un plato que cumpla las reglas de esta comida… |
| Aviso | Al cambiar el plato se recalcula la lista. Como ya compraste esta semana, el carrito nuevo traerá solo lo que falta. |
| Botones | **Volver** · **Usar este plato** · **Generar plato nuevo con IA** |
| Confirmación | Cambiaste a Charquicán: la lista se recalculó |
| Recetario sin opciones (APP-07) | Ningún plato del recetario cumple las reglas de esta comida. Genera uno nuevo con IA. |
| Sin compra todavía (APP-07) | Al cambiar el plato se recalcula la lista. |

### 5. Lista de compras

| Elemento | Texto |
|---|---|
| Título | Lista de compras |
| Ayuda | Cada producto dice para qué comida es. Marca lo que ya tienes y no irá al carrito. |
| Secciones | Para comprar · Básicos de la despensa · Ya en casa por un plato pendiente |
| Categorías dentro de "Para comprar" | Frutas y verduras · Carnes y pescados · Lácteos y huevos · Abarrotes · Panadería · Congelados (en ese orden; salen del campo `category` del catálogo) |
| Básicos | Vienen marcados como "ya lo tengo". Desmárcalos si se te acabaron. |
| Pendiente | Charquicán (vie 4, cena): zapallo camote, choclo y posta para cocer. Se descontaron solos. |
| Producto | Arroz grado 2 · 1 kg · → lun cena, mar cena, jue almuerzo · ×1 · Te sobrarán ~350 g |
| Casilla | Ya lo tengo |
| Producto marcado | Ya lo tienes · no va al carrito |
| Resumen | 13 productos van al carrito · 5 marcados como "ya lo tengo" |
| Ayuda de sobrantes | "Te sobrarán" es lo que queda del envase después del menú. El menú intenta usar envases completos. |
| Botón | **Armar carrito en Jumbo** |
| Enlace secundario | Imprimir lista |
| Ayuda de imprimir | Imprime la lista o guárdala como PDF para comprar en cualquier tienda. |
| Permiso no habilitado | "Armar carrito en Jumbo" no está habilitado en este enlace. Si lo necesitas, pídeselo a quien te compartió el enlace. (APP-08: sigue el patrón general de la sección 9) |
| Lista vacía | Todavía no hay nada que comprar: ninguna de las comidas que quedan tiene plato. · **Ir al menú** |
| Vista para imprimir | Lista de compras · semana del lun 30 nov · Básicos que te faltan · **Imprimir lista** · Volver a la lista |

### 6. Carrito listo

| Elemento | Texto |
|---|---|
| Título | Tu carrito está listo |
| Ayuda | Abre el enlace para ver los productos en tu carrito de Jumbo. Ahí confirmas y pagas. |
| Aviso | **Revisa tu carrito: Jumbo puede omitir productos no disponibles.** |
| Lista | Lista enviada (13 productos) · para lun cena, mar cena · Ver ficha |
| Compra guardada | Guardamos tu compra. Si cambias un plato durante la semana, el próximo carrito traerá solo lo que falta. |
| Botones | **Abrir carrito en Jumbo** · **Copiar enlace** · **Ir a Mi semana** · Volver a la lista |
| Confirmación al copiar | Copiaste el enlace del carrito. |

### 7. Comí afuera

| Elemento | Texto |
|---|---|
| Título | Comí afuera |
| Pregunta | ¿Quiénes comieron afuera? |
| Ayuda | Si marcas a todos, el plato queda pendiente y sus ingredientes se guardan para otra comida. Si marcas solo a algunos, el plato se cocina igual. |
| Botón | **Marcar comí afuera** |
| Confirmación (algunos) | Listo. Seba comió afuera: el plato se cocina igual para el resto. |
| Confirmación (todos, antes de comprar; APP-07) | Listo. Nadie come en casa el miércoles 2, cena: su plato salió de la lista. |
| **Plato pendiente** · Título | El plato quedó pendiente |
| Texto | **Tallarines con salsa boloñesa** no se cocinó en su comida. Sus ingredientes ya están en casa, así que no se vuelven a comprar. (APP-07: antes decía "Nadie comió… en casa", pero un plato que queda fuera por correr otro tampoco se comió y nadie comió afuera) |
| Perecible | Lleva carne molida, que es perecible. Te conviene correrlo a una comida cercana. |
| Pregunta | ¿A qué comida lo corres? |
| Opciones | Jueves 3, cena (los platos que siguen se corren una comida) · Sábado 5, cena (Tortilla de papas pasa a la semana siguiente) · A la semana siguiente |
| Ayuda | Solo aparecen las comidas donde cabe por tiempo para cocinar. |
| Botones | **Correr plato** · **Decidir después** |
| Confirmación | Tallarines con salsa boloñesa quedó para el jueves 3, cena. |

### 7 bis. Semana siguiente y Ajustes del hogar (agregado en APP-07)

| Elemento | Texto |
|---|---|
| **Semana siguiente** · Título | ¿Desde qué día armamos la semana siguiente? |
| Ayuda | El menú cubre 7 días desde la fecha que elijas. Los platos pendientes entran primero y lo que sobró en casa se usa antes de comprar. |
| Resumen | (los del paso 3) · 1 plato pendiente de la semana pasada |
| Repetir semana | Usa el menú de la semana pasada para no armarlo de nuevo. Los platos que no calcen con la rutina de esta semana quedan para cambiar. |
| Cargando al repetir | Copiando el menú de la semana pasada… |
| Menú repetido con comidas sin plato | Repetimos el menú de la semana pasada. Los platos que no calzan con la rutina de esta semana quedaron sin plato: cámbialos o vuelve a armar esas comidas. |
| Botones | **Volver a Mi semana** · **Repetir el menú de la semana pasada** · **Armar menú de la semana** |
| Primer día antes de que termine la semana actual | La semana siguiente empieza cuando termina la actual. Elige el lun 7 dic o un día posterior para continuar. |
| **Ajustes del hogar** · Título | Ajustes del hogar |
| Secciones | Personas · Rutina · Mismo plato |
| Personas | Cami · porción 1,0× |
| Rutina | Quién come en casa cada día y cuánto tiempo tienen para cocinar. Los cambios se usan al armar la semana siguiente. |
| Mismo plato | Máximo de veces que se repite un plato en la semana · ayuda: Se usa al armar el menú y al cambiar un plato. |
| Botones | **Editar personas** · **Editar rutina** · **Guardar máximo de repeticiones** · **Guardar personas** · **Guardar rutina** · **Volver a Ajustes del hogar** |
| Confirmaciones | Guardaste las personas de tu casa. · Guardaste la rutina. Se usa al armar la semana siguiente. · Guardaste el máximo de repeticiones. |
| Cambios sin guardar (aviso de atención junto al botón) | Tienes cambios sin guardar. Presiona "Guardar personas" para no perderlos. (o "Guardar rutina", "Guardar máximo de repeticiones") |
| Salir con cambios sin guardar (diálogo al tocar un enlace) | ¿Sales sin guardar? · Tienes cambios sin guardar. Si sales ahora, se pierden. Para no perderlos, vuelve y presiona "Guardar personas". · **Seguir editando** · **Salir sin guardar** |
| Rutina en Ajustes · Ayuda | Marca las comidas que cada persona hace en casa y cuánto tiempo tienen para cocinar. Los cambios se usan al armar la semana siguiente; si un día cambia el plan, usa "Comí afuera". |

#### Instalación de CeroSobra (PWA-02)

| Elemento | Texto |
|---|---|
| Sección en Ajustes | App en el celular |
| Acción | **Instalar CeroSobra** |
| App instalada | CeroSobra ya está instalada. |
| Guía de iPhone | **En iPhone** · Abre CeroSobra en Safari. Toca Compartir (puede estar en el menú de la página). Elige Agregar a Inicio. Si aparece Abrir como app web, actívalo. Toca Agregar. |
| Guía de Android | **En Android** · Abre CeroSobra en Chrome. Toca los tres puntos y elige Instalar y crear acceso directo o Agregar a la pantalla principal. Toca Instalar. |

Los nombres de las opciones vienen de [Soporte de Apple](https://support.apple.com/es-cl/guide/iphone/iphea86e5236/ios) y [Ayuda de Chrome](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=es-419).

### 8. Enlaces compartidos (Ajustes del hogar)

| Elemento | Texto |
|---|---|
| Título | Ajustes del hogar |
| Pestañas | Personas · Rutina · Enlaces compartidos |
| Ayuda | Comparte la semana con el resto de la casa sin que creen una cuenta. Tú eliges qué puede hacer cada enlace. |
| Campos | ¿Para quién es? (solo lo ves tú) · Qué puede hacer quien lo abra · Dura |
| Permisos | Ver el menú y la lista (siempre) · Marcar "Comí afuera" · Marcar "Ya lo tengo" · Cambiar un plato · Armar el carrito en Jumbo |
| Lista de enlaces | Tus enlaces · activo · vencido · revocado · vence el mar 1 dic · Puede: comí afuera, ya lo tengo |
| Botones | **Crear enlace** · **Copiar enlace** · **Revocar enlace** · Ver como lo ve la casa |
| Confirmaciones | Creaste el enlace. Cópialo y compártelo con tu casa. · Revocaste el enlace: quien lo abra verá que ya no está activo |
| Pantalla (APP-08) | Título: Enlaces compartidos · **Volver a Ajustes del hogar** · En Ajustes del hogar, sección "Enlaces compartidos" con la misma ayuda y **Administrar enlaces** |
| Estados de un enlace (APP-08) | activo: …/h/k7f2x9qa · vence el mar 1 dic · vencido: venció el dom 22 nov · revocado: revocado el lun 30 nov |
| Sin permisos marcados (APP-08) | Puede: solo ver el menú y la lista |
| Sin enlaces (APP-08) | Todavía no creas enlaces. Crea uno para que el resto de la casa vea la semana. |
| Confirmación al copiar | Copiaste el enlace. Compártelo con tu casa. |
| Confirmar revocar (APP-08) | ¿Revocas el enlace de Seba y Flo? · Quien lo abra verá que ya no está activo. No se puede deshacer: si lo necesitas de nuevo, crea otro enlace. · **Mantener enlace** · **Revocar enlace** |

### 9. Vista por enlace compartido y enlace vencido

| Elemento | Texto |
|---|---|
| Al entrar | Estás viendo la semana como el resto de la casa |
| Enlace vencido · Título | Este enlace ya no está activo |
| Texto | Venció o lo revocó quien te lo compartió. Pídele un enlace nuevo para ver el menú de la semana. |
| Aviso de arriba según los permisos (APP-08) | Entraste con un enlace compartido. Puedes ver el menú y la lista[, y marcar "Comí afuera" y "Ya lo tengo"][, cambiar platos][ y armar el carrito en Jumbo]. Las partes entre corchetes aparecen solo con ese permiso. |
| Permisos no habilitados (APP-08) | Patrón: "Cambiar plato" y "Armar carrito en Jumbo" no están habilitados en este enlace. Si los necesitas, pídeselo a quien te compartió el enlace. Con uno solo: "…" no está habilitado en este enlace. Si lo necesitas, pídeselo a quien te compartió el enlace. Se usa también como respuesta si alguien llama a una acción no habilitada. No nombra a nadie: la app no sabe cuál de las personas del hogar es la dueña de la cuenta. |
| Hogar sin semana armada (APP-08) | Todavía no hay una semana armada · Cuando quien te compartió el enlace la arme, aquí verás el menú y la lista. |

### 10. Porción con datos del cuerpo (agregado en APP-08)

Se abre desde "Calcular la porción con sus datos (opcional)" en la ficha de una persona guardada, en Ajustes del hogar › Personas.

| Elemento | Texto |
|---|---|
| Título | Porción de Flo con sus datos |
| Ayuda | Hoy su porción es pequeña (0,6×). Con peso, altura, edad, sexo y actividad física la calculamos más ajustada. |
| Campos | Peso (kg) · Altura (cm) · Edad · Sexo: Mujer, Hombre · Actividad física: Sedentaria, Ligera, Moderada, Alta |
| Resultado | Según sus datos, su porción es grande (1,3×). Puedes ajustarla a mano. · ayuda del ajuste: Déjalo vacío para usar la porción según sus datos. |
| Ficha de la persona | Su porción es grande (1,3×) según sus datos. Puedes ajustarla a mano. |
| Botones | **Calcular porción** · **Guardar porción** · **Borrar sus datos del cuerpo** · Volver a las personas |
| Confirmación al guardar | Guardaste la porción de Flo: grande (1,3×). |
| Datos guardados | Guardaste los datos del cuerpo de Flo con tu consentimiento. Si los borras, su porción se mantiene. |
| Confirmar borrar | ¿Borras los datos del cuerpo de Flo? · Su porción queda en 0,6×. No se puede deshacer. · **Mantener datos** · **Borrar sus datos del cuerpo** |
| Ajustes del hogar · Datos del cuerpo (solo con consentimiento) | Diste tu consentimiento para guardar los datos del cuerpo de tu hogar. Si lo retiras, los borramos todos y las porciones quedan como estaban. · **Retirar consentimiento** |
| Confirmar retirar | ¿Retiras el consentimiento? · Borramos los datos del cuerpo de todas las personas de tu hogar. Las porciones quedan como estaban. No se puede deshacer. · **Mantener consentimiento** · **Retirar consentimiento** |
| Confirmación al retirar | Retiraste el consentimiento: borramos los datos del cuerpo de tu hogar. Las porciones quedan como estaban. |

## Mensajes de error y estados sin pantalla

Estos textos no tienen pantalla propia en el prototipo, pero la app los necesita. Salen de las validaciones de cada formulario y de los casos borde de `SPEC.md §7`.

| Situación | Mensaje | Botón o salida |
|---|---|---|
| Comí afuera sin marcar a nadie | Marca al menos a una persona para continuar. | (el mismo botón) |
| Hogar sin personas | Agrega al menos una persona para continuar. | **Agregar persona** |
| Persona sin alias | Escribe un alias para cada persona para continuar. | — |
| Alias repetido | Ya hay una persona llamada Cami. Usa otro alias para distinguirlas. | — |
| Porción a mano fuera de rango | Revisa la porción de Cami: escribe un número entre 0,4 y 1,6. | — |
| Datos del cuerpo incompletos | Completa peso, altura, edad, sexo y actividad para calcular la porción, o elige cuánto come. | **Calcular porción** |
| Dato del cuerpo fuera de rango | Revisa el peso: escribe un número entre 2 y 300 kg. | — |
| Altura fuera de rango | Revisa la altura: escribe un número entre 50 y 250 cm. | — |
| Edad fuera de rango | Revisa la edad: escribe un número entre 1 y 120 años. | — |
| Primer día no válido | Elige un día desde hoy en adelante para continuar. | — |
| Máximo de repeticiones no válido | Elige cuántas veces se puede repetir un plato, entre 1 y 7. | — |
| Invitados no válidos | Indica entre 0 y 20 invitados por comida. | — |
| Nadie come en casa en toda la semana | Nadie come en casa esta semana, así que no hay menú que armar. Marca al menos una comida en la rutina para continuar. | **Ir a la rutina** |
| El catálogo no cubre las restricciones de una comida | No pudimos armar la cena del jueves 3: el catálogo no tiene platos sin gluten y sin huevo que alcancen en 20 min. Cambia el tiempo para cocinar de esa comida o elige un plato del recetario. | **Cambiar plato** |
| La IA no pasa la validación tras los reintentos | No pudimos armar un menú que cumpla todas tus reglas. Vuelve a intentarlo; si sigue fallando, revisa las restricciones o el tiempo para cocinar. | **Volver a armar el menú** |
| La IA no arma un plato para Cambiar plato (APP-07) | No pudimos armar un plato que cumpla las reglas de esta comida. Vuelve a intentarlo o elige uno del recetario. | **Generar plato nuevo con IA** |
| Sin conexión con la IA en Cambiar plato (APP-07) | No pudimos conectarnos para armar el plato. Revisa tu conexión y vuelve a intentarlo. | **Generar plato nuevo con IA** |
| Sin conexión con la IA | No pudimos conectarnos para armar el menú. Revisa tu conexión y vuelve a intentarlo. | **Volver a armar el menú** |
| Todo marcado como "ya lo tengo" | Marcaste todo como "ya lo tengo", así que no hay nada para el carrito. Desmarca lo que te falte para armarlo. | (botón del carrito desactivado) |
| Todo lo que queda ya está en casa (después de comprar) | Lo que necesitan las comidas que quedan ya está en casa, así que no hay nada para el carrito. Si cambias un plato, aquí aparece lo que falte. | (botón del carrito desactivado) |
| Alguien cambió la semana al mismo tiempo (APP-07) | Alguien cambió la semana mientras la editabas. Revisa cómo quedó y vuelve a intentarlo. | (la pantalla se actualiza) |
| Correr plato sin elegir comida (APP-07) | Elige a qué comida corres el plato para continuar. | — |
| Plato pendiente que no cabe en la semana | Tallarines con salsa boloñesa no cabe en ninguna comida que queda. Pasará a la semana siguiente y entrará primero. | **Ir a Mi semana** |
| Crear enlace sin decir para quién | Escribe para quién es el enlace, así lo reconoces después. | — |
| Duración del enlace no válida | Elige cuántos días dura el enlace, entre 1 y 30. | — |
| Retirar el consentimiento | Borramos los datos del cuerpo de Flo. Su porción queda en 0,6×. | — |
| Registro con correo ya usado | Ese correo ya tiene una cuenta. Inicia sesión con él. | **Iniciar sesión** |
| Contraseña corta | Usa una contraseña de al menos 8 caracteres. | — |
| Inicio de sesión fallido | El correo o la contraseña no coinciden. Revísalos y vuelve a intentarlo. | **Iniciar sesión** |
| Correo o contraseña vacíos | Escribe tu correo y tu contraseña para continuar. | — |
| Correo no válido | Revisa el correo: debe tener la forma nombre@correo.cl. | — |
| Error inesperado | Algo falló y no guardamos el cambio. Vuelve a intentarlo en un momento. | **Reintentar** |

## Cambios después del focus group (v2)

Salen del [reporte del focus group](../focus-group/reporte.md). No se aplican al prototipo, que queda como evidencia de lo que vio el grupo; se usan en la app.

1. **Confirmación al agregar a una persona**, porque el grupo no sabía si había quedado sumada (05:28).
2. **"Planificamos almuerzo y cena"** en la rutina, porque preguntaron por el desayuno y los líquidos (06:57, 09:38).
3. **Fecha en cada día** de la grilla (07:40).
4. **Invitados por comida** y **"Repetir el menú de la semana pasada"** en el paso 3 (08:38, 09:43).
5. **"Qué hacer hoy"** en Mi semana, porque el uso día a día no quedó claro (15:08).
6. **Cantidad de platos del recetario** en Cambiar plato, porque creían que había pocos (19:45).
7. **Categorías e "Imprimir lista"** en la lista de compras (28:02, 28:17). "Imprimir lista" es un enlace secundario, porque el botón principal de la pantalla sigue siendo "Armar carrito en Jumbo".

## Cambios aplicados al prototipo

Al revisar los wireframes contra estas reglas, se cambió lo siguiente en `wireframes/index.html` y en la versión publicada:

1. **"Quitar" → "Quitar persona"**, para que el botón diga qué quita.
2. **Los avisos de permiso no habilitado** en la vista compartida ahora dicen cómo seguir: "Si lo necesitas, pídeselo a quien te compartió el enlace".
3. **La ayuda de la rutina en celular** ahora incluye "sin apuro", igual que en computador.
4. **El paso 1 del primer uso valida el alias.** Si un alias queda vacío, aparece "Escribe un alias para cada persona para continuar" y no avanza.
5. **"Copiar enlace" muestra una confirmación** ("Copiaste el enlace del carrito." / "Copiaste el enlace. Compártelo con tu casa.").
