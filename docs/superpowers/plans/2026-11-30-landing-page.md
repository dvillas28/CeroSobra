# Portada de CeroSobra (APP-09) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar la portada de `/` (solo para quien no tiene sesión) por una portada con recortes de la app, 4 pasos con íconos grandes y un cierre sobre "Comí afuera".

**Architecture:** Primero se agregan las reglas a `DESIGN.md` y los textos a `textos-interfaz.md`. Después se crean dos componentes de servidor sin estado en `web/components/landing/`: `PaperCutout`, la tarjeta girada con cinta, y `LandingPage`, las tres secciones. `web/app/page.tsx` conserva la redirección del dueño y muestra `<LandingPage />`. No hay datos, Server Actions ni JavaScript de cliente.

**Tech Stack:** Next.js 16 (App Router, Server Components), Tailwind v4 con los tokens de `web/app/globals.css`, `lucide-react` y los componentes existentes `BrandMark`, `DestinationTags` y `buttonVariants`.

**Spec:** [`docs/superpowers/specs/2026-11-30-landing-page-design.md`](../specs/2026-11-30-landing-page-design.md)

## Global Constraints

- Hay un solo botón principal: **Crear cuenta** (`buttonVariants()`, que va a `/sign-up`). "Iniciar sesión" es un enlace en hierba oscura subrayado que va a `/sign-in`.
- Los colores se usan solo con tokens (`bg-card`, `bg-destino-soft`, `bg-ingrediente-soft`, `bg-muted`, `text-destino`, `text-muted-foreground`, `shadow-float`…), nunca con valores hex en un componente. Mostaza (`ingrediente`) y tomate nunca van como texto.
- Sin fotos, precios, ofertas ni calorías. No se usan mayúsculas sostenidas ("Paso 1", no "PASO 1"), ni flechas "→" en el texto, ni degradados.
- Los textos salen exactos de `docs/diseno/textos-interfaz.md` §0 (Task 1) y tratan de "tú" a la persona.
- Debe verse bien en tema claro y oscuro, desde 360 px, sin scroll horizontal y con contraste AA.
- Movimiento: ninguno. Los recortes son estáticos (`DESIGN.md` §5).
- Un usuario con sesión sigue yendo directo a su ruta (`nextOwnerRoute`): la portada no cambia ese comportamiento.
- Commits en inglés con conventional commits, en la rama `feat/landing-page`, siguiendo la skill `autocommitear`. Sin push sin autorización.

## Review Focus

1. **Celular de 360 px:** los recortes girados no deben salirse del ancho ni provocar scroll horizontal, y las etiquetas de destino deben pasar a otra línea. Se prueba en el caso 2 de la Task 3.
2. **Tema oscuro:** la cinta (`ingrediente-soft`), los bloques de íconos y la sombra tienen que seguir distinguiéndose sobre el fondo oscuro. Se prueba en el caso 3 de la Task 3.
3. **Lector de pantalla:** los recortes son decorativos (`aria-hidden`), así que debe existir un texto equivalente oculto y los encabezados deben seguir el orden h1 → h2 sin saltos. Se prueba en el caso 4 de la Task 3.
4. **Persona con sesión que abre `/`:** debe seguir yendo a su semana o al primer uso, sin ver la portada. Se prueba en el caso 5 de la Task 3.
5. **Etiquetas de destino del ejemplo:** las fechas fijas deben producir "Mar almuerzo" y "Jue cena" con `slotLabel`, sin depender del día de hoy. Lo fija la prueba de la Task 2.

---

### Task 1: Reglas de la portada en `DESIGN.md` y textos en `textos-interfaz.md`

**Files:**
- Modify: `DESIGN.md` (nueva §6.11 "Portada", después de §6.10; nota en "Sombras y bordes" de §4 y en §6.10)
- Modify: `docs/diseno/textos-interfaz.md` (§0, filas de **Portada**)

**Interfaces:**
- Produces: los textos exactos que usa la Task 2 y la regla visual de los recortes.

