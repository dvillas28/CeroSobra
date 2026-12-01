# Evidencia de uso de IA

Anexo del documento de diseño (enunciado, sección 1.1). No cuenta dentro de sus 3 páginas. Para cada pieza del proceso de diseño se indica la herramienta, el prompt y el resultado. Las piezas exigidas son el moodboard, los wireframes y los diagramas.

## Resumen

| Pieza | Herramienta | Prompt | Resultado | Fecha |
|---|---|---|---|---|
| Diagramas: flujo de pantallas (DIS-02) | Claude Code (Claude Opus 5.5) con la skill `show-me` | "Bien, comencemos con DIS-02, ocupa /show-me para los flujos de pantallas" (contexto: `SPEC.md` v1) | [`docs/diseno/flujo-pantallas/`](diseno/flujo-pantallas/README.md) | 2026-11-25 |
| Diagramas: organización de la app (DIS-03) | Claude Code (Claude Opus 5.5) con la skill `show-me` | "Vamos con ambos, que A sea el que vaya en el PDF. B puede ir solo si sobra espacio, pero me interesa tenerlo de todos modos." (contexto: `SPEC.md` v1 y la propuesta A/B de la IA) | [`docs/diseno/organizacion/`](diseno/organizacion/README.md) | 2026-11-25 |
| Moodboard (DIS-04) | Claude Code (Claude Opus 5.5) con búsqueda web | Encargo de la tarea DIS-04 y elección del autor: "Planificadores de comida" (contexto: `SPEC.md` v1 y el flujo de pantallas) | [`docs/MOODBOARD.md`](MOODBOARD.md) y [`docs/diseno/moodboard/`](diseno/moodboard/moodboard.png) | 2026-11-25 |
| Wireframes (DIS-06) | Claude Code (Claude Opus 5.5) con la skill `wireframer` | "Abre dos threads paralelos, uno para DIS-06 y otro para DIS-04" (contexto: `SPEC.md` v1, DIS-02, DIS-03 y el encargo que redactó el hilo coordinador). El autor eligió las 9 pantallas y el formato. | [`docs/diseno/wireframes/`](diseno/wireframes/README.md) | 2026-11-25 |
| Textos de interfaz (DIS-07) | Claude Code (Claude Opus 5.5) con la skill `brainstorming` | "Revisa Linear ¿en que podemos trabajar hoy?" y aprobación del diseño corto `docs/superpowers/specs/2026-11-26-focus-group-kit-design.md` | [`docs/diseno/textos-interfaz.md`](diseno/textos-interfaz.md) | 2026-11-26 |
| Skills adicionales `catalogo-sku-jumbo` y `enlace-carrito-jumbo` (AGT-05 y AGT-06) | Claude Code (Claude Opus 5.5) con la skill `brainstorming` | Encargo de AGT-05 y AGT-06 y aprobación del diseño corto `docs/superpowers/specs/2026-11-26-jumbo-skills-design.md` | [`.agents/skills/catalogo-sku-jumbo/`](../.agents/skills/catalogo-sku-jumbo/SKILL.md) y [`.agents/skills/enlace-carrito-jumbo/`](../.agents/skills/enlace-carrito-jumbo/SKILL.md) | 2026-11-26 |
| Sistema de diseño (DIS-05) | Claude Code (Claude Opus 5.5) con las skills `brainstorming` y `frontend-design` | "Vamos con DIS-05" y aprobación del diseño corto `docs/superpowers/specs/2026-11-27-design-system-design.md` | [`DESIGN.md`](../DESIGN.md) | 2026-11-27 |
| Reporte del focus group y `SPEC.md` v2 (FG-04) | Claude Code (Claude Opus 5.5) con la skill `brainstorming` | "Vamos con las tareas de Linear de hoy" y aprobación de la clasificación de observaciones y del diseño corto `docs/superpowers/specs/2026-11-28-fg-04-design.md` | [`docs/focus-group/reporte.md`](focus-group/reporte.md) y [`SPEC.md`](../SPEC.md) v2 | 2026-11-28 |
| Nombre de la app (AGT-03) | Claude Code (Claude Opus 5.5) con la skill `brainstorming` y búsqueda web | "Me interesa primero cerrar el AGT-03. Veamos posibles nombres para la aplicación" (contexto: `AGENTS.md`, `SPEC.md`, `docs/MOODBOARD.md` y `docs/diseno/textos-interfaz.md`) | **CeroSobra**, aplicado en [`AGENTS.md`](../AGENTS.md), [`docs/diseno/textos-interfaz.md`](diseno/textos-interfaz.md) v3 y `web/app/` | 2026-11-29 |
| Diseño y plan de construcción (DIS-08) | Claude Code (Claude Opus 5.5) con las skills `brainstorming` y `writing-plans` y un subagente revisor | "Hola, quiero comenzar con la tarea DIS-08" y aprobación del diseño `docs/superpowers/specs/2026-11-29-build-plan-design.md` (contexto: `SPEC.md` v2, DIS-02, DIS-03, wireframes, `DESIGN.md`, textos de interfaz y el catálogo) | [diseño](superpowers/specs/2026-11-29-build-plan-design.md), [plan](superpowers/plans/2026-11-29-cerosobra-build.md) y [`SPEC.md`](../SPEC.md) v2.1 | 2026-11-29 |
| Diagramas v2: flujo de pantallas y mapa de datos (ENT-01) | Claude Code (Claude Opus 5.5) con las skills `brainstorming` y `show-me` | "Esta bien, modificarias los archivos originales o lo harias sobre nuevos?" y aprobación de diagramas v2 en archivos nuevos, con los cambios del focus group marcados (contexto: `SPEC.md` v2.1, `docs/focus-group/reporte.md`, los diagramas v1 y `web/lib/db/schema.ts`) | [`flujo-dueno-v2`](diseno/flujo-pantallas/README.md), [`modelo-datos-v2` y `mapa-datos-v2`](diseno/organizacion/README.md) | 2026-12-01 |
| Documento de diseño (ENT-01) | Claude Code (Claude Opus 5.5) con las skills `brainstorming` y `writing-plans` | "Hola, según Linear, ENT-01 no esta bloqueada, comencemos con ella" y aprobación del [diseño](superpowers/specs/2026-12-01-ent-01-design-document-design.md) y del [plan](superpowers/plans/2026-12-01-ent-01-design-document.md). El autor exportó el PDF y pidió dos ajustes de espacio | [`documento-de-diseno.pdf`](documento-de-diseno.pdf) y [`design-document/`](design-document/README.md) | 2026-12-01 |

