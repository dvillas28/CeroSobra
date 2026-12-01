# DESIGN.md — Sistema de diseño

- **Versión:** v1, 2026-11-27 (DIS-05). Se revisa después del focus group, en FG-04. 2026-11-30 (APP-06): se agrega el tema oscuro (§2.5).
- **Fuentes:** [moodboard](docs/MOODBOARD.md) (DIS-04), [wireframes](docs/diseno/wireframes/README.md) (DIS-06), [textos de interfaz](docs/diseno/textos-interfaz.md) (DIS-07) y [`SPEC.md`](SPEC.md).
- **Cómo se usa:** cada componente o pantalla nueva se construye con `shadcn` y `frontend-design` siguiendo este archivo, como pide [`AGENTS.md`](AGENTS.md). Si hace falta algo que no está aquí, se agrega a este archivo antes de usarlo en el código.
- **Cómo se hizo:** escrito con IA (Claude Code, skill `frontend-design`) a partir del moodboard y aprobado por el autor. El diseño corto está en [`docs/superpowers/specs/2026-11-27-design-system-design.md`](docs/superpowers/specs/2026-11-27-design-system-design.md).

## 1. Principios

La app sigue la promesa del moodboard: *saber que lo que compraste lo vas a usar en una comida, no comprar por comprar*.

1. **Cada producto muestra su destino.** La etiqueta de destino (sección 6.4) es el elemento propio de la app y el único que usa color con intención fuerte. Todo lo demás se mantiene sobrio para que esa etiqueta se note.
2. **La semana se ve de una vez.** Las comidas se ordenan en filas o en una grilla, no en tarjetas sueltas que haya que recorrer.
3. **Una acción principal por pantalla.** Solo un botón principal (hierba) por pantalla: "Armar menú de la semana", "Ver lista de compras", "Armar carrito en Jumbo" o "Abrir carrito en Jumbo". Las demás acciones son secundarias.
4. **Cuaderno de cocina, no app de dieta.** Fondo de papel, nombres de platos con letra de menú y palabras de la casa. Nunca aparecen calorías, macros, precios, ofertas ni colores de promoción.
5. **Se lee a cualquier edad y en el celular.** Texto de 16 px como mínimo para leer, contraste AA en todo el texto y áreas táctiles de 44 px.

## 2. Color

Hay tema claro y oscuro. El oscuro (Tinta de noche, APP-06) usa los mismos tokens con otros valores (§2.5). Las tablas de §2.1 a §2.4 describen el tema claro.

### 2.1 Paleta base (del moodboard)

| Nombre | Valor | Para qué se usa |
|---|---|---|
| Papel | `#FAF7F0` | Fondo de la app |
| Tinta | `#1F2A24` | Texto principal |
| Hierba | `#3E7C59` | Acción principal, foco y destino |
| Mostaza | `#D9A62E` | Ingredientes y avisos de atención |
| Tomate | `#C8553D` | Plato pendiente, perecibles por vencer y errores |

### 2.2 Tonos derivados

Se derivan de la paleta base para cumplir el contraste o para fondos suaves. No se agregan otros colores.

| Nombre | Valor | Para qué se usa |
|---|---|---|
| Hoja | `#FFFDF8` | Superficie de tarjetas, diálogos y menús |
| Harina | `#F0EBE0` | Fondo atenuado (comidas sin nadie en casa, filas marcadas) |
| Hierba oscura | `#2F6347` | Texto de la etiqueta de destino y enlaces |
| Hierba hover | `#33694B` | Botón principal al pasar el cursor o al presionarlo |
| Brote | `#E4EFE7` | Fondo de la etiqueta de destino y hover de botones secundarios |
| Mostaza suave | `#F4E2B0` | Fondo de etiquetas de ingrediente y del aviso del carrito |
| Tomate oscuro | `#A8432F` | Texto de errores, de "Pendiente" y de "Por vencer" |
| Tomate suave | `#F6DDD5` | Fondo de errores y de la etiqueta "Pendiente" |
| Gris hoja | `#5C6B62` | Texto secundario (ayudas, envase, tiempo) |
| Borde | `#DCD5C6` | Divisores y bordes de tarjeta (decorativos) |
| Borde de campo | `#7F8B82` | Borde de campos, casillas y botones secundarios |

### 2.3 Contraste medido (WCAG 2.1)

AA pide 4,5:1 para texto normal y 3:1 para texto grande y bordes de controles.