- [ ] **Step 1: Agregar §6.11 Portada a `DESIGN.md`** (agregado en APP-09), con estas reglas:
  - **Ancho y estructura:** ancho máximo de 1120 px. Arriba van `BrandMark` + "CeroSobra" y después tres secciones separadas por 48 px y una línea de 1 px en borde.
    - *Portada:* 2 columnas desde `md`, con el texto a la izquierda y los recortes a la derecha. En celular va en 1 columna, con los recortes bajo los botones.
    - *Pasos:* 4 columnas desde `lg` y 2 × 2 por debajo.
    - *Cierre:* 2 columnas desde `md`, con el recorte a la izquierda.
  - **Título:** el h1 usa `display`, y los h2 del cierre y el texto oculto usan `title`.
  - **Recorte:** superficie hoja (`bg-card`), borde de 1 px, radio lg, padding de 16 px, `shadow-float` y un giro fijo de −3°, 2° o −1° (en celular, la mitad). Lleva una cinta de 44 × 14 px en mostaza suave (`ingrediente-soft`) centrada sobre el borde superior. Los recortes se superponen 12 px y alternan su alineación (inicio y final). Son decorativos: llevan `aria-hidden` y un texto equivalente con `sr-only`.
  - **Bloque de paso:** cuadrado de 56 px, radio lg, con un ícono de 28 px y trazo de 1,75:
    - `Users` sobre `destino-soft` en `destino`;
    - `CookingPot` sobre `ingrediente-soft` en `foreground`;
    - `ShoppingBasket` sobre `destino-soft` en `destino`;
    - `ExternalLink` sobre `muted` en `foreground`.

    Arriba de la frase va "Paso N" en `small` 700 gris hoja, y la frase en `body` 700.
- [ ] **Step 2: Anotar las dos excepciones.** En "Sombras y bordes", agregar: "Excepción: los recortes de la portada (§6.11) llevan `shadow-float` para verse sobre la mesa". En §6.10, cambiar "Sin ilustraciones decorativas en la v1" por "Sin ilustraciones decorativas; la portada (§6.11) usa recortes de la propia interfaz, no ilustraciones".
- [ ] **Step 3: Reemplazar las filas de Portada en `textos-interfaz.md` §0** por estas:

| Elemento | Texto |
|---|---|
| **Portada** · Título | Que nada de lo que compres quede sin usar |
| Ayuda | Arma el menú de tu semana y compra solo lo que necesita. Cada producto de la lista sabe para qué comida es. |
| Botones | **Crear cuenta** · Ya tengo cuenta: **Iniciar sesión** |
| Recorte 1 | Martes · Almuerzo: Cazuela de pollo · Cena: Tortilla de acelga |
| Recorte 2 | Pechuga de pollo · 1 kg, con las etiquetas "Mar almuerzo" y "Jue cena" |
| Recorte 3 | 15 productos listos para tu carrito en Jumbo |
| Texto para lectores de pantalla | Ejemplo: el menú del martes, la pechuga de pollo que se compra para el almuerzo del martes y la cena del jueves, y 15 productos listos para tu carrito en Jumbo. |
| Pasos | Paso 1 · Cuéntanos quién come en casa — Paso 2 · La IA arma tu menú — Paso 3 · Revisa la lista con destinos — Paso 4 · Abre tu carrito en Jumbo |
| Título de los pasos (solo para lectores de pantalla) | Cómo se usa |
| Recorte del cierre | Miércoles · Almuerzo · Comí afuera. Las lentejas pasan al jueves. |
| Cierre · Título | Si cambian los planes, nada se pierde |
| Cierre · Texto | Marca "Comí afuera" y el plato se corre a otro día. Comparte la semana con tu casa con un enlace. |

- [ ] **Step 4: Commit**

```bash
git add DESIGN.md docs/diseno/textos-interfaz.md
git commit -m "docs(design): add landing page rules and copy"
```

### Task 2: Componentes de la portada

