# Evidencia de uso de IA

Anexo del documento de diseño (enunciado, sección 1.1). No cuenta dentro de sus 3 páginas. Para cada pieza del proceso de diseño se indica la herramienta, el prompt y el resultado. Las piezas exigidas son el moodboard, los wireframes y los diagramas.

## Resumen

| Pieza | Herramienta | Prompt | Resultado | Fecha |
|---|---|---|---|---|
| Diagramas: flujo de pantallas (DIS-02) | Claude Code (Claude Opus 5.5) con la skill `show-me` | "Bien, comencemos con DIS-02, ocupa /show-me para los flujos de pantallas" (contexto: `SPEC.md` v1) | [`docs/diseno/flujo-pantallas/`](diseno/flujo-pantallas/README.md) | 2026-11-25 |
| Diagramas: organización de la app (DIS-03) | Claude Code (Claude Opus 5.5) con la skill `show-me` | "Vamos con ambos, que A sea el que vaya en el PDF. B puede ir solo si sobra espacio, pero me interesa tenerlo de todos modos." (contexto: `SPEC.md` v1 y la propuesta A/B de la IA) | [`docs/diseno/organizacion/`](diseno/organizacion/README.md) | 2026-11-25 |
| Moodboard (DIS-04) | _pendiente_ | | | |
| Wireframes (DIS-06) | Claude Code (Claude Opus 5.5) con la skill `wireframer` | "Abre dos threads paralelos, uno para DIS-06 y otro para DIS-04" (contexto: `SPEC.md` v1, DIS-02, DIS-03 y el encargo que redactó el hilo coordinador). El autor eligió las 9 pantallas y el formato. | [`docs/diseno/wireframes/`](diseno/wireframes/README.md) | 2026-11-25 |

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