## Detalle

### Flujo de pantallas (DIS-02)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `show-me` (`.agents/skills/show-me`).
- **Prompt del autor:** "Bien, comencemos con DIS-02, ocupa /show-me para los flujos de pantallas".
- **Contexto que usó la IA:** `SPEC.md` v1, secciones 5.1 a 5.7 (cuenta, personas, rutina, menú, lista y carrito, seguimiento semanal, enlace compartido) y casos borde (sección 7).
- **Qué generó la IA:** dos diagramas Mermaid, uno para el dueño de la cuenta y otro para el enlace compartido, y tres observaciones para los wireframes.
- **Intervención del autor:** confirmó que "Mi semana" es la pantalla central y dejó para el focus group la pregunta sobre el largo del primer uso. Pidió guardar los diagramas en `docs/diseno/flujo-pantallas/`. No hubo retoque a mano de los diagramas.
- **Render:** los `.svg` se generaron desde los `.mmd` con la librería `mermaidx` (motor mermaid.js, local).

### Organización de la app (DIS-03)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `show-me`.
- **Prompts del autor:**
  1. "En qué consiste DIS-03?" La IA explicó el criterio del enunciado y propuso dos diagramas: A (datos que maneja la app) y B (partes principales), y recomendó A para el PDF.
  2. "Vamos con ambos, que A sea el que vaya en el PDF. B puede ir solo si sobra espacio, pero me interesa tenerlo de todos modos."
- **Contexto que usó la IA:** `SPEC.md` v1, secciones 4 (enfoques elegidos), 5 (diseño) y 6 (reglas que el código verifica).
- **Qué generó la IA:** un diagrama entidad-relación conceptual (A) y un diagrama de partes (B), con sus explicaciones.
- **Iteraciones:** la IA revisó cada render como imagen. A quedó a la primera, con una corrección menor de un atributo. B pasó por tres versiones: las dos primeras tenían flechas cruzadas y una etiqueta tapada, y la versión final ordena las partes en una línea con los pasos numerados del 1 al 6.
- **Intervención del autor:** eligió hacer ambos diagramas y decidió que A va en el PDF. No hubo retoque a mano.

