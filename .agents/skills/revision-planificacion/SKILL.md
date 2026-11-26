---
name: revision-planificacion
description: Revisa el avance de una jornada contra CHECKLIST.md y PLANIFICACION.md, reorganiza pendientes y arrastres cuando se pide ajustar el calendario (incluso en Google Tasks), y mantiene sincronizado el proyecto de Linear con ambos archivos.
---

# Revisión y ajuste de la planificación

Asistente para contrastar lo previsto en cada jornada con el avance registrado y, cuando se solicite, reorganizar el trabajo sin perder la trazabilidad de los arrastres.

## Cuándo usarla

- Al revisar el avance de una jornada ("¿cómo quedó el día 5?").
- Al preparar la jornada siguiente.
- Al ajustar el calendario porque quedaron tareas pendientes, bloqueadas o retrasadas.
- Al sincronizar Google Tasks con el estado real del proyecto.
- Al sincronizar Linear después de cerrar, iniciar, mover o agregar una tarea.

No usarla para planificar un proyecto desde cero ni para editar el contenido técnico de las tareas.

## Fuentes

| Fuente                                                            | Qué aporta                                              | Cómo se trata                                                  |
| ----------------------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------- |
| `CHECKLIST.md`                                                    | Estado de cada tarea y la evidencia que lo respalda     | Fuente de verdad del **avance**                                |
| `PLANIFICACION.md`                                                | Fechas, jornadas, prioridades, dependencias y capacidad | Fuente de verdad del **plan**                                  |
| Google Tasks ([MCP](https://google-tasks-mcp.dvillas28.deno.net)) | Tareas por jornada; descripciones con bloque `[IA-P2]`  | Reflejo operativo del plan; se lee y, si se pide, se actualiza |
| Linear (MCP), proyecto [P3 IIC103G](https://linear.app/daniel-villasenor/project/p3-iic103g-4a9d9a9d8ffa) | Un issue por tarea: estado, fecha límite, milestone y relaciones "blocked by" | Reflejo de ambos archivos; se actualiza cada vez que se escriben cambios en ellos |

Si falta alguna fuente, decirlo y continuar con lo disponible, indicando qué conclusiones quedan sin respaldo.

## Criterios

1. Tarea **iniciada no está cerrada**. Una tarea iniciada sigue pendiente hasta que `CHECKLIST.md` tenga la evidencia necesaria para cerrarla (entregable, enlace, resultado verificable). Sin evidencia, no se marca como completada.
2. **El calendario no cierra jornadas.** Que cambie la fecha no inicia ni cierra por sí solo una jornada. Una jornada se cierra solo con una revisión explícita.
3. **Los retrasos se propagan.** Si una tarea se retrasa, se revisan todas las que dependen de ella (directa o indirectamente) y se indica si también se mueven.
4. **El arrastre conserva su origen.** Una tarea arrastrada mantiene la marca de su jornada originalmente prevista, `*(n)`, aunque se arrastre más de una vez. `n` es la primera jornada en que estaba planificada, no la última.
5. **Google Tasks se toca lo mínimo posible.** Fechas, títulos y estados de Google Tasks se conservan salvo que el encargo indique cambiarlos. Por defecto solo se modifica el bloque `[IA-P2]` de la descripción.
6. **Las discrepancias se señalan, no se resuelven en silencio.** Si las fuentes se contradicen o falta información necesaria, se informa la discrepancia y la fuente de cada versión. Si bloquea una decisión, se pregunta antes de aplicar cambios.
7. **Linear refleja los archivos y no decide.** El estado de cada issue sale de `CHECKLIST.md`, y la fecha límite, la prioridad y las relaciones salen de `PLANIFICACION.md`. Si alguien cambió algo en Linear que no está en los archivos (por ejemplo, un issue en Done sin evidencia en `CHECKLIST.md`), se informa como discrepancia y no se copia a los archivos sin confirmación.

## Procedimiento

### 1. Fijar el alcance

- ¿Qué jornada se revisa y cuál es la jornada destino?
- ¿Se pide solo **análisis**, o también **aplicar cambios** (en los archivos, en Google Tasks o en ambos)?

Si no se indica, hacer el análisis y proponer los cambios sin escribirlos. Todo cambio que se escriba en `CHECKLIST.md` o `PLANIFICACION.md` se replica en Linear en la misma pasada (paso 7), sin necesidad de pedirlo aparte.

### 2. Leer las fuentes

- `PLANIFICACION.md`: tareas previstas para la jornada, prioridad, dependencias, capacidad de la jornada destino.
- `CHECKLIST.md`: estado y evidencia de cada una de esas tareas.
- Google Tasks (si aplica): tareas de la jornada revisada y de la destino, con su bloque `[IA-P2]` actual. Ocupar el MCP para esto; si no está disponible, avisar y confirmar que el usuario lo ocupará, si este decide que no, proseguir solamente con la modificación de `PLANIFICACION.md`, y dejar explícita la sincronización pendiente de Google Tasks.
- Linear: issues del proyecto `P3 IIC103G` (`list_issues` con `project: "P3 IIC103G"`). Cada issue se identifica por el ID de la tarea al inicio del título (`DIS-05 · …`), no por su número `DAN-n`. Antes de escribir, confirmar con `whoami` que el conector apunta al workspace `Daniel Villaseñor` (team `DAN`). Si apunta a otro workspace o el MCP no está disponible, avisar, seguir con los archivos y dejar la sincronización de Linear como pendiente.

### 3. Clasificar cada tarea prevista

| Estado      | Condición                                          |
| ----------- | -------------------------------------------------- |
| Completada  | Marcada como hecha **y** con evidencia suficiente  |
| Iniciada    | Con avance registrado pero sin evidencia de cierre |
| No iniciada | Sin avance registrado                              |
| Bloqueada   | Depende de algo no resuelto (indicar qué)          |

Anotar aquí cualquier contradicción entre fuentes (por ejemplo, completada en Google Tasks o en Linear pero sin evidencia en `CHECKLIST.md`, o una fecha límite en Linear distinta de la jornada en `PLANIFICACION.md`).

### 4. Revisar dependencias

Para cada tarea no completada, identificar las tareas que dependen de ella y si su fecha prevista sigue siendo viable. Encadenar el análisis hasta que no haya más afectadas.

### 5. Considerar la capacidad

Antes de arrastrar, comparar la carga de la jornada destino con su capacidad según `PLANIFICACION.md`. Si no cabe todo, priorizar por: dependencias críticas → prioridad declarada → antigüedad del arrastre. Lo que no quepa se propone para una jornada posterior, sin perder la marca `*(n)`.

### 6. Proponer la reorganización

Para cada tarea pendiente: jornada destino, rol (principal o paralela), acción concreta que falta y marca de arrastre si corresponde. La acción describe **lo que queda por hacer**, no la tarea completa.

### 7. Aplicar cambios (solo si se pidió)

**Archivos:** actualizar `PLANIFICACION.md` con las nuevas asignaciones. No modificar `CHECKLIST.md` salvo que se detecte un cierre relevante durante la revisión. Como directiva general, registra el avance, no el plan.

**Google Tasks:** reemplazar únicamente el bloque `[IA-P2]` de la descripción de cada jornada afectada, conservando el resto del texto, el título, la fecha y el estado. Ejemplo hipotético de formato:

```
[IA-P2]
Principales:
- SK-02 *(5) — Cerrar la validación de entradas y adjuntar el resultado de las pruebas
- SK-04 — Redactar el borrador del módulo de reportes
Paralelas:
- DOC-01 — Revisar el glosario
```

- Una línea por tarea: `- ID [*(n)] — acción`.
- `*(n)` solo en tareas arrastradas.
- Si existe un formato `[IA-P2]` previo distinto, respetarlo y mencionarlo en el informe.
- Si alguna actualización falla o no se puede hacer, continuar con las demás y registrarla como pendiente de sincronización.

**Linear:** cada vez que se escriben cambios en los archivos, replicarlos en el issue de cada tarea afectada.

| Cambio en los archivos | Cambio en Linear |
| --- | --- |
| Estado en `CHECKLIST.md`: ✅ / 🟡 / ⬜ | `state`: `Done` / `In Progress` / `Todo` |
| Estado ⛔ bloqueada | Se deja el estado y se agrega la relación `blockedBy` con la tarea que bloquea. Si el bloqueo es externo, se anota en un comentario |
| Evidencia y fecha nuevas en `CHECKLIST.md` | `patch` sobre la línea `**Evidencia (CHECKLIST.md):**` de la descripción. Al cerrar, agregar después la línea `**Fecha de cierre:** AAAA-MM-DD` (los issues abiertos no la tienen) |
| Cambio de jornada en `PLANIFICACION.md` | `dueDate` = fecha de la nueva jornada; `patch` sobre la línea `**Jornada:**`, que conserva la marca `*(n)` |
| Cambio en "Depende de" | `blockedBy` / `removeBlockedBy` y `patch` sobre la línea `**Depende de:**` |
| Cambio de prioridad | `priority`: P1 → 2 (High), P2 → 3 (Medium), P3 → 4 (Low) |
| Tarea nueva | Antes, `list_issues` para descartar que exista. Se crea en el team `DAN`, proyecto `P3 IIC103G`, con el milestone de su sección en `CHECKLIST.md`, título `ID · Tarea` y la misma plantilla de descripción que los demás issues |
| Tarea eliminada del plan | `state`: `Canceled`, con un comentario que diga por qué. Nunca se borra |

- Usar `patch` y no reescribir la descripción completa, para no perder lo que el autor haya agregado en Linear.
- No tocar el título, el milestone ni los issues ajenos al proyecto (por ejemplo, los de bienvenida de Linear) salvo que el encargo lo pida.
- Si alguna actualización falla, continuar con las demás y registrarla como pendiente de sincronización.

### 8. Verificar

Releer lo escrito (archivos, tareas e issues) y confirmar que coincide con la propuesta, que ninguna fecha, título o estado cambió sin encargo y que cada arrastre conserva su `*(n)` original. En Linear, volver a listar los issues del proyecto y confirmar que el estado y la fecha límite de cada tarea afectada coinciden con `CHECKLIST.md` y `PLANIFICACION.md`.

## Qué se entrega

Un informe breve con:

1. **Avance de la jornada:** completadas (con su evidencia), iniciadas, no iniciadas y bloqueadas.
2. **Cambios realizados o propuestos:** qué se movió, a qué jornada y por qué.
3. **Dependencias afectadas:** tareas que se desplazan como consecuencia y las que siguen en riesgo.
4. **Discrepancias e información faltante.**
5. **Sincronización:** qué se actualizó en Google Tasks y en Linear (con el `DAN-n` de cada issue tocado), y qué quedó sin completar.

## Ejemplo hipotético

`SK-02` estaba prevista para el día 5. Al revisar, `CHECKLIST.md` la muestra iniciada pero sin el resultado de las pruebas, así que sigue pendiente. `SK-03` depende de ella y estaba prevista para el día 6.

- Se arrastra `SK-02` al día 6 como principal: `- SK-02 *(5) — Cerrar la validación de entradas y adjuntar el resultado de las pruebas`.
- Se revisa `SK-03`: si el día 6 no tiene capacidad para ambas, se mueve al día 7 y se informa.
- Si `SK-02` volviera a arrastrarse al día 7, su marca seguiría siendo `*(5)`.
- La fecha, el título y el estado de las tareas de Google Tasks de los días 6 y 7 no cambian; solo su bloque `[IA-P2]`.
