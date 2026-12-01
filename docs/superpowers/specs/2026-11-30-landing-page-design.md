# Diseño corto: portada de CeroSobra (APP-09)

- **Fecha:** 2026-11-30 (J7). Tarea nueva APP-09 (P3), pedida por el autor antes de APP-04.
- **Cómo se hizo:** brainstorming con IA (Claude Code), con mockups en el navegador elegidos por el autor.

## Intención

La portada actual (`/`) tiene solo el nombre, un párrafo y "Crear cuenta", y al autor le parece aburrida. La nueva portada es para **cualquier persona** que llega a la app sin sesión. Tiene dos objetivos: que dé ganas de crear una cuenta y que deje **instrucciones mínimas de uso**.

## Objetivos, no objetivos y antiobjetivos

- **Objetivos:** mostrar qué hace la app con su propia interfaz, explicar el uso en 4 pasos y llevar a "Crear cuenta".
- **No objetivos:** fotos o ilustraciones externas, demo interactiva y nuevas rutas o cambios en el resto de la app.
- **Antiobjetivos:** una portada con mucho texto, que parezca una plantilla genérica o que muestre precios, ofertas o calorías.

## Restricciones

- Solo la ve quien no tiene sesión. `web/app/page.tsx` sigue redirigiendo al dueño a su semana.
- Lleva un solo botón principal: **Crear cuenta**. "Iniciar sesión" es un enlace.
- Usa solo los tokens, íconos y tipografía de `DESIGN.md`. Funciona en tema claro y oscuro, con contraste AA, y se ve bien desde 360 px.
- Los textos salen de `docs/diseno/textos-interfaz.md` §0. Las reglas nuevas se agregan a `DESIGN.md` antes de escribir el código.

## Enfoques considerados

| Enfoque | Qué es | Por qué sí o no |
|---|---|---|
| **A. Portada + pasos** ✅ | Promesa con piezas de la app, 4 pasos y un cierre con la semana en marcha | Atrae y deja instrucciones; sale en una tarde |
| B. Semana de ejemplo para tocar | Mini demo: tocas una comida y se marcan sus productos | Llamativa, pero las instrucciones quedan en una línea y cuesta más |
| C. Una sola pantalla | La portada actual con 3 tarjetas de pasos | Rápida, pero sigue siendo sobria |

Para reemplazar texto con algo visual se consideraron fotos de stock (A1 y A2), que el autor descartó porque no le convencían las imágenes reales; una ilustración de línea, que se descartó por genérica y porque no muestra la app; recortes de la app pegados; e íconos grandes en bloques de color. **El autor eligió A con una mezcla de recortes (arriba y en el cierre) e íconos grandes (en los pasos).**

## Diseño

1. **Portada:** a la izquierda, el título **"Que nada de lo que compres quede sin usar"** (elegido por el autor) en `display`, la ayuda actual de §0, **Crear cuenta** y "Ya tengo cuenta: Iniciar sesión". A la derecha, tres "recortes" de la app como tarjetas en superficie hoja, girados entre −3° y 2°, con una cinta en mostaza suave:
   - el martes del menú (almuerzo y cena);
   - la fila "Pechuga de pollo · 1 kg" con dos etiquetas de destino;
   - "15 productos listos para tu carrito en Jumbo".
2. **Pasos, sin encabezado** (el autor quitó "Así funciona"): 4 columnas, cada una con un ícono Lucide de 28 px sobre un bloque de 56 px con radio lg, la marca "Paso N" y una frase:
   1. Cuéntanos quién come en casa (`Users`, sobre brote)
   2. La IA arma tu menú (`CookingPot`, sobre mostaza suave)
   3. Revisa la lista con destinos (`ShoppingBasket`, sobre brote)
   4. Abre tu carrito en Jumbo (`ExternalLink`, sobre harina)
3. **Cierre:** un recorte ("Miércoles · Almuerzo · Comí afuera → Lentejas pasan al jueves") junto a "Si cambian los planes, nada se pierde" y una línea sobre "Comí afuera" y el enlace compartido.

Mockup de referencia: `.superpowers/brainstorm/.../landing-v2.html` (local, no se versiona).

## Lo que decide quien construye (decisiones del agente)

- **En celular:** todo va en una columna. Los recortes van bajo el botón, con menos giro, y los pasos quedan en una grilla de 2 × 2.
- **Los recortes son decoración:** se marcan con `aria-hidden`, salvo un texto equivalente para lectores de pantalla, y no tienen movimiento (`DESIGN.md` §5).
- **Sombra:** los recortes usan `shadow-float` para que se vean "sobre la mesa". Es una excepción que se anota en `DESIGN.md`, porque hoy esa sombra es solo para elementos que flotan.
- **Textos y componente:** los textos exactos de los recortes y del cierre se agregan a `textos-interfaz.md` §0, y la portada se arma como componente en `web/components/` para mantener corto `page.tsx`.
- **Rama y registro:** el trabajo va en la rama `feat/landing-page`, con PR hacia `dev`. APP-09 se registra en `CHECKLIST.md`, `PLANIFICACION.md` y Linear con `revision-planificacion`.