| Par | Contraste | Resultado |
|---|---|---|
| Tinta sobre papel | 13,87:1 | Texto: AA |
| Papel sobre hierba (botón principal) | 4,64:1 | Texto: AA |
| Papel sobre hierba hover | 6,02:1 | Texto: AA |
| Hierba oscura sobre brote (destino) | 5,94:1 | Texto: AA |
| Hierba oscura sobre papel (enlaces) | 6,55:1 | Texto: AA |
| Gris hoja sobre papel | 5,26:1 | Texto: AA |
| Gris hoja sobre harina | 4,73:1 | Texto: AA |
| Tinta sobre mostaza suave | 11,56:1 | Texto: AA |
| Tomate oscuro sobre papel | 5,59:1 | Texto: AA |
| Tomate oscuro sobre tomate suave | 4,62:1 | Texto: AA |
| Borde de campo sobre papel | 3,32:1 | Borde de control: AA |
| Hierba sobre papel (anillo de foco) | 4,64:1 | Borde de control: AA |
| Mostaza sobre papel | 2,08:1 | **No se usa para texto ni para bordes de controles** |
| Tomate sobre papel | 4,07:1 | **No se usa para texto normal**; sí para bordes y marcas de estado |

### 2.4 Reglas de uso

- Hierba de fondo solo en el botón principal, en el paso actual del indicador de pasos y en las casillas marcadas.
- Mostaza nunca va como texto: siempre como fondo suave con texto en tinta.
- Tomate (`#C8553D`) solo para bordes y marcas de estado. Para texto de error o de estado se usa tomate oscuro.
- El estado nunca depende solo del color: cada estado lleva también un ícono y una palabra ("Pendiente", "Por vencer", "Ya lo tienes").

### 2.5 Tema oscuro (Tinta de noche)

Agregado en APP-06 (diseño en [`docs/superpowers/specs/2026-11-30-dark-mode-design.md`](docs/superpowers/specs/2026-11-30-dark-mode-design.md)). El fondo sale de la tinta y el hierba se aclara para que el botón principal lleve texto oscuro. Mantiene los nombres de los tokens: solo cambia su valor dentro de `.dark`.

| Token CSS | Rol | Claro | Oscuro |
|---|---|---|---|
| `--background`, `--sidebar` | Fondo (papel) | `#FAF7F0` | `#141B17` |
| `--card`, `--popover` | Superficie (hoja) | `#FFFDF8` | `#1B241F` |
| `--muted` | Fondo atenuado (harina) | `#F0EBE0` | `#222C26` |
| `--foreground` y sus `*-foreground` de tinta | Texto principal (tinta) | `#1F2A24` | `#EEE9DE` |
| `--muted-foreground` | Texto secundario (gris hoja) | `#5C6B62` | `#A3B0A7` |
| `--primary`, `--ring`, `--sidebar-primary`, `--sidebar-ring` | Hierba | `#3E7C59` | `#7CC49A` |
| `--primary-foreground`, `--sidebar-primary-foreground` | Texto sobre hierba | `#FAF7F0` | `#10241A` |
| `--primary-hover` | Hierba hover | `#33694B` | `#94D2AE` (se aclara en vez de oscurecerse) |
| `--secondary`, `--accent`, `--destino-soft`, `--sidebar-accent` | Brote | `#E4EFE7` | `#1F3A2B` |
| `--secondary-foreground`, `--accent-foreground`, `--destino`, `--sidebar-accent-foreground` | Hierba oscura (texto de destino y enlaces) | `#2F6347` | `#9FD8B5` |
| `--ingrediente` | Mostaza (solo bordes y marcas) | `#D9A62E` | `#D9A62E` |
| `--ingrediente-soft` | Mostaza suave | `#F4E2B0` | `#4A3D17` |
| `--pendiente` | Tomate (solo bordes y marcas) | `#C8553D` | `#D86A52` |
| `--pendiente-soft` | Tomate suave | `#F6DDD5` | `#43221B` |
| `--pendiente-foreground`, `--destructive` | Tomate oscuro (texto de error y estado) | `#A8432F` | `#F0A08C` |
| `--border`, `--sidebar-border` | Borde decorativo | `#DCD5C6` | `#2E3A33` |
| `--input` | Borde de campo | `#7F8B82` | `#7A887F` |
| `--overlay` | Fondo detrás de un diálogo | tinta al 20 % | negro al 60 % (la tinta clara aclaraba la pantalla en vez de atenuarla) |

En oscuro, "tomate oscuro" pasa a ser un tomate claro, pero conserva su nombre y su rol.

**Contraste medido (WCAG 2.1):**