### Moodboard (DIS-04)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5, con búsqueda y lectura web para reunir las referencias y Chromium sin interfaz (local) para pasar el tablero HTML a PNG.
- **Prompts del autor:**
  1. Encargo de la tarea DIS-04: reunir o generar con IA entre 6 y 10 referencias, explicar qué se toma de cada una y por qué sirve a la promesa central, y proponer antes 2 o 3 direcciones para elegir.
  2. La IA propuso cuatro direcciones: planificadores de comida, listas y seguimiento, "cuaderno de la casa" con imágenes generadas, y una mezcla de las dos primeras. El autor eligió **"Planificadores de comida"**.
- **Contexto que usó la IA:** `SPEC.md` v1 (objetivos, no objetivos, secciones 5.2 a 5.6) y el flujo de pantallas (DIS-02), con "Mi semana" como pantalla central.
- **Qué generó la IA:**
  - Reunió 8 referencias (Cookidoo, Samsung Food, Jow, Plan to Eat, Paprika, Mealime, Ollie y Eat This Much como contraejemplo) y verificó en sus sitios o fichas públicas que cada función citada existe.
  - Escribió qué se toma de cada una y por qué.
  - Generó un tablero HTML con un esquema por referencia, dibujado con datos de nuestra app y sin marcas ajenas, más una paleta y principios propuestos para DIS-05.
- **Iteraciones:**
  - En la búsqueda, la IA detectó que Mealime cerró el 21 de octubre de 2026. Se mantuvo porque su patrón de fichas por persona sigue siendo útil, y se dejó anotado el cierre.
  - Eat This Much quedó como contraejemplo porque pone las calorías al centro, algo que el `SPEC.md` excluye.
  - La IA revisó el render como imagen. La primera versión tenía el esquema de Ollie más bajo que los demás, porque el texto largo lo comprimía; se fijó la altura de los esquemas y se volvió a generar el PNG.
- **Intervención del autor:** eligió la dirección. No hubo retoque a mano.

### Wireframes (DIS-06)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `wireframer` (prototipo HTML con `wired-elements` e íconos de `react-doodle-icons`).
- **Prompt del autor:** "Abre dos threads paralelos, uno para DIS-06 y otro para DIS-04".
- **Encargo que redactó la IA coordinadora para este hilo:** wireframes de las pantallas principales en baja fidelidad, para computador y celular, tomando como base el flujo de DIS-02 y con "Mi semana" como pantalla central; sin colores finales y navegables, porque sirven de prototipo del focus group del 29 de noviembre. Pedía usar la skill `wireframer` y proponer la lista de pantallas al autor antes de generar.
- **Decisiones del autor antes de generar** (la IA propuso la lista y el autor respondió):
  1. Pantallas: la lista mínima (primer uso, Mi semana, menú, lista de compras, carrito listo y "Comí afuera") **más** "Cambiar plato", "Enlaces compartidos" y la vista por enlace. En total, 9.
  2. Formato: un solo prototipo con selector "Computador / Celular", y capturas de ambos para el PDF.
  3. No agregar las reglas visuales de la skill a `AGENTS.md`, para no confundirlas con el futuro `DESIGN.md`.
- **Contexto que usó la IA:** `SPEC.md` v1 (secciones 5.1 a 5.7 y casos borde), `docs/diseno/flujo-pantallas/README.md` y `docs/diseno/organizacion/README.md`.
- **Qué generó la IA:** `index.html` con las 9 pantallas navegables (incluido el estado de enlace vencido), los textos de interfaz en español de Chile con datos de ejemplo de un hogar de 3 personas, y 22 capturas (computador y celular).
- **Iteraciones:** la IA revisó cada captura como imagen y recorrió el flujo completo en un navegador sin interfaz (primer uso → menú → lista → carrito → Mi semana → comí afuera → correr plato → enlaces → vista compartida). Correcciones: (1) `wired-combo` y `wired-spinner` de `wired-elements@3.0.0-rc.6` fallaban, así que los desplegables y el indicador de carga se dibujaron con CSS; (2) los marcadores de imagen de "Cambiar plato" no se veían; (3) "Mi semana" decía 12 productos y la lista 13; (4) el botón "Continuar" pasó a "Continuar al inicio de la semana" para nombrar la acción; (5) se ajustó el ancho de la barra lateral para que "Ajustes del hogar" no se cortara.
- **Intervención del autor:** eligió las pantallas y el formato, revisó el resultado antes del commit y aprobó la selección de capturas para el documento de diseño. No hubo retoque a mano.

