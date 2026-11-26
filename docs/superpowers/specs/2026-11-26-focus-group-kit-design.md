# Diseño: kit del focus group (FG-02) y textos de interfaz (DIS-07)

- **Fecha:** 2026-11-26 (J3).
- **Tareas:** FG-02 · Preparar propuesta y prototipo; DIS-07 · Textos de interfaz.
- **Tamaño:** cambio pequeño (solo documentos y textos del prototipo, sin código de la app).

## Intención

Llegar al focus group del domingo 29 de noviembre con una propuesta concreta y un prototipo que ya use los textos reales, para que el grupo opine sobre la idea mientras todavía se puede cambiar (enunciado, sección 2.3).

## Decisiones del autor

- **Sesión presencial.**
- **Sin caras en cámara.** La cámara va detrás o al costado del grupo, apuntando a la pantalla y a las manos. El enunciado pide que *"deben verse o escucharse con claridad las personas participantes y lo que se les muestra"*, así que basta con que se escuchen las voces y se vea el prototipo.
- **3 participantes.** El autor acepta perder los 6 puntos de "≥5 personas", que no tienen nota parcial, y compensarlos con los bonus. Si a última hora se suman 2 personas, el material sirve igual.
- **Los participantes navegan el artefacto de Claude en su celular.** Todos tienen cuenta de claude.ai.

## Enfoques

| Enfoque | Qué es | Resultado |
|---|---|---|
| **A. Kit en documentos + prototipo en el computador** | Propuesta, pauta, consentimiento y checklist en `docs/focus-group/`; textos aplicados al prototipo | ✅ Elegido: cubre lo que pide la rúbrica sin trabajo extra |
| B. A + presentación de 3 o 4 diapositivas | Una presentación para abrir la sesión | Descartado: trabajo extra que no suma puntos |

## Qué se construye

### FG-02 · `docs/focus-group/`

1. **`propuesta.md`:** una página que el autor lee al comienzo de la sesión. Explica el problema, para quién es la app, qué hace (menú → lista con destino → carrito en Jumbo → seguimiento durante la semana), qué no hace (precios, stock, pagar) y qué decisiones de diseño le generan dudas.
2. **`pauta.md`:** la pauta de una sesión de 30 a 40 minutos, en tres bloques:
   1. Recorrido guiado en el computador, que se graba completo y del que sale el extracto de 7 minutos.
   2. Unos 5 minutos de exploración libre en el celular con la versión celular del artefacto.
   3. Cierre.

   En vez de un guion, la pauta tiene temas con preguntas abiertas que salen de `SPEC.md §9` y del README de los wireframes. Cada tema dice qué pantalla mostrar, e incluye recordatorios para escuchar y no defender la idea.
3. **`consentimiento.md`:** el texto que el autor lee en voz alta al inicio de la grabación. Avisa que se graba, que el equipo docente verá el video, que no se mostrarán caras ni se usarán nombres, y pide el acuerdo de cada persona en voz alta.
4. **`grabacion.md`:** la checklist de grabación: posición de la cámara, audio de respaldo al centro de la mesa, prueba de grabación de 1 minuto antes de empezar, cómo cortar el extracto de 7 minutos como máximo y en qué formato de archivo se entrega.
5. **`mensaje-participantes.md`:** el mensaje para enviar antes del domingo, con fecha, lugar, el enlace al artefacto, el aviso de que se grabará el audio y la pantalla, y la indicación de llegar con la sesión de claude.ai iniciada.

### DIS-07 · `docs/diseno/textos-interfaz.md`

- Un inventario de los textos de la interfaz por pantalla: botones, títulos, ayudas, estados vacíos, mensajes de error y avisos. Incluye el aviso obligatorio "Revisa tu carrito: Jumbo puede omitir productos no disponibles".
- Todos los textos cumplen las reglas de `AGENTS.md`: español de Chile, tratan de "tú", cada botón nombra su acción y cada error dice qué falta y cómo seguir.
- Incluye los errores de los casos borde de `SPEC.md §7`, aunque no tengan pantalla en el prototipo.
- Se aplican a `docs/diseno/wireframes/index.html` y se vuelve a publicar el artefacto en la misma URL, para que los participantes vean los textos reales. También se actualizan las capturas de las pantallas que cambien.

## Fuera de alcance

- Cambiar `SPEC.md`: los cambios se hacen después del focus group, en FG-04.
- El sistema de diseño (`DESIGN.md`), que se hace después del focus group, en DIS-05.
- Una presentación de diapositivas.

## Queda al constructor

- Las palabras exactas de cada texto, siempre que respeten las reglas de `AGENTS.md`.
- Los nombres de los temas de la pauta y su orden.
- El formato del inventario de textos (tabla por pantalla).

## Al cerrar

- Anotar en `CHECKLIST.md` la evidencia de FG-02 y DIS-07.
- Registrar en `PLANIFICACION.md` (con `revision-planificacion`) la decisión de hacer el focus group con 3 personas y el riesgo asociado.
- Agregar una entrada en `docs/evidencia-ia.md`.
- La prueba de grabación (con el equipo real) y la logística (hora y lugar) quedan a cargo del autor.