| Par | Contraste | Resultado |
|---|---|---|
| Texto sobre fondo / superficie / atenuado | 14,47 / 13,15 / 11,91 | Texto: AA |
| Texto sobre hierba (botón principal) / hover | 7,93 / 9,38 | Texto: AA |
| Destino sobre brote / fondo / superficie | 7,63 / 10,81 / 9,83 | Texto: AA |
| Texto secundario sobre fondo / atenuado / superficie | 7,78 / 6,40 / 7,07 | Texto: AA |
| Texto sobre mostaza suave | 8,80 | Texto: AA |
| Tomate de texto sobre fondo / superficie / tomate suave | 8,43 / 7,67 / 6,82 | Texto: AA |
| Borde de campo sobre fondo / superficie | 4,72 / 4,29 | Borde de control: AA |
| Hierba sobre fondo (anillo de foco) / superficie | 8,52 / 7,75 | Borde de control: AA |
| Tomate sobre fondo / superficie | 5,09 / 4,63 | Bordes y marcas: AA |

**Reglas del tema oscuro:**

- Mostaza y tomate siguen sin usarse como texto, aunque en oscuro superen 4,5:1, para que la regla sea la misma en los dos temas.
- El tema se elige con el selector de la navegación (§6.9): Sistema, Claro u Oscuro. Por defecto sigue al sistema.
- La impresión sale siempre en claro: el bloque `.dark` y la variante `dark:` de Tailwind se aplican solo en pantalla (`@media screen`), y `color-scheme` lo define `globals.css`, no `next-themes` (`enableColorScheme={false}`).
- La prueba `web/lib/theme-tokens.test.ts` comprueba que cada token claro tenga su valor oscuro y que los pares de texto y de bordes cumplan AA en los dos temas.

## 3. Tipografía

| Familia | Rol | Carga |
|---|---|---|
| **Fraunces** (variable, con ejes `opsz` y `SOFT`) | Títulos de pantalla y nombres de platos, como un menú escrito a mano | `next/font/google`, variable `--font-fraunces` (clase `font-display`) |
| **Atkinson Hyperlegible Next** (variable) | Todo lo demás: texto, campos, botones, etiquetas y cantidades | `next/font/google`, variable `--font-atkinson` (clase `font-sans`) |

Si `Atkinson Hyperlegible Next` no está disponible en `next/font/google`, se usa `Atkinson Hyperlegible` (pesos 400 y 700).

Fraunces se usa con `SOFT` en 50 y peso 500 o 600, para que se lea cálida y no como titular de diario. Nunca va en botones, campos ni cantidades.

### Escala

| Token | Tamaño / interlineado | Familia y peso | Uso |
|---|---|---|---|
| `display` | 32 / 38 px (celular 28 / 34) | Fraunces 600 | Título de pantalla ("Mi semana", "¿Quiénes comen en tu casa?") |
| `title` | 24 / 30 px (celular 22 / 28) | Fraunces 500 | Títulos de sección y de diálogo |
| `dish` | 20 / 26 px | Fraunces 500 | Nombre del plato en una tarjeta o fila de comida |
| `body-lg` | 18 / 28 px | Atkinson 400 | Ayuda superior de un paso del asistente |
| `body` | 16 / 24 px | Atkinson 400 | Texto, campos y botones (botones en 700) |
| `small` | 14 / 20 px | Atkinson 400 o 700 | Etiquetas, envase, tiempo, ayudas bajo un campo |

- En el código, la escala está en `web/app/globals.css` como utilidades `text-display`, `text-title`, `text-dish` y `text-body-lg`; `body` y `small` son `text-base` y `text-sm` de Tailwind. Los `h1`, `h2` y `h3` usan Fraunces por defecto.
- El tamaño mínimo es 14 px y solo para texto de apoyo. Nada que haya que leer para decidir va bajo 16 px.
- Las cantidades ("2 envases", "~800 ml") usan cifras tabulares (`font-variant-numeric: tabular-nums`) para que se alineen en la lista.
- No se usan mayúsculas sostenidas en etiquetas ni se destaca una sola palabra de un título con otro color o en cursiva.
- El texto corrido no pasa de 70 caracteres por línea (`max-width: 65ch`).

## 4. Forma y espacio

### Radio

El radio indica jerarquía, no es uno solo para todo.

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 4 px | Etiqueta de destino y de ingrediente (como una cinta pegada) |
| `--radius-md` | 8 px | Botones, campos y casillas |
| `--radius-lg` | 12 px | Tarjetas, diálogos y paneles |
| `--radius-full` | 9999 px | Solo las fichas de persona (alias) y el número del indicador de pasos |

En shadcn, `--radius` vale `0.75rem` (12 px), y `sm` y `md` se calculan desde ahí (sección 8).

### Espaciado

Base de 4 px. Se usan solo los pasos de Tailwind 1, 2, 3, 4, 6, 8 y 12 (4, 8, 12, 16, 24, 32 y 48 px).