### Textos de interfaz (DIS-07)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `brainstorming`.
- **Prompts del autor:** "Revisa Linear ¿en que podemos trabajar hoy?", "Bien, vamos con eso" y, tras el diseño corto, "estoy de acuerdo".
- **Contexto que usó la IA:** los textos ya escritos en el prototipo (DIS-06), `SPEC.md` (secciones 5 y 7) y las reglas de interfaz de `AGENTS.md`.
- **Qué generó la IA:** un inventario de los textos por pantalla, los mensajes de error y estados que todavía no tienen pantalla (casos borde y validaciones), y 5 cambios al prototipo local y publicado.
- **Iteraciones:** la IA revisó cada texto contra las reglas: botones que nombran su acción y errores que dicen qué falta y cómo seguir. También detectó que `SPEC.md` y `AGENTS.md` redactan distinto el aviso del carrito; la app usa el de `AGENTS.md` y la corrección del `SPEC.md` queda para FG-04. Probó los cambios en el navegador (`docs/PRUEBAS.md`).
- **Intervención del autor:** aprobó el diseño corto. Los textos se revisan en el focus group.

### Material del focus group (FG-02)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `brainstorming`.
- **Decisiones del autor durante la conversación:** sesión presencial; grabar sin mostrar caras ("Prefiero que las personas no aparezcan en camara (al menos sus caras)"); seguir con 3 participantes y asumir la pérdida de puntaje; que los participantes naveguen el artefacto en su celular ("tambien estaba pensando en compartirles el artefacto de Claude para que ellos mismos pudieran navegar por los wireframes"). Eligió el enfoque A (kit en documentos, sin diapositivas).
- **Contexto que usó la IA:** sección 2.3 y rúbrica del enunciado, `SPEC.md §9` (dudas para el focus group) y el README de los wireframes.
- **Qué generó la IA:** `docs/focus-group/` con la propuesta, la pauta, el consentimiento, la checklist de grabación y el mensaje para participantes.
- **Iteraciones:** la IA advirtió que grabar solo audio arriesgaba los criterios "archivo de video" y "≥5 personas", y citó la frase del enunciado ("deben verse o escucharse") que permite grabar sin caras. Las preguntas de `SPEC.md §9`, que eran de sí o no, se reescribieron como preguntas abiertas que piden ejemplos reales.
- **Intervención del autor:** tomó las cuatro decisiones de arriba y aprobó el diseño corto.

### Catálogo curado v1 (CAT-01)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `brainstorming`.
- **Prompts del autor:** "Revisa las tareas de Linear y la rama dev, ¿que podemos avanzar/adelantar?"; ante la duda de si leer las fichas con `curl` contaba como scraping: "Si, vamos con lo primero nomas. Scrapea lo más que se pueda"; eligió el enfoque A ("vamos con A, pero me gusta igual B a lo mejor la podemos ver despues") y aprobó el diseño ("dale nomas").
- **Contexto que usó la IA:** `SPEC.md` (§3, §5.4, §5.5, §5.8, §6), la investigación del carrito por enlace y las reglas de "Datos y Jumbo" de `AGENTS.md`.
- **Qué generó la IA:** el diseño (`docs/superpowers/specs/2026-11-26-catalog-v1-design.md`), 36 platos base (`docs/catalogo/platos-base.md`), el catálogo de 81 entradas (`data/catalog.json`) y tres scripts en `scripts/catalog/` (buscar candidatos, verificar contra la ficha y revisar la cobertura).
- **Iteraciones:** la IA descubrió que la verdura a granel se vende en tramos (`unitMultiplier`) y lo confirmó con carrito de invitado (`qty=1` = un tramo). El script de cobertura detectó que la crema de zapallo decía ser sin gluten aunque usa bebida de avena, etiquetada con `gluten` por precaución, y se corrigió. Los 81 SKU se probaron en un solo enlace (`docs/PRUEBAS.md`).
- **Intervención del autor:** autorizó leer las fichas, eligió el enfoque y aprobó el diseño. No revisó producto por producto.

