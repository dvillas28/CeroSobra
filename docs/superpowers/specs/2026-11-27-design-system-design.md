# Diseño corto: sistema de diseño `DESIGN.md` v1 (DIS-05)

- **Fecha:** 2026-11-27
- **Issue:** DAN-22 (DIS-05), proyecto P3 IIC103G.

## Intención

Dejar escrito el sistema visual de la app antes del focus group, para tres fines: cumplir la etapa "sistema de diseño" del proceso de diseño visible (Entregable 2), permitir que APP-01 parta mañana (J5) con el aspecto final, y darle al agente la guía que `AGENTS.md` ya le indica seguir ("`shadcn` y `frontend-design`, siguiendo `DESIGN.md`"). Lo que salga del focus group se ajusta con FG-04 en J7.

## Objetivos, no objetivos y antiobjetivos

- **Objetivos:** un `DESIGN.md` en la raíz con tokens de color, tipografía, radio, espaciado, íconos y reglas por componente, más un bloque CSS listo para el `globals.css` de shadcn.
- **No objetivos:** mostrar el sistema en el focus group (decisión del autor: el focus group usa el prototipo en baja fidelidad, que no cambia), maquetas en alta fidelidad, instalar Next.js o shadcn (es APP-01) y completar los TODO de `AGENTS.md` que dependen del proyecto.
- **Antiobjetivos:** que la app parezca una app de dietas o de ofertas (moodboard, contraejemplo 8): nada de calorías, macros, precios ni colores de promoción. Que algún texto no alcance contraste AA.

## Restricciones

- Sale del moodboard (`docs/MOODBOARD.md`): papel `#FAF7F0`, tinta `#1F2A24`, hierba `#3E7C59`, mostaza `#D9A62E`, tomate `#C8553D`; Fraunces para títulos y Atkinson Hyperlegible para el texto. La regla de "un acento y una tipografía" de la clase M20 era un ejemplo, no una exigencia (aclaración del autor).
- Respeta la estructura de pantallas de los wireframes (`docs/diseno/wireframes/`) y los textos de `docs/diseno/textos-interfaz.md`.
- Stack de `AGENTS.md`: Next.js y shadcn.

## Enfoques

| Enfoque | A favor | En contra |
|---|---|---|
| **A. `DESIGN.md` escrito con `frontend-design`, con el bloque CSS para shadcn al final** (elegido) | Los colores y la tipografía ya vienen del moodboard; APP-01 copia el bloque y parte con el aspecto final; no pide pasos al autor | No deja un código `--preset` de shadcn/create como evidencia |
| B. Elegir primero un preset en shadcn/create y escribir `DESIGN.md` en torno a él | Repite el proceso de la clase | Toma tiempo del autor y los colores del preset se reemplazarían igual |

El autor eligió **A**.

## Diseño

- **Archivo:** `DESIGN.md` en la raíz, en español.
- **Contenido:**
  1. Principios (de la promesa del moodboard: cada producto tiene destino; la semana se ve de un vistazo; una sola acción principal por pantalla).
  2. Color: cada token con su valor, su uso y su contraste medido. Mapeo a las variables de shadcn (`--background`, `--foreground`, `--primary`, `--secondary`, `--accent`, `--muted`, `--destructive`, `--border`, `--ring`, etc.) más tokens propios para los estados (destino, ingrediente, pendiente, por vencer).
  3. Tipografía: familias, escala y pesos, cargadas con `next/font/google`.
  4. Radio, espaciado, sombras e íconos (Lucide).
  5. Componentes: botón principal y secundario, tarjeta de comida, fila de producto con destino y "Ya lo tengo", etiquetas de estado, avisos (incluido "Revisa tu carrito…"), indicador de pasos Menú → Lista → Carrito y diferencias entre computador y celular.
  6. Qué no se hace.
  7. Bloque CSS para `globals.css` (tema claro).
- **Decisiones del agente:**
  - Mostaza sobre papel mide 2,08:1, así que solo se usa como relleno de etiquetas (con texto tinta, 6,67:1), nunca como color de texto.
  - Tomate sobre papel mide 4,07:1 (no alcanza AA en texto normal). Se mantiene `#C8553D` para rellenos y bordes y se define un tono más oscuro para texto.
  - Hierba sobre papel mide 4,64:1 y papel sobre hierba también: sirve para el botón principal y para el texto del destino.
  - Solo tema claro en la v1 (el moodboard es "papel de cuaderno"); el modo oscuro queda fuera.
- **Al cerrar:** registrar la entrada en `docs/evidencia-ia.md`, marcar DIS-05 en `CHECKLIST.md`, quitar el TODO de "Reglas de diseño" en `AGENTS.md` con un puntero a `DESIGN.md`, y sincronizar Linear con `revision-planificacion`.

## Lo que queda al constructor

Los valores exactos de la escala tipográfica y del espaciado, y el tono oscuro de tomate, siempre que cumplan AA.
