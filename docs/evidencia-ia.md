# Evidencia de uso de IA

Anexo del documento de diseño (enunciado, sección 1.1). No cuenta dentro de sus 3 páginas. Para cada pieza del proceso de diseño se indica la herramienta, el prompt y el resultado. Las piezas exigidas son el moodboard, los wireframes y los diagramas.

## Resumen

| Pieza | Herramienta | Prompt | Resultado | Fecha |
|---|---|---|---|---|
| Diagramas: flujo de pantallas (DIS-02) | Claude Code (Claude Opus 5.5) con la skill `show-me` | "Bien, comencemos con DIS-02, ocupa /show-me para los flujos de pantallas" (contexto: `SPEC.md` v1) | [`docs/diseno/flujo-pantallas/`](diseno/flujo-pantallas/README.md) | 2026-11-25 |
| Diagramas: organización de la app (DIS-03) | Claude Code (Claude Opus 5.5) con la skill `show-me` | "Vamos con ambos, que A sea el que vaya en el PDF. B puede ir solo si sobra espacio, pero me interesa tenerlo de todos modos." (contexto: `SPEC.md` v1 y la propuesta A/B de la IA) | [`docs/diseno/organizacion/`](diseno/organizacion/README.md) | 2026-11-25 |
| Moodboard (DIS-04) | _pendiente_ | | | |
| Wireframes (DIS-06) | _pendiente_ | | | |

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