### Skills adicionales `catalogo-sku-jumbo` y `enlace-carrito-jumbo` (AGT-05 y AGT-06)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `brainstorming`.
- **Por qué son adicionales:** el mínimo de 2 skills propias lo cubren `autocommitear` y `revision-planificacion`, escritas en el proyecto 2 (el profesor confirmó que cuentan). Estas dos se escribieron con IA para dejar a los agentes las reglas de Jumbo que salieron de la investigación.
- **Prompt del autor:** encargo de AGT-05 y AGT-06 con la propuesta inicial de cada skill, las fuentes que había que leer (`AGENTS.md`, `SPEC.md` §5.8, `docs/investigacion/jumbo-carrito-por-url.md` y el enunciado) y las reglas de trabajo.
- **Decisiones del autor durante la conversación:**
  1. Aceptó que la usuaria principal de `enlace-carrito-jumbo` sea el agente que programa y prueba la función "Armar carrito en Jumbo", con una sección corta para armar un enlace a mano ("me parece correcto").
  2. Eligió el enfoque A: dos skills independientes, cada una en un solo `SKILL.md` ("sii vamos con A nomas").
  3. Aprobó el diseño corto y las decisiones que propuso la IA ("todo aprobado").
- **Contexto que usó la IA:** `AGENTS.md` (sección "Datos y Jumbo"), `SPEC.md` (§5.5, §5.8, §6 y §7), la investigación del carrito por URL, el formato de skills del enunciado y las dos skills propias existentes como referencia de estilo.
- **Qué generó la IA:** los dos `SKILL.md`, sus symlinks en `.claude/skills/` y el diseño corto.
- **Iteraciones:**
  - La IA advirtió que la investigación leyó los SKU con `curl` mientras `AGENTS.md` prohíbe el scraping. Propuso permitir solo una ficha a la vez, a mano, y prohibir los listados en lote.
  - Agregó que cada SKU nuevo se pruebe solo en un carrito de invitado limpio, porque un SKU inexistente vacía el carrito completo.
  - Marcó como ficticio el SKU de los ejemplos para que no se copie al catálogo.
  - Cuando CAT-01 fijó el formato de `data/catalog.json`, la IA leyó el diseño, los scripts y las pruebas de esa rama y ajustó las dos skills:
    - usó los nombres de campo definitivos;
    - cambió el procedimiento de curación a los scripts `search.mjs`, `verify.mjs` y `coverage.mjs`;
    - pasó la prueba a un enlace de varios SKU, con división en mitades si el carrito llega vacío;
    - agregó la regla del granel en tramos;
    - cambió el SKU ficticio de los ejemplos por entradas reales del catálogo.
- **Intervención del autor:** tomó las decisiones de arriba. No hubo retoque a mano.

### Sistema de diseño (DIS-05)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y las skills de terceros `brainstorming` y `frontend-design`.
- **Prompt del autor:** "Vamos con DIS-05", con el encargo de hacer la v1 antes del focus group.
- **Decisiones del autor** (la IA preguntó o propuso y el autor respondió):
  1. La IA señaló que la clase M20 pide un solo acento y una sola tipografía, y que el moodboard propone 5 colores y 2 tipografías. El autor aclaró que lo de la clase era un ejemplo, así que se mantuvo la propuesta del moodboard.
  2. El sistema no se muestra en el focus group: solo se entrega `DESIGN.md`, y el focus group sigue con el prototipo en baja fidelidad.
  3. Enfoque A: escribir `DESIGN.md` con `frontend-design`, con el bloque CSS para shadcn, en vez de partir de un preset de shadcn/create.
- **Contexto que usó la IA:** `docs/MOODBOARD.md`, `docs/diseno/wireframes/` (README e `index.html`), `docs/diseno/textos-interfaz.md`, `SPEC.md` (sección 5) y los resúmenes de las clases M19 y M20.
- **Qué generó la IA:** `DESIGN.md` (principios, color con contraste medido, tipografía, forma y espacio, íconos, movimiento, reglas por componente, qué no se hace y el bloque para `globals.css`) y el diseño corto.
- **Iteraciones:**
  - La IA midió el contraste de la paleta del moodboard. Mostaza sobre papel (2,08:1) y tomate sobre papel (4,07:1) no alcanzan AA para texto, así que mostaza quedó solo como fondo suave y se agregó un tomate oscuro (`#A8432F`, 5,59:1) para el texto. El borde de los campos se oscureció a `#7F8B82` (3,32:1) para cumplir el mínimo de 3:1 de los controles.
  - La skill `frontend-design` advierte que el fondo crema con títulos serif y acento terracota es un patrón típico de páginas generadas con IA. Como la paleta viene del moodboard aprobado, se mantuvo, pero el acento es hierba y no tomate, Fraunces se usa suave y solo en títulos y nombres de platos, y la etiqueta de destino es el único elemento con color fuerte.
  - La primera versión del bloque CSS definía `--font-sans: var(--font-sans)`, una referencia circular. Se corrigió con variables propias para cada fuente (`--font-atkinson` y `--font-fraunces`).
  - Un script volvió a calcular los 14 pares de la tabla de contraste y coincidieron con lo escrito. Se confirmó que Fraunces (con el eje `SOFT`) y Atkinson Hyperlegible Next están en Google Fonts.
