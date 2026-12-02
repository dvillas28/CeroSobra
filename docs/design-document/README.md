# Documento de diseño (ENT-01)

- **Fuente:** [`design-document.html`](design-document.html): tres hojas A4 de tamaño fijo con los colores y las tipografías de [`DESIGN.md`](../../DESIGN.md).
- **Entregable:** [`../documento-de-diseno.pdf`](../documento-de-diseno.pdf), de exactamente 3 páginas. Es la copia que exige el enunciado en `docs/`.
- **Diseño y plan:** [diseño](../superpowers/specs/2026-12-01-ent-01-design-document-design.md) y [plan](../superpowers/plans/2026-12-01-ent-01-design-document.md).

## Cómo generar el PDF

Desde Chrome o Brave (las tipografías se cargan desde Google Fonts, así que se necesita conexión):

1. Abre `docs/design-document/design-document.html` en el navegador.
2. Imprime (Ctrl+P) con **Guardar como PDF**, papel **A4**, márgenes **Ninguno**, escala **100 %**, **Gráficos de fondo** activado y **Encabezados y pies de página** desactivado.
3. Guárdalo como `docs/documento-de-diseno.pdf`.

## Cómo verificarlo

```bash
pdfinfo docs/documento-de-diseno.pdf | grep Pages    # Pages: 3
pdffonts docs/documento-de-diseno.pdf                # Fraunces y Atkinson Hyperlegible Next, emb yes
```

Revisa también cada página: nada debe quedar cortado en el borde inferior y los diagramas y las capturas se tienen que leer.

## Por qué no se exporta con un comando

El plan exportaba el PDF con Brave sin interfaz, pero en el entorno del agente Brave no generó ni siquiera una página de prueba (2026-12-01), dentro y fuera del sandbox. Firefox sin interfaz tampoco abrió por las restricciones de snap. Por eso el PDF se exporta desde el navegador del autor.