- Margen lateral de la página: 16 px en celular y 32 px en computador.
- Separación entre filas de una lista: 12 px arriba y abajo, con divisor de 1 px en color borde.
- Separación entre secciones de una pantalla: 32 px.
- Ancho máximo del contenido: 1120 px. El asistente de primer uso: 640 px, salvo el paso de rutina, que usa hasta 960 px para que la grilla de 7 días quepa en computador (agregado en APP-02).

### Sombras y bordes

- Las tarjetas no llevan sombra: se separan con borde de 1 px y la superficie hoja.
- Solo los elementos que flotan llevan sombra (diálogo, menú desplegable, aviso emergente), con la utilidad `shadow-float`: `0 8px 24px rgb(31 42 36 / 0.12)` en claro y `0 8px 24px rgb(0 0 0 / 0.4)` en oscuro, porque la sombra tinta no se ve sobre fondo oscuro.
- Excepción: los recortes de la portada (§6.11) llevan `shadow-float` para verse "sobre la mesa" (agregado en APP-09).
- Sin degradados.

### Íconos

[Lucide](https://lucide.dev) (`lucide-react`, el de shadcn), con trazo de 1,75 px y 20 px de tamaño (16 px dentro de etiquetas). Íconos fijos por concepto:

| Concepto | Ícono |
|---|---|
| Mi semana | `CalendarDays` |
| Menú | `CookingPot` |
| Lista de compras | `ShoppingBasket` |
| Ajustes del hogar | `Settings` |
| Destino de un producto | `UtensilsCrossed` |
| Tiempo para cocinar | `Clock` |
| Quiénes comen | `Users` |
| Mismo plato | `Repeat` |
| Pendiente / correr plato | `CalendarClock` |
| Perecible por vencer | `Hourglass` |
| Ya lo tengo | `Check` |
| Te sobrará | `PackageOpen` |
| Aviso del carrito | `TriangleAlert` |
| Instalación de CeroSobra | `Smartphone` |
| Enlace compartido | `Link` |
| Abrir en Jumbo / ver ficha | `ExternalLink` |

### Favicon

El ícono de la pestaña adapta la etiqueta de destino (6.4). Usa `UtensilsCrossed` en hierba oscura (`--destino`) sobre un cuadrado de esquinas redondeadas en brote (`--destino-soft`). El trazo se ajusta para que se lea a 16 px. El SVG independiente incorpora los valores de esos tokens porque el navegador lo carga fuera de la página.

La app instalada usa el mismo símbolo sobre un fondo cuadrado y opaco en brote. En iPhone y en el ícono recortable de Android, el símbolo queda centrado dentro de un círculo de radio igual al 40 % del ancho para que el sistema pueda recortar el fondo. El manifiesto usa hierba como color de tema y papel como fondo de apertura.

El mismo ícono acompaña al nombre "CeroSobra" (componente `BrandMark`, agregado en APP-08): un cuadrado de 28 px con `--radius-md` en `destino-soft` y `UtensilsCrossed` de 18 px en `destino`, a 10 px del nombre. Como usa los tokens, en tema oscuro cambia solo. Va en la barra lateral (centrado con los íconos de la navegación), en la barra superior del celular, en inicio de sesión y registro, en el onboarding y en "Este enlace ya no está activo". En la barra superior de la vista por enlace se oculta bajo 400 px, para que "enlace compartido · Salir" y el selector de tema quepan en una línea.

## 5. Movimiento

- Solo hay movimiento como respuesta a una acción: abrir un diálogo, marcar "Ya lo tengo" o correr un plato. Dura entre 150 y 200 ms, con `ease-out`.
- Al correr un plato, la fila que cambia se resalta en brote por 1 segundo, para mostrar dónde quedó.
- No hay animaciones de entrada al cargar una pantalla.
- Con `prefers-reduced-motion: reduce`, las transiciones se desactivan y el resaltado queda fijo hasta la siguiente acción.

## 6. Componentes

Cada componente parte del de shadcn indicado y cambia solo lo que dice aquí. Los textos salen de [`textos-interfaz.md`](docs/diseno/textos-interfaz.md).

### 6.1 Botones (`Button`)

| Variante | Aspecto | Ejemplos |
|---|---|---|
| Principal (`default`) | Fondo hierba, texto papel en Atkinson 700, alto 44 px, radio md | "Armar carrito en Jumbo", "Armar menú de la semana" |
| Secundario (`outline`) | Fondo hoja, borde de campo, texto tinta; hover en brote | "Cambiar plato", "Comí afuera", "Agregar persona" |
| Enlace (`link`) | Texto hierba oscura subrayado, sin fondo | "Ver ficha", "Calcular la porción con sus datos (opcional)" |
| Destructivo (`destructive`) | Fondo hoja, borde y texto tomate oscuro; hover en tomate suave; siempre pide confirmación | "Revocar enlace", "Quitar persona" |

- Un solo botón principal por pantalla (principio 3).
- El texto nombra la acción (verbo + objeto). Un botón con ícono solo lleva `aria-label`.
- En celular, el botón principal ocupa todo el ancho y queda fijo sobre la barra inferior cuando la pantalla es un paso del armado.
- Foco visible en todos: anillo de 2 px en hierba con 2 px de separación.

### 6.2 Fila de comida (Mi semana y Menú)

Es la pieza de las pantallas de semana. En pantallas desde 1536 px, el menú es una grilla de 7 columnas (días) por 2 filas (almuerzo y cena); bajo ese ancho, una tarjeta por día con sus dos comidas (1 columna en celular, 2 o 3 en computador), porque con la barra lateral las 7 columnas quedan demasiado angostas para el nombre del plato (ajustado en APP-02).

```
┌──────────────────────────────────────────────┐
│ Mié almuerzo                      ⏱ 20 min   │  ← small, gris hoja
│ Charquicán con huevo                         │  ← dish, Fraunces
│ (Cami) (Seba) (Flo)                          │  ← fichas de persona
│ [Cambiar plato]  [Comí afuera]               │  ← secundarios
└──────────────────────────────────────────────┘
```

| Estado | Cómo se ve |
|---|---|
| Normal | Superficie hoja, borde de 1 px |
| Hoy | Borde de 2 px en hierba y la palabra "Hoy" antes del día |
| Pendiente | Borde izquierdo de 4 px en tomate y etiqueta "Pendiente" (tomate suave, texto tomate oscuro, ícono `CalendarClock`) |
| Sin nadie en casa | Fondo harina, borde punteado, texto "Nadie come en casa" en gris hoja; sin botones |
| Mismo plato | Etiqueta de contorno "Mismo plato" con ícono `Repeat` |
| Ya pasó | Texto en gris hoja; no se puede cambiar |

En **Mi semana**, "Lo que queda de la semana" agrupa las comidas por día (agregado en APP-07, tras la revisión del autor): el día va una sola vez en la columna izquierda ("Hoy · lun 30 nov" en `body` 700) y sus comidas van juntas a la derecha, cada una encabezada por "Almuerzo" o "Cena" en `small` 700 gris hoja. La línea de 1 px en borde separa días, no comidas; entre las comidas de un mismo día solo hay espacio (20 px).

### 6.3 Fila de producto (Lista de compras)

```
[✓]  Arroz grado 2, 1 kg                    2 envases
     ┃🍴 Lun almuerzo┃ ┃🍴 Jue cena┃
     Te sobrarán ~800 g
```

- Casilla "Ya lo tengo" a la izquierda, de 24 px con área táctil de 44 px.
- Nombre del producto en Atkinson 700; envase y cantidad de envases a la derecha, con cifras tabulares.
- Debajo, una etiqueta de destino por comida (6.4). Si son más de 3, se muestran 3 y "+2 más".
- "Te sobrarán ~…" en `small`, gris hoja, con ícono `PackageOpen`.
- Marcado como "Ya lo tengo": fondo harina, cantidad reemplazada por "Ya lo tienes" con ícono `Check`. **El destino se sigue viendo**, porque el producto conserva su comida.
- Básicos (sal, aceite, especias): vienen marcados y llevan la etiqueta de contorno "Básico".
- Descontado por un plato pendiente: marcado, con el texto "Ya está en casa (plato pendiente)".

### 6.4 Etiqueta de destino

Es el elemento propio de la app (principio 1). Parte de `Badge`.

- Fondo brote, texto hierba oscura en `small` 700, ícono `UtensilsCrossed` de 16 px, radio sm, alto 24 px, relleno horizontal de 8 px.
- Forma rectangular con esquinas de 4 px, como la cinta de papel con que se rotula un frasco en la cocina. Así se distingue de las fichas de persona, que son redondas.
- Texto: día abreviado y comida, con la primera letra mayúscula ("Lun almuerzo", "Jue cena").
- Es la única etiqueta en verde. Ninguna otra pieza usa brote con hierba oscura.

### 6.5 Otras etiquetas

| Etiqueta | Aspecto |
|---|---|
| Ingrediente (Cambiar plato: "aprovecha arroz") | Fondo mostaza suave, texto tinta, radio sm |
| Persona (alias) | Contorno de 1 px en borde de campo, texto tinta, radio full |
| Pendiente / Por vencer | Fondo tomate suave, texto tomate oscuro, ícono `CalendarClock` o `Hourglass`, radio sm |
| Básico / Mismo plato | Contorno de 1 px en borde de campo, texto gris hoja, radio sm |
| Estado del enlace compartido (agregado en APP-08) | Contorno de 1 px en borde de campo, radio sm. "activo" en tinta con ícono `Link2`; "vencido" (`Clock`) y "revocado" (`Ban`) en gris hoja, y su tarjeta pasa a fondo harina con borde punteado y sin botones |

### 6.6 Avisos (`Alert`)

| Tipo | Aspecto | Ejemplo |
|---|---|---|
| Atención | Fondo mostaza suave, texto tinta, ícono `TriangleAlert` | "Revisa tu carrito: Jumbo puede omitir productos no disponibles." |
| Error | Fondo tomate suave, texto tomate oscuro, ícono `CircleAlert` | "Marca al menos a una persona para continuar." |
| Información | Fondo harina, texto tinta, ícono `Info` | "Ningún enlace muestra los datos del cuerpo…" |

- El aviso del carrito va siempre junto al botón "Abrir carrito en Jumbo", antes de la lista enviada, y no se puede cerrar.
- Los avisos no se apilan: si hay dos, el de error va primero.
- **Instalación de CeroSobra** (PWA-02). Aviso informativo bajo el encabezado del menú del dueño, visible en el navegador móvil cuando el menú está listo. Usa una acción secundaria para instalar y una acción de enlace para ocultar el aviso. Los pasos manuales se despliegan en el aviso o en la tarjeta «App en el celular» de Ajustes del hogar.
- **Cambios sin guardar** (agregado en APP-07, tras la revisión del autor): en Ajustes del hogar, mientras un formulario tiene cambios sin guardar, va un aviso de atención justo antes de su botón de guardar. Salir por un enlace abre un diálogo (`AlertDialog`, radio lg, título en `title`, fondo `foreground` al 20 %) con "Seguir editando" (secundario, con el foco al abrir) y "Salir sin guardar" (destructivo). Recargar o cerrar la pestaña muestra el aviso propio del navegador, que no se puede cambiar.

### 6.7 Indicador de pasos

Se usa en el armado (1 Menú, 2 Lista de compras, 3 Carrito en Jumbo) y en el primer uso (1 Personas, 2 Rutina, 3 Inicio de la semana). Los números se usan porque los pasos son una secuencia real.

- Paso actual: círculo de 28 px en hierba con el número en papel, y el nombre en tinta 700.
- Paso hecho: círculo de contorno hierba con ícono `Check`, y el nombre como enlace para volver.
- Paso siguiente: círculo de contorno en borde de campo, número y nombre en gris hoja.
- Entre pasos, una línea de 2 px (hierba si el paso anterior está hecho; borde si no).
- En celular se muestran los tres círculos y solo el nombre del paso actual.

### 6.7 bis Grilla de la rutina (agregado en APP-02)

- **Computador (desde 768 px):** una tabla con una columna por día (con su fecha, "lun 30 nov") y dos bloques, almuerzo y cena. Cada bloque tiene una fila por persona ("Cami come en casa") con una casilla por día, y una fila "Tiempo para cocinar" con un botón secundario pequeño por día.
- **Celular:** 7 botones de día arriba (el elegido en hierba, como el paso actual del indicador) y una tarjeta con ese día: almuerzo y cena, cada uno con sus casillas por persona y su botón de tiempo.
- El botón de tiempo cambia en ciclo entre rápido, normal y sin apuro al tocarlo, y su `aria-label` dice la comida y el valor actual. En celular lleva el ícono `Clock`; en la tabla de computador el ícono va solo en el encabezado de la fila, y las columnas de días tienen ancho fijo e igual, para que "sin apuro" quepa en una línea sin ensanchar su columna.

### 6.8 Formularios (`Field`, `Input`, `Select`, `Checkbox`, `RadioGroup`)

- Etiqueta arriba del campo en `body` 700; ayuda debajo en `small`, gris hoja.
- Campos de 44 px de alto, fondo hoja, borde de campo, radio md. Foco con el anillo de hierba.
- El error va debajo del campo en `small`, tomate oscuro, con ícono `CircleAlert`, y dice qué falta y cómo seguir. El borde del campo pasa a tomate.
- Opciones cerradas (tramo de edad, "¿cuánto come?", tiempo para cocinar) como grupo de botones de opción visibles, no como desplegable, porque son pocas.
- Restricciones y alergias como casillas en dos columnas (una en celular).

### 6.9 Navegación

- **Computador:** barra lateral de 240 px a la izquierda, con el nombre de la app arriba y los enlaces Mi semana, Menú, Lista de compras y Ajustes del hogar. El enlace actual lleva fondo brote y texto hierba oscura en 700.
- **Celular:** barra superior con el nombre de la app y el acceso a Mi cuenta, y barra inferior de 4 pestañas (Mi semana, Menú, Lista, Ajustes) con ícono y texto. La pestaña actual usa hierba oscura.
- **Vista por enlace compartido:** sin Ajustes ni "Cerrar sesión". Arriba del contenido, una franja en harina con borde punteado e ícono `Link2` que dice que entraste con un enlace compartido y qué permite (`textos-interfaz.md` §9). Al pie de la barra lateral, "Entraste con un enlace compartido"; en celular, la barra superior lleva "enlace compartido · Salir" y la inferior tiene 3 pestañas (ajustado en APP-08). El selector de tema también aparece aquí, en el mismo lugar que en la vista del dueño: es una preferencia de cada navegador y no da acceso a nada del hogar.
- El primer uso no muestra la navegación de la app, como en los wireframes.
- **Selector de tema (APP-06):** en computador, un grupo de tres botones de ícono sin etiqueta visible (el grupo se anuncia como "Tema" a los lectores de pantalla; ajustado en APP-08) (`Monitor`, `Sun` y `Moon`; "Sistema", "Claro" y "Oscuro") de 44 px, sobre "Cerrar sesión". La opción elegida lleva fondo brote, texto hierba oscura y un borde interior de 1 px en hierba, para que se distinga sin depender solo del fondo (WCAG 1.4.11). En celular, un botón de ícono de 44 px ("Cambiar tema") a la izquierda de "Cerrar sesión" abre un menú con las tres opciones. El selector nunca usa el estilo del botón principal. Las pantallas sin navegación siguen el tema elegido.

### 6.10 Estados vacíos y de carga

- Vacío: un título en `title`, una línea que explica qué falta y el botón que lo resuelve (por ejemplo, Mi semana sin menú: "Todavía no armas la semana" y "Armar menú de la semana").
- Carga del menú con IA: texto "Armando tu menú…" con un indicador de progreso indeterminado en hierba. La grilla aparece con espacios en harina del tamaño de cada comida (`Skeleton`).
- Sin ilustraciones decorativas. La portada (§6.11) usa recortes de la propia interfaz, no ilustraciones (ajustado en APP-09).

### 6.11 Portada (agregado en APP-09)

Es la página de `/` para quien llega sin sesión; quien tiene sesión va directo a su semana. Diseño en [`docs/superpowers/specs/2026-11-30-landing-page-design.md`](docs/superpowers/specs/2026-11-30-landing-page-design.md). No lleva fotos: lo visual son piezas de la propia app.

- **Estructura:** ancho máximo de 1120 px. Arriba, `BrandMark` y "CeroSobra", y en el extremo derecho el selector de tema en su forma de menú (§6.9: botón de ícono de 44 px "Cambiar tema"), igual en computador y celular, para que quede discreto. Después, tres secciones separadas por 48 px y una línea de 1 px en borde:
  - **Portada:** 2 columnas desde `md`, con el texto a la izquierda (h1 en `display`, ayuda en `body-lg` gris hoja, **Crear cuenta** y el enlace "Iniciar sesión") y los recortes a la derecha. En celular va en 1 columna, con los recortes bajo los botones.
  - **Pasos:** 4 columnas desde `lg` y 2 × 2 por debajo. El título "Cómo se usa" existe solo para lectores de pantalla.
  - **Cierre:** 2 columnas desde `md`, con el recorte a la izquierda y el título en `title` a la derecha.
- **Recorte:** superficie hoja, borde de 1 px, radio lg, padding de 16 px y `shadow-float`. Tiene un giro fijo de −3°, 2° o −1° desde `md`, y la mitad en celular. Lleva una cinta de 44 × 14 px en mostaza suave (`ingrediente-soft`, radio de 2 px), centrada sobre el borde superior. En la portada, los recortes se superponen 12 px y alternan su alineación (inicio, final, inicio). Son decorativos: llevan `aria-hidden`, y un texto equivalente con `sr-only` cuenta lo que muestran.
- **Bloque de paso:** un cuadrado de 56 px con radio lg y un ícono de 28 px con trazo de 1,75:
  - `Users` sobre `destino-soft` en `destino`;
  - `CookingPot` sobre `ingrediente-soft` en tinta;
  - `ShoppingBasket` sobre `destino-soft` en `destino`;
  - `ExternalLink` sobre harina en tinta.

  Debajo va "Paso N" en `small` 700 gris hoja y la frase en `body` 700.
- **Sin movimiento:** los recortes son estáticos y el giro nunca agrega scroll horizontal (las secciones recortan lo que sobresale).

## 7. Qué no se hace

- No se muestran precios, ofertas, stock, comuna, calorías ni macros, y no se usan sus colores típicos (rojo de oferta, verde de "saludable" con números).
- No se usan logos, colores ni nombres de las apps del moodboard, ni los colores de Jumbo.
- No hay degradados, sombras en tarjetas, mayúsculas sostenidas en etiquetas, fuentes monoespaciadas ni flechas "→" al final de botones o enlaces.
- No hay un segundo botón principal en la misma pantalla.
- Mostaza y tomate no se usan como color de texto.

## 8. Bloque para `globals.css` (shadcn, Tailwind v4)

APP-01 reemplaza las variables de color y radio que genera `shadcn init` por este bloque. Las fuentes se cargan en `app/layout.tsx` con `next/font/google`, con las variables `--font-fraunces` y `--font-atkinson` en `<html>`; Tailwind las expone como `font-display` y `font-sans`.

```css
:root {
  --radius: 0.75rem;

  /* Paleta (sección 2) */
  --background: #FAF7F0;          /* papel */
  --foreground: #1F2A24;          /* tinta */
  --card: #FFFDF8;                /* hoja */
  --card-foreground: #1F2A24;
  --popover: #FFFDF8;
  --popover-foreground: #1F2A24;
  --primary: #3E7C59;             /* hierba */
  --primary-foreground: #FAF7F0;
  --primary-hover: #33694B;
  --secondary: #E4EFE7;           /* brote */
  --secondary-foreground: #2F6347;
  --muted: #F0EBE0;               /* harina */
  --muted-foreground: #5C6B62;    /* gris hoja */
  --accent: #E4EFE7;              /* hover de botones secundarios */
  --accent-foreground: #2F6347;
  --destructive: #A8432F;         /* tomate oscuro */
  --border: #DCD5C6;
  --input: #7F8B82;               /* borde de campo */
  --ring: #3E7C59;

  /* Estados propios de la app */
  --destino: #2F6347;
  --destino-soft: #E4EFE7;
  --ingrediente: #D9A62E;
  --ingrediente-soft: #F4E2B0;
  --pendiente: #C8553D;
  --pendiente-soft: #F6DDD5;
  --pendiente-foreground: #A8432F;

  /* Barra lateral */
  --sidebar: #FAF7F0;
  --sidebar-foreground: #1F2A24;
  --sidebar-primary: #3E7C59;
  --sidebar-primary-foreground: #FAF7F0;
  --sidebar-accent: #E4EFE7;
  --sidebar-accent-foreground: #2F6347;
  --sidebar-border: #DCD5C6;
  --sidebar-ring: #3E7C59;
}

@theme inline {
  --font-sans: var(--font-atkinson);
  --font-display: var(--font-fraunces);

  --radius-sm: calc(var(--radius) - 8px);   /* 4 px */
  --radius-md: calc(var(--radius) - 4px);   /* 8 px */
  --radius-lg: var(--radius);               /* 12 px */

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-hover: var(--primary-hover);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  --color-destino: var(--destino);
  --color-destino-soft: var(--destino-soft);
  --color-ingrediente: var(--ingrediente);
  --color-ingrediente-soft: var(--ingrediente-soft);
  --color-pendiente: var(--pendiente);
  --color-pendiente-soft: var(--pendiente-soft);
  --color-pendiente-foreground: var(--pendiente-foreground);

  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  body {
    @apply bg-background text-foreground font-sans;
  }
  h1, h2, h3 {
    font-family: var(--font-fraunces);
    font-variation-settings: "SOFT" 50;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
}
```

### 8.1 Tema oscuro (APP-06)

`app/globals.css` agrega la variante `dark` de Tailwind y el bloque oscuro con los valores de §2.5, solo en pantalla. La sombra de lo que flota (`--float-shadow`, expuesta como `shadow-float`) y el fondo detrás de un diálogo (`--overlay`, expuesto como `bg-overlay`) son tokens con un valor por tema.

```css
@custom-variant dark {
  @media screen {
    &:is(.dark *) {
      @slot;
    }
  }
}

:root {
  color-scheme: light;
  /* …tokens del tema claro… */
  --float-shadow: 0 8px 24px rgb(31 42 36 / 0.12);
  --overlay: rgb(31 42 36 / 0.2);
}

@media screen {
  .dark {
    color-scheme: dark;
    /* Mismos nombres que :root, con los valores oscuros de §2.5 */
    --background: #141B17;
    --primary: #7CC49A;
    --primary-foreground: #10241A;
    /* … */
    --float-shadow: 0 8px 24px rgb(0 0 0 / 0.4);
    --overlay: rgb(0 0 0 / 0.6);
  }
}

@theme inline {
  --shadow-float: var(--float-shadow);
  --color-overlay: var(--overlay);
}
```

## 9. Pendiente para después del focus group (FG-04)

- Revisar si la etiqueta de destino se entiende o se siente como ruido (es una de las preguntas del focus group).
- Ajustar la densidad de la lista si las personas la encuentran larga.
- Agregar el nombre y el logo de la app cuando se decidan.
