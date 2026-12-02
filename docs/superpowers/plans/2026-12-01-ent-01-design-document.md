# ENT-01 · Documento de diseño en PDF · Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Generar `docs/documento-de-diseno.pdf`, de exactamente 3 páginas, con las 6 partes del enunciado §2.1 y los diagramas v2 posteriores al focus group.

**Architecture:** Los diagramas v2 se escriben en Mermaid y se dibujan con `show-me`. El documento es un HTML con 3 hojas A4 de tamaño fijo y estilos de impresión, que referencia los SVG y PNG que ya están en `docs/`. Brave sin interfaz lo exporta a PDF, y `pdfinfo`, `pdffonts` y `pdftoppm` lo verifican.

**Tech Stack:** Mermaid (`.agents/skills/show-me/scripts/render_mermaid.py` con `uv`), HTML y CSS de impresión, Brave (`/opt/brave.com/brave/brave`) y poppler-utils.

**Spec:** [`docs/superpowers/specs/2026-12-01-ent-01-design-document-design.md`](../specs/2026-12-01-ent-01-design-document-design.md)

## Global Constraints

- El PDF tiene **exactamente 3 páginas** A4. Ni 2 ni 4.
- La letra del cuerpo es de al menos 9 pt (incluidas tablas y pies de figura).
- Colores solo de `DESIGN.md` §2.1 y §2.2 (tema claro). Mostaza y tomate nunca son color de texto. Contraste AA.
- Tipografías: Fraunces en los títulos y Atkinson Hyperlegible Next en el texto (`DESIGN.md` §3).
- Español de Chile en prosa clara, sin precios, ofertas, stock ni calorías.
- Los diagramas v1 (`flujo-dueno.*` y `modelo-datos.*`) no se modifican.
- Nada de nombres de participantes: solo P1, P2 y P3 con la descripción del reporte.
- Commits con la skill `autocommitear`, en inglés y conventional commits, verificando antes con `git branch --show-current` que no se está en `main`. Push solo con autorización del autor.

## Review Focus

- **Una página que se desborda en silencio:** si el contenido de una hoja supera la A4, Chrome agrega una 4.ª página. Cada `.sheet` tiene alto fijo y `overflow: hidden`, y la Task 3 revisa las imágenes de las páginas para que nada quede cortado.
- **Capturas altas ilegibles:** las capturas de celular miden 960 × 3720 px. Se recortan a la parte superior con `object-fit: cover; object-position: top`, en vez de achicarlas enteras.
- **Diagrama de flujo vertical:** la v1 mide 1172 × 2142 y no cabe a lo ancho. La v2 se dibuja con `flowchart LR` y su relación de aspecto se comprueba en la Task 1.
- **Fuentes que no se incrustan:** si Google Fonts no carga, Brave usa una fuente de reemplazo sin avisar. La Task 3 lo detecta con `pdffonts`.
- **Afirmaciones que el repositorio no respalda:** cada PR, sección del SPEC y número (3 personas, 81 productos, 36 platos, 8 referencias) se coteja con su fuente en la Task 3.

---

### Task 1: Flujo de pantallas v2

**Files:**
- Create: `docs/diseno/flujo-pantallas/flujo-dueno-v2.mmd`, `docs/diseno/flujo-pantallas/flujo-dueno-v2.svg`
- Modify: `docs/diseno/flujo-pantallas/README.md`, `docs/evidencia-ia.md`

**Interfaces:**
- Produces: `flujo-dueno-v2.svg`, que la Task 3 usa como figura 1.

- [ ] **Step 1: Escribir `flujo-dueno-v2.mmd` con la skill `show-me`** a partir de `flujo-dueno.mmd`, `SPEC.md` v2.1 (§5.1 a §5.7) y las rutas de la app (`web/app/`). Usa `flowchart LR` y nodos de texto corto. Agrega lo que salió del focus group: la fecha de cada día en "Armar semana", los invitados por comida, "Repetir el menú de la semana pasada" en la semana siguiente, la lista agrupada por tipo e "Imprimir lista". Esos nodos llevan `classDef focus` con relleno hierba claro y borde hierba (`DESIGN.md` §2.2) y una leyenda: "Cambió con el focus group".
- [ ] **Step 2: Validar:** `uv run .agents/skills/show-me/scripts/validate_mermaid.py --input docs/diseno/flujo-pantallas/flujo-dueno-v2.mmd`. Resultado esperado: termina con código 0.
- [ ] **Step 3: Dibujar:** `uv run .agents/skills/show-me/scripts/render_mermaid.py --input docs/diseno/flujo-pantallas/flujo-dueno-v2.mmd --output docs/diseno/flujo-pantallas/flujo-dueno-v2.svg`. Si el script no acepta `--input`, mira su `--help`.
- [ ] **Step 4: Comprobar el tamaño:** el `viewBox` del SVG tiene ancho/alto ≥ 1,4. Ábrelo con `pdftoppm` o como imagen y confirma que se lee el recorrido completo, de "Inicio" a "Mi semana".
- [ ] **Step 5:** en el README agrega una fila para `flujo-dueno-v2.*` ("v2, 2026-12-01, después del focus group: va en el documento de diseño (ENT-01)") y una decisión que explique la marca de color. En `evidencia-ia.md` agrega una fila al resumen y un detalle con la herramienta (Claude Code, Claude Opus 5.5, skill `show-me`), el prompt del autor ("Esta bien, modificarias los archivos originales o lo harias sobre nuevos?" y su aprobación de B) y el resultado.
- [ ] **Step 6: Commit** `docs(design): add post focus group screen flow v2`.

### Task 2: Modelo de datos v2

