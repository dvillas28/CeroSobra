# ENT-01 · Documento de diseño en PDF (diseño)

- **Fecha:** 2026-12-01. Aprobado por el autor (diagrama adicional: el modelo de datos).
- **Tarea:** ENT-01 (Linear DAN-33). Rama `docs/design-document`.

## Intención

Entregar el documento de diseño de CeroSobra: un PDF de **exactamente 3 páginas** (enunciado §2.1). Vale 55 de los 100 puntos base. La extensión exacta suma 8 puntos y no tiene nota parcial. El documento cuenta cómo se pensó la app, cómo se preparó para construirla con IA y cómo cambió después del focus group. Lo leen el profesor y los ayudantes, y se muestra en el video (ENT-02).

## Objetivos, no objetivos y antiobjetivos

- **Objetivos:** cubrir las 6 partes del enunciado con evidencia que se pueda verificar en el repositorio, en prosa clara y legible impresa.
- **No objetivos:** repetir el `SPEC.md`, mostrar las 9 pantallas o documentar el código de la app.
- **Antiobjetivos:** un PDF de 2 o 4 páginas, texto ilegible por apretarlo, afirmar que hubo 5 personas en el focus group o mostrar un diagrama que contradiga lo que el texto dice que cambió.

## Enfoques

| Enfoque | Qué es | Por qué |
|---|---|---|
| **A. HTML con estilos de impresión, exportado con Brave sin interfaz** ✅ | `docs/design-document/design-document.html` con 3 hojas A4 de tamaño fijo, colores y tipografías de `DESIGN.md`; el PDF se genera con `brave --headless --print-to-pdf` | Queda versionado en el repo, se regenera con un comando y el número de páginas se controla y se verifica con `pdfinfo` |
| B. Google Docs o Canva | Armado a mano en un editor en línea | Más difícil de versionar y de mantener en 3 páginas exactas; queda fuera del repo |
| C. Markdown con Pandoc | Conversión automática | Pandoc y LaTeX no están instalados; poco control del diseño de página |

**Diagramas (aprobado por el autor):** se generan **archivos nuevos v2** con `show-me` desde `SPEC.md` v2.1. Los v1 se mantienen porque son lo que vio el focus group y lo que cita el registro de IA.

**Cambios del focus group (aprobado por el autor):** la tabla de cambios del PDF lleva la columna "Dónde quedó" con la sección del `SPEC.md` y el PR.

## Contenido por página

| Página | Contenido |
|---|---|
| 1 | Encabezado (CeroSobra, el problema y para quién, enlaces al repo y a Vercel). **1. Flujo de la app** con `flujo-dueno-v2.svg`, con los pasos que salieron del focus group en otro color. **2. Cómo está organizada** con `mapa-datos-v2.svg` (versión compacta de `modelo-datos-v2`) y 2 o 3 frases sobre qué muestra |
| 2 | **3. Inspiración y moodboard** con `moodboard.png` y una tabla compacta de las 8 referencias (qué se tomó y por qué). **4. Wireframes** con las 3 capturas ya aprobadas (Mi semana en computador y celular, Lista en computador, Carrito en celular) y la frase que remite a las 9 pantallas en `docs/diseno/wireframes/` |
| 3 | **5. Focus group, aprendizaje y cambios:** quiénes participaron (P1 a P3, sin nombres), que fueron 3 y no 5, qué se observó, qué se aprendió (el valor está en el tiempo que ahorra), tabla de cambios con "Dónde quedó", lo que no se cambió y por qué, y limitaciones. **6. Diferencias con lo recomendado en clases**, con su justificación. Pie: el anexo de IA está en `docs/evidencia-ia.md` |

La sección 6 cubre al menos: Claude Code en vez de Copilot; skills propias y de terceros en `.agents/skills/`; Neon, Better Auth y Drizzle en vez de `localStorage` (`SPEC.md` §4.2, con Supabase descartado porque se pausa); Gemini para proponer el menú, con validación por código; shadcn con el estilo `base-nova` (Base UI); el flujo de trabajo con ramas `dev` y `main`, PR y Linear; y la PWA. Si el orden del proceso difiere del de la clase M20, también se dice.

**Cambios del focus group y dónde quedaron:**

| Cambio | Dónde quedó |
|---|---|
| `SPEC.md` v2 y textos nuevos | §5.3 a §5.5 · PR #17 |
| Fecha de cada día e invitados por comida | §5.3 y §5.4 · PR #23 |
| Lista agrupada por tipo e "Imprimir lista" | §5.5 · PR #25 |
| "Repetir el menú de la semana pasada" | §5.4 · PR #29 |

Los números de PR se confirmaron en el historial de `dev` (registros de `docs/PRUEBAS.md` de cada squash).

## Archivos

| Archivo | Cambio |
|---|---|
| `docs/diseno/flujo-pantallas/flujo-dueno-v2.mmd` y `.svg` | Nuevo, con los pasos del focus group marcados |
| `docs/diseno/organizacion/modelo-datos-v2.mmd` y `.svg` | Nuevo, con `invitados` en `COMIDA` y `categoria` en `PRODUCTO` |
| `docs/diseno/organizacion/mapa-datos-v2.mmd` y `.svg` | Nuevo: versión compacta del modelo v2 para el PDF, porque el modelo completo no se lee en una hoja A4 (decisión del agente al ejecutar la Task 2) |
| `docs/diseno/flujo-pantallas/README.md` y `docs/diseno/organizacion/README.md` | Agregan la v2 y dicen cuál va en el PDF |
| `docs/design-document/design-document.html` | Fuente del PDF |
| `docs/documento-de-diseno.pdf` | El PDF entregable (copia exigida en `docs/`) |
| `docs/evidencia-ia.md` | Filas de los diagramas v2 y del documento de diseño |
| `docs/PRUEBAS.md` | Verificación del PDF |
| `CHECKLIST.md` | ENT-01 al cerrarse |

## Verificación

- `pdfinfo` dice `Pages: 3` y `pdffonts` muestra Fraunces y Atkinson Hyperlegible incrustadas.
- Se revisa cada página como imagen: nada se corta, los diagramas y las capturas se leen y el texto mínimo es de 9 pt.
- Cada una de las 6 partes del enunciado y cada subcriterio de la rúbrica del entregable 1 tiene un lugar en el PDF (lista de chequeo en `docs/PRUEBAS.md`).
- Los textos cumplen las reglas de `AGENTS.md`: español de Chile, sin precios ni calorías y colores solo de `DESIGN.md`.

## Decisiones del agente

- La fuente HTML y el PDF quedan en el repo; el PDF se llama `documento-de-diseno.pdf` para que se reconozca en Canvas.
- Las tipografías se cargan desde Google Fonts al exportar; si no se incrustan, se usan las de `web/` (`next/font`).
- Los SVG v2 se generan con la misma herramienta que los v1 (Mermaid, skill `show-me`).
- Si el contenido no cabe en 3 páginas, primero se acortan textos y después se achican imágenes. La letra no baja de 9 pt.
- La arquitectura (`arquitectura.svg`) no entra, por espacio; se usa en el video.