**Files:**
- Create: `web/components/landing/paper-cutout.tsx`
- Create: `web/components/landing/landing-page.tsx`
- Create: `web/lib/landing.ts` (datos fijos del ejemplo)
- Test: `web/lib/landing.test.ts`
- Modify: `web/app/page.tsx` (cambiar el `<main>` actual por `<LandingPage />`; la redirección del dueño queda igual)

**Interfaces:**
- Consumes: `BrandMark` (`@/components/brand-mark`), `DestinationTags({ slots: Slot[] })` (`@/components/destination-tag`), `buttonVariants()` (`@/components/ui/button`), `slotLabel(slot: Slot): string` y `Slot` (`@/lib/format`, `@/lib/types`).
- Produces:
  - `SAMPLE_CHICKEN_SLOTS: Slot[]` en `web/lib/landing.ts`, igual a `[{ date: "2026-12-01", meal: "lunch" }, { date: "2026-12-03", meal: "dinner" }]`.
  - `PaperCutout({ tilt, align, className, children }: { tilt: "left" | "right" | "slight"; align?: "start" | "end"; className?: string; children: React.ReactNode })`, donde `left` gira −3°, `right` gira 2° y `slight` gira −1°, y en celular gira la mitad.
  - `LandingPage(): JSX.Element`.

- [ ] **Step 1: Escribir la prueba que falla** en `web/lib/landing.test.ts`:

```ts
import { describe, expect, it } from "vitest"

import { slotLabel } from "@/lib/format"
import { SAMPLE_CHICKEN_SLOTS } from "@/lib/landing"

describe("SAMPLE_CHICKEN_SLOTS", () => {
  it("labels the landing example as Tuesday lunch and Thursday dinner", () => {
    expect(SAMPLE_CHICKEN_SLOTS.map(slotLabel)).toEqual(["Mar almuerzo", "Jue cena"])
  })
})
```

- [ ] **Step 2: Correr la prueba y comprobar que falla**

Run: `cd web && npx vitest run lib/landing.test.ts`
Expected: FAIL, porque no se puede resolver `@/lib/landing`.

- [ ] **Step 3: Crear `web/lib/landing.ts`** con `SAMPLE_CHICKEN_SLOTS` y un comentario que diga que son fechas fijas solo para el ejemplo de la portada.
- [ ] **Step 4: Correr la prueba y comprobar que pasa**

Run: `cd web && npx vitest run lib/landing.test.ts`
Expected: PASS (1 test).

- [ ] **Step 5: Crear `PaperCutout`** según `DESIGN.md` §6.11. La cinta es un `span` absoluto (`bg-ingrediente-soft`, `rounded-xs`, `-top-[7px]`, centrado), y el giro se hace con clases `rotate-*` de Tailwind, con valor de celular y de `md`. `align` se traduce a `self-start` o `self-end`. No lleva `aria-hidden` propio: lo pone el contenedor.
- [ ] **Step 6: Crear `LandingPage`** con los textos exactos de la Task 1:
  - **Encabezado:** `BrandMark` + "CeroSobra" (`font-display`, peso 600).
  - **`<section>` de portada:**
    - el `h1` en `text-display`, la ayuda en `text-body-lg text-muted-foreground max-w-[65ch]`, el botón y el enlace (el mismo marcado que hoy en `page.tsx`);
    - un `<div aria-hidden className="flex flex-col">` con los 3 `PaperCutout`, con `-mt-3` entre ellos y alineación inicio, final e inicio. El recorte 1 lleva "Martes" en `text-dish` y, como etiquetas de comida, "Almuerzo" y "Cena" en `text-sm font-bold text-muted-foreground`. El recorte 2 lleva el nombre en 700 y `<DestinationTags slots={SAMPLE_CHICKEN_SLOTS} />`. El recorte 3 lleva "15 productos" en 700 y el resto en texto normal;
    - el texto equivalente en un `<p className="sr-only">`.
  - **`<section aria-labelledby>` de pasos:** un `h2` `sr-only` "Cómo se usa" y una `<ol>` de 4 `<li>` con el bloque de ícono (`aria-hidden`), "Paso N" y la frase.
  - **`<section>` de cierre:** un recorte `aria-hidden` con `CalendarClock` en `text-pendiente-foreground`, "Miércoles · Almuerzo" en gris hoja, "Comí afuera" en 700 y "Las lentejas pasan al jueves.", junto al `h2` en `text-title` y el texto de cierre en `text-muted-foreground`.
  - **Contenedor:** `<main className="mx-auto w-full max-w-[1120px] px-4 py-8 md:px-8 md:py-12">`, con un `overflow-x-clip` en las secciones que tienen recortes para que el giro nunca agregue scroll horizontal.