- **Intervención del autor:** tomó las decisiones de arriba y aprobó el diseño corto. No hubo retoque a mano.

### Reporte del focus group y SPEC v2 (FG-04)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y la skill de terceros `brainstorming`.
- **Prompt del autor:** "Vamos con las tareas de Linear de hoy".
- **Contexto que usó la IA:** la hoja de notas de `docs/focus-group/pauta.md`, la transcripción de la sesión (fuera del repositorio), `SPEC.md` v1 (§9, dudas para el focus group) y la rúbrica del enunciado.
- **Qué generó la IA:** `docs/focus-group/reporte.md`, los cambios de `SPEC.md` v2, los textos nuevos de `docs/diseno/textos-interfaz.md` y el diseño corto.
- **Iteraciones:**
  - La IA clasificó las 17 observaciones en cambios a la v1, cambios solo de texto y observaciones que quedan fuera. El autor aprobó la clasificación sin cambios.
  - Al leer la transcripción, la IA encontró tres observaciones que no estaban en la hoja de notas (menú denso en el celular, compra el mismo día y compra dos veces por semana) y una respuesta sobre los permisos del enlace compartido. Las sumó al reporte.
  - El reporte dice qué dudas de la v1 no se alcanzaron a probar y anota como limitación que el moderador explicó el alcance en vez de preguntar.
- **Intervención del autor:** aprobó la clasificación y el diseño corto. No hubo retoque a mano.

### Nombre de la app (AGT-03)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5, la skill de terceros `brainstorming` y búsqueda web.
- **Prompt del autor:** "Me interesa primero cerrar el AGT-03. Veamos posibles nombres para la aplicación".
- **Contexto que usó la IA:** `AGENTS.md` (el TODO del nombre), `SPEC.md`, `docs/MOODBOARD.md` (la promesa y el tono de cuaderno de cocina), `DESIGN.md` y `docs/diseno/textos-interfaz.md` (palabras de la casa).
- **Decisiones del autor** (la IA propuso y el autor eligió):
  1. Ante la pregunta de qué debía transmitir el nombre, el autor respondió: "el poder comprar lo justo".
  2. Descartó "Cabal" porque no es una palabra que se use mucho en Chile.
  3. Pidió explorar nombres en inglés y en español, y propuso él mismo MenuFlow, EasyDish, PlatoFácil, SmartCart, GrocerIQ, SmartList y CeroSobra.
  4. Eligió **CeroSobra**.
- **Iteraciones:**
  - La IA propuso nombres en tres direcciones (destino de cada producto, comprar lo justo y cuaderno de la semana). El autor eligió la de comprar lo justo, y la IA sumó variantes en español (Lo Justo, Justito, Contadito) y en inglés (Tally y sus variantes).
  - La IA descartó los nombres que suenan a plata (Rendidor, Ahorro, Canasta Justa), porque la app no muestra precios.
  - Con búsqueda web, la IA revisó si cada candidato chocaba con una marca: Justito se parece a Justo (startup chilena de delivery), Tally comparte nombre con tally.so, EasyDish ya existe como app de delivery, y SmartCart, SmartList y GroceryIQ ya son apps o plataformas de supermercado. CeroSobra no tiene coincidencias.
  - La IA advirtió que "cero" promete más de lo que la app garantiza, porque las cantidades se redondean hacia arriba por envase y pueden quedar restos.
- **Intervención del autor:** tomó las decisiones de arriba. No hubo retoque a mano.

