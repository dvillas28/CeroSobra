# APP-06 · Modo oscuro (diseño corto)

- **Fecha:** 2026-11-30. Aprobado por el autor.
- **Tarea:** APP-06 (Linear DAN-42), P3. Rama `feat/dark-mode-support`, sale de `dev` y vuelve a `dev` por Pull Request.

## Intención

Agregar un tema oscuro a CeroSobra. Es un gusto del autor y no lo pide la entrega: tiene que verse cuidado, pero no puede romper nada del tema claro ni de las reglas de `DESIGN.md`.

**Decisión del autor:** se deja sin efecto la línea "Solo tema claro en la v1" (`DESIGN.md` §2, decisión del 2026-11-28 en `PLANIFICACION.md`).

## Metas y límites

- **Metas:** una paleta oscura con contraste AA medido y escrita en `DESIGN.md` antes de usarla, y un selector con tres opciones (Sistema, Claro y Oscuro) que se ve en todas las pantallas con navegación.
- **No metas:** cambiar la paleta clara, rediseñar componentes o hacer otro favicon.
- **Sería un fracaso aunque funcione si:**
  - la página se ve en claro un instante antes de pasar a oscuro;
  - algún texto queda bajo AA;
  - mostaza o tomate aparecen como texto;
  - la lista impresa sale con fondo oscuro.

## Enfoques

**Cómo se elige el tema:**

| Enfoque | Qué es | Por qué |
|---|---|---|
| A. Solo seguir al sistema | Sin botón | No permite usar la app en oscuro con el sistema en claro |
| **B. Sistema por defecto y selector en la navegación** ✅ | Sistema / Claro / Oscuro en la barra lateral y en la barra superior del celular | Siempre a mano para cambiar y comparar (elegido por el autor) |
| C. Selector en Ajustes del hogar | Igual que B, pero en Ajustes | Ajustes es del hogar, no de la pantalla, y el selector queda un paso más lejos |

**Cómo se construye:**

| Enfoque | Qué es | Por qué |
|---|---|---|
| **1. `next-themes`** ✅ | Clase `dark` en `<html>`, guarda la elección en el navegador, sigue al sistema y evita el destello en claro | Es la forma estándar con shadcn y agrega poco código (elegido por el autor) |
| 2. Cookie leída en el servidor | El servidor pinta el tema correcto desde el inicio | Leer cookies en el `layout` raíz vuelve dinámicas todas las páginas, y "Sistema" igual necesita un script en el navegador |
| 3. Script en línea propio | Copiar a mano lo que hace `next-themes` | Más riesgo (destello, avisos de hidratación) sin ganar nada |

**Paleta:** el autor eligió **A · Tinta de noche** frente a B (café cálido) y C (gris carbón), comparadas en el navegador.

## Paleta oscura (Tinta de noche)

Mantiene los nombres de los tokens. Solo cambia su valor dentro de `.dark`.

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

En oscuro, la columna "tomate oscuro" pasa a ser un tomate claro, pero se sigue llamando igual en el código y cumple el mismo rol.

### Contraste medido (WCAG 2.1)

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

Mostaza (7,88) y tomate superan 4,5:1 sobre el fondo oscuro, pero **siguen sin usarse como texto**, para que la regla sea la misma en los dos temas.

## Lo que ya quedó decidido

- **Tokens:** `web/app/globals.css` agrega un bloque `.dark { … }` con la tabla de arriba. La variante `dark` de Tailwind se declara con `@custom-variant dark (&:is(.dark *));` si `shadcn/tailwind.css` todavía no la trae.
- **Proveedor:** `next-themes` en `web/app/layout.tsx`, con `attribute="class"`, `defaultTheme="system"`, `enableSystem` y `disableTransitionOnChange`. `<html>` lleva `suppressHydrationWarning`. Así el tema también se aplica en las pantallas sin navegación (portada, cuenta y primer uso).
- **Impresión:** la lista impresa sale siempre en claro. El bloque `.dark` se escribe dentro de `@media screen`.
- **`DESIGN.md`:**
  - §2 cambia "Solo tema claro en la v1" por la existencia de los dos temas.
  - Se agrega §2.5 "Tema oscuro" con la paleta y el contraste de este documento.
  - §6.9 suma el selector.
  - §8 suma el bloque `.dark`.
- **Textos (`docs/diseno/textos-interfaz.md`, sección Navegación):** "Tema", "Sistema", "Claro" y "Oscuro". El selector del celular se anuncia como "Cambiar tema".
- **Pruebas:** se anota en `docs/PRUEBAS.md`:
  - los tres modos;
  - que no haya destello al recargar en oscuro;
  - que el sistema en oscuro con la opción "Sistema" muestre la app en oscuro;
  - que la impresión de la lista salga en claro;
  - que cada pantalla existente se vea bien, en computador y en celular.

## Decisiones del agente (para revisar)

- **Selector en computador:** un grupo de tres botones de ícono (`Monitor`, `Sun` y `Moon` de `lucide-react`) con la etiqueta "Tema", en la barra lateral sobre "Cerrar sesión". Cada botón tiene nombre accesible y la opción activa usa el estilo del enlace actual (fondo brote, texto hierba oscura).
- **Selector en celular:** un solo botón de ícono de 44 px en la barra superior, entre el nombre y "Cerrar sesión". Abre un menú con las tres opciones. En celular no caben tres botones más "Cerrar sesión" en 360 px.
- **Sombra en oscuro:** la sombra de los elementos que flotan pasa a `0 8px 24px rgb(0 0 0 / 0.4)`, porque la sombra tinta no se ve sobre fondo oscuro.
- **Antes de montar:** el selector no muestra la opción activa hasta montarse en el navegador, para evitar el aviso de hidratación de `next-themes`.

## Lo que queda para quien construye

- Los componentes de shadcn para el grupo de botones y el menú (por ejemplo `toggle-group` y `dropdown-menu`, estilo `base-nova`).
- Revisar las clases `dark:` que traen los componentes de shadcn (hoy solo `field.tsx`) contra la paleta.
- Si una pantalla tiene un color que no responde al tema, corregirlo con tokens, nunca con hex.