**Files:**
- Create: `docs/diseno/organizacion/modelo-datos-v2.mmd`, `docs/diseno/organizacion/modelo-datos-v2.svg`
- Modify: `docs/diseno/organizacion/README.md`, `docs/evidencia-ia.md`

**Interfaces:**
- Produces: `modelo-datos-v2.svg` (referencia completa) y `mapa-datos-v2.svg`, su versión compacta, que la Task 3 usa como figura 2 porque el modelo completo no se lee en una hoja A4.

- [ ] **Step 1: Escribir `modelo-datos-v2.mmd` con `show-me`** a partir de `modelo-datos.mmd`, con estos cambios y nada más: `COMIDA` suma `numero invitados` y `PRODUCTO` suma `texto categoria`. Contrasta con `web/db/schema.ts` (o donde esté el esquema de Drizzle) que ninguna relación del diagrama contradiga la app. Si alguna lo hace, corrígela y anótalo en el README.
- [ ] **Step 2: Validar y dibujar** con los mismos comandos de la Task 1 y `--output docs/diseno/organizacion/modelo-datos-v2.svg`. Resultado esperado: SVG creado y validador con código 0.
- [ ] **Step 3:** en el README agrega una fila para `modelo-datos-v2.*` (va en el PDF) y en `evidencia-ia.md` agrega su fila y su detalle.
- [ ] **Step 4: Commit** `docs(design): add post focus group data model v2`.

### Task 3: Documento HTML y PDF de 3 páginas

**Files:**
- Create: `docs/design-document/design-document.html`, `docs/design-document/README.md` (cómo regenerar el PDF), `docs/documento-de-diseno.pdf`
- Modify: `docs/PRUEBAS.md`, `docs/evidencia-ia.md`

**Interfaces:**
- Consumes: `../diseno/flujo-pantallas/flujo-dueno-v2.svg`, `../diseno/organizacion/mapa-datos-v2.svg`, `../diseno/moodboard/moodboard.png` y las capturas `02-mi-semana-computador.png`, `02-mi-semana-celular.png`, `05-lista-computador.png` y `06-carrito-celular.png` de `../diseno/wireframes/capturas/`.

- [ ] **Step 1: Escribir el HTML.** Usa `@page { size: A4; margin: 0 }`, tres `<section class="sheet">` de 210 × 297 mm con `overflow: hidden` y `break-after: page` (la última sin él), y padding de 14 mm. Los tokens de color son variables en `:root` copiadas de `DESIGN.md` y las fuentes se cargan desde Google Fonts. El contenido de cada hoja es el de la tabla "Contenido por página" del spec. Las fuentes del texto son:
  - **Encabezado:** `SPEC.md` §1, con https://cerosobra.vercel.app y el repositorio `dvillas28/CeroSobra`.
  - **Moodboard:** la tabla de `docs/MOODBOARD.md`, condensada a una línea por referencia.
  - **Wireframes:** el texto sugerido en `docs/diseno/wireframes/README.md`.
  - **Focus group:** `docs/focus-group/reporte.md`. Di de forma explícita que fueron 3 personas y no 5. La tabla de cambios lleva la columna "Dónde quedó" con los valores del spec.
  - **Diferencias:** la lista del spec, con su justificación desde `SPEC.md` §4 y `docs/clases/*.resumen.md`.
  - **Pie de la página 3:** "Evidencia de uso de IA: `docs/evidencia-ia.md`".
- [ ] **Step 2: Exportar:** `/opt/brave.com/brave/brave --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=docs/documento-de-diseno.pdf "file://$PWD/docs/design-document/design-document.html"`.
- [ ] **Step 3: Verificar las páginas:** `pdfinfo docs/documento-de-diseno.pdf | grep Pages`. Resultado esperado: `Pages:          3`.
- [ ] **Step 4: Verificar las fuentes:** `pdffonts docs/documento-de-diseno.pdf`. Resultado esperado: aparecen Fraunces y Atkinson Hyperlegible Next incrustadas (`emb yes`) y ninguna fuente de reemplazo en el cuerpo.
- [ ] **Step 5: Revisar las páginas como imagen:** `pdftoppm -r 110 -png docs/documento-de-diseno.pdf <scratchpad>/page`, y luego abre las 3 imágenes. Comprueba que nada esté cortado al borde de la hoja, que los diagramas y las capturas se lean y que no haya espacio vacío de más de un tercio de página. Si algo falla, ajusta textos o tamaños de imagen según el orden del spec y vuelve al Step 2.
- [ ] **Step 6: Lista de chequeo contra la rúbrica:** cada subcriterio del entregable 1 (enunciado, página 6 de la transcripción) apunta a una sección del PDF, y cada número y PR se coteja con su fuente. Anótalo en `docs/PRUEBAS.md` con caso, pasos, resultado esperado y resultado obtenido.
- [ ] **Step 7:** escribe en `docs/design-document/README.md` el comando de exportación y la verificación. En `evidencia-ia.md` agrega la fila del documento de diseño.
- [ ] **Step 8: Mostrar las 3 páginas al autor** y aplicar sus cambios (vuelve al Step 2). Sin su visto bueno no se commitea.
- [ ] **Step 9: Commit** `docs(design): add three-page design document PDF`.

### Task 4: Cierre de ENT-01

**Files:**
- Modify: `CHECKLIST.md` (fila ENT-01 en ✅ con la evidencia y la fecha)

- [ ] **Step 1:** marca ENT-01 en `CHECKLIST.md` con el PDF, las páginas verificadas y el registro de `docs/PRUEBAS.md`. Commit `docs(planning): record ENT-01 completion`.
- [ ] **Step 2:** con la autorización del autor, haz push de `docs/design-document` y abre un PR hacia `dev` titulado `docs(design): add design document for ENT-01`. Pasa DAN-33 a Done con la skill `revision-planificacion` cuando se integre el PR.