- [ ] **Step 7: Usar `LandingPage` en `web/app/page.tsx`**, sin tocar el bloque `if (await getSession()) { … redirect(…) }`.
- [ ] **Step 8: Verificar**

Run: `cd web && npm run lint && npm run typecheck && npm run test && npm run build`
Expected: sin errores; la cantidad de pruebas sube en 1.

- [ ] **Step 9: Commit**

```bash
git add web/lib/landing.ts web/lib/landing.test.ts web/components/landing web/app/page.tsx
git commit -m "feat(web): add landing page with app cutouts and steps"
```

### Task 3: Prueba en el navegador, registro y cierre

**Files:**
- Modify: `docs/PRUEBAS.md` (nueva sección `## 2026-11-30 · Portada (APP-09)`, con el mismo formato de tabla que APP-05)
- Modify: `CHECKLIST.md` (APP-09 a ✅ con evidencia y fecha) y `PLANIFICACION.md` (J7: "APP-09 (no prevista) ✅ — portada, PR #N"), y sincronizar DAN-45 con `revision-planificacion`

**Interfaces:**
- Consumes: la portada de la Task 2 en `npm run dev` (`http://localhost:3000`).

- [ ] **Step 1: Probar en el navegador sin sesión** (ventana privada) y anotar cada caso en `docs/PRUEBAS.md`:

| # | Caso | Pasos | Resultado esperado |
|---|---|---|---|
| 1 | Computador, tema claro | Abrir `/` a 1280 px | Portada en 2 columnas, 3 recortes girados con cinta, 4 pasos en fila y cierre; un solo botón en hierba |
| 2 | Celular | Ancho de 360 px y de 390 px | 1 columna, recortes bajo los botones, pasos en 2 × 2, sin scroll horizontal (`document.documentElement.scrollWidth === innerWidth`) |
| 3 | Tema oscuro | Sistema en oscuro | Cinta, bloques de íconos, etiquetas y sombra visibles; texto legible |
| 4 | Accesibilidad | Árbol de accesibilidad o `preview_snapshot` | Un h1, h2 "Cómo se usa" y h2 del cierre; los recortes no se anuncian y el texto equivalente sí; "Crear cuenta" y "Iniciar sesión" se alcanzan con Tab y el foco es visible |
| 5 | Con sesión | Abrir `/` con la cuenta de prueba | Redirige a la semana o al primer uso, sin mostrar la portada |
| 6 | Enlaces | Clic en "Crear cuenta" e "Iniciar sesión" | Llevan a `/sign-up` y `/sign-in` |

- [ ] **Step 2: Corregir lo que falle**, volver a correr `npm run lint && npm run build` y anotar el resultado obtenido de cada caso.
- [ ] **Step 3: Mostrar la portada al autor** (capturas en claro, oscuro y celular) y aplicar su revisión antes del PR.
- [ ] **Step 4: Commit** de `docs/PRUEBAS.md` con `docs(testing): record landing page browser tests`.
- [ ] **Step 5: Push y PR hacia `dev`, solo con autorización del autor.** Título: `feat(web): add landing page`. Después del merge (squash), cerrar APP-09 en `CHECKLIST.md`, `PLANIFICACION.md` y DAN-45 con `revision-planificacion`.