### Diseño y plan de construcción (DIS-08)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5, las skills de terceros `brainstorming` y `writing-plans` (instalada para esta tarea desde `obra/superpowers`) y un subagente que leyó el diseño como constructor.
- **Prompt del autor:** "Hola, quiero comenzar con la tarea DIS-08. Revisa el estado de Linear para ver si podemos comenzar con eso".
- **Contexto que usó la IA:** `SPEC.md` v2 (en especial §10, decisiones que quedan al constructor), el modelo de datos (DIS-03), el flujo de pantallas (DIS-02), los wireframes (DIS-06), `DESIGN.md`, `docs/diseno/textos-interfaz.md`, `web/data/catalog.json` y el estado de `web/`.
- **Hallazgos de la IA antes de preguntar:** al catálogo le faltaba el campo `category` que exige `SPEC.md` §5.8, DB-01 no se puede separar de APP-02 y la regla de servicios gratuitos limita el proveedor de IA.
- **Decisiones del autor** (la IA propuso y el autor eligió):
  1. Alcance: "Todo debe funcionar sí o sí", así que el plan cubre los tres niveles de `SPEC.md` §5.9.
  2. Proveedor de IA: Google Gemini con su plan gratuito ("es un MVP así que Google Gemini bastará"), frente a Claude (de pago) y Groq.
  3. Arquitectura: guardar las decisiones y calcular la lista, en vez de guardar la lista armada o hacer una API REST.
  4. Después de la revisión del subagente: lo que sobra de los envases pasa a la semana siguiente (cambio a `SPEC.md` v2.1) y el calendario con despliegue tras APP-03 y las tareas nuevas APP-07 y APP-08.
- **Iteraciones:** el subagente revisor hizo 6 preguntas. La IA resolvió 4 con el `SPEC.md` (volver a generar el enlace sin comprar, "comí afuera" antes de comprar, revisar restricciones al correr un plato y quién crea las credenciales) y llevó 2 al autor. Al escribir el plan, la IA corrigió el tiempo de "sin apuro" (sin límite, como dicen los textos de interfaz) y agregó a la tabla de compras las comidas que cubre cada compra.
- **Intervención del autor:** tomó las decisiones de arriba y aprobó el diseño y el plan. No hubo retoque a mano.

### Diagramas v2 después del focus group (ENT-01)

- **Herramienta:** Claude Code con el modelo Claude Opus 5.5 y las skills de terceros `brainstorming` y `show-me`.
- **Prompts del autor:**
  1. "Hola, según Linear, ENT-01 no esta bloqueada, comencemos con ella". La IA advirtió que los diagramas eran la v1, anterior al focus group, y que no mostraban los cambios que el documento cuenta.
  2. "Que podriamos hacer con esto? quizas mencionar el PR y los commits donde se aplico se trabajo esto?" La IA propuso citar los PR en la tabla de cambios y además regenerar los diagramas con los cambios marcados, y el autor aceptó.
  3. "Esta bien, modificarias los archivos originales o lo harias sobre nuevos?" Se acordó hacerlos en archivos nuevos para conservar lo que vio el focus group.
- **Contexto que usó la IA:** `SPEC.md` v2.1, `docs/focus-group/reporte.md`, los diagramas v1, las rutas de `web/app/` y el esquema de la base (`web/lib/db/schema.ts`).
- **Qué generó la IA:** el flujo v2 en tres etapas con los pasos del focus group en verde, el modelo de datos v2 (entidad-relación completo) y un mapa de datos compacto para el PDF.
- **Iteraciones:** la IA revisó cada render como imagen. El flujo pasó por tres versiones: la primera, de izquierda a derecha, medía 3156 × 684 px y no se leía en una hoja A4. La segunda tenía filas con espacio vacío. La tercera ordena tres filas, una por etapa. Después de que el autor exportó un primer PDF y la página 1 salió cortada, la IA sacó la leyenda y Ajustes del hogar del diagrama para bajar su alto. El modelo entidad-relación no se leía a ningún ancho de la hoja (930 × 1959 px de arriba abajo, 2888 × 718 de izquierda a derecha), así que la IA agregó el mapa compacto (1387 × 527 px) y dejó el modelo completo como referencia. Al cotejar con el esquema, la IA corrigió los estados de una comida.
- **Render:** el script `render_mermaid.py` de `show-me` falla con `mermaidx` 0.11 ("Backend 'quickjs' is not of the form '<kind>:<name>'"). Se corrió con `mermaidx` 0.10 (`uv run --with "mermaidx[rust]>=0.9,<0.11"`), sin modificar la skill.
- **Intervención del autor:** decidió hacer la v2, en archivos nuevos y con los PR citados. No hubo retoque a mano.
