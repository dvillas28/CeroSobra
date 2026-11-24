# Resumen: Enunciado Proyecto 3 IIC103G (2026-2)

Fuente: [`Proyecto3_Enunciado_IIC103G_2026-2.pdf`](Proyecto3_Enunciado_IIC103G_2026-2.pdf) · Transcripción: [`.transcripcion.md`](Proyecto3_Enunciado_IIC103G_2026-2.transcripcion.md)

## De qué trata

Proyecto **individual** en que se **diseña una aplicación web** (de la idea a un plan listo para construir) trabajando con agentes de IA ("vibe coding"). Aplica el proceso de las clases 19 a 21. **Construir la app es opcional** y da bonus. Lo que más pesa es el documento de diseño y la preparación del agente.

- **Entrega:** domingo **6 de diciembre de 2026, 22:00** (hora de Chile; el cierre es a las 22:00, no a las 23:59). Todo se sube a Canvas.
- **Herramienta:** cualquier agente que use skills y `AGENTS.md` (Codex, Claude Code, Cursor, Gemini CLI). Si no hay otra, GitHub Copilot en modo agente.
- **Nota:** `(puntaje + bonus) × 6 / 100 + 1`. Con bonus se puede superar 7,0.

## Regla clave: el trabajo se hace con IA

El **moodboard, los wireframes y los diagramas (incluido el flujo)** deben ser generados con IA. Se admite retoque a mano, pero no piezas dibujadas desde cero o armadas sin IA. Por cada una de las 3 piezas hay que dejar **evidencia** (herramienta + prompt, o enlace a la conversación) en un anexo (ej. `docs/evidencia-ia.md`) dentro del .zip. El anexo no cuenta en las 3 páginas del documento.

## Los 4 entregables obligatorios

| # | Entregable | Formato | Puntos |
|---|---|---|---|
| 1 | **Documento de diseño** | PDF de **exactamente 3 páginas** | 55 |
| 2 | **Preparación para construir con IA** | Carpeta `.zip` | 15 |
| 3 | **Grabación del focus group** | Video, máx. 7 min, ≥5 personas | 20 |
| 4 | **Video del proyecto** | Enlace a video, máx. 7 min, cámara siempre visible | 10 |

### 1. Documento de diseño (PDF, 3 páginas exactas)
Prosa clara, con imágenes. Debe incluir:
1. **Flujo de la app** (diagrama generado con IA: de que la persona llega hasta que obtiene su resultado).
2. **Diagramas**: al menos uno más, que explique cómo está organizada la app (partes o datos).
3. **Inspiración y moodboard**: referencias concretas y qué se tomó de cada una.
4. **Wireframes**: pantallas principales, sin color final; idealmente versión computador y celular.
5. **Reporte del focus group**: quiénes participaron (sin nombres), qué se observó, qué se aprendió y qué se cambió.
6. **Diferencias con lo recomendado en clases** (herramientas, stack, flujo) con justificación; si no hubo, decirlo.

Se pide honestidad: si algo falló en una prueba, explicar qué fue y cómo se resolvió. También debe haber una copia del PDF en `docs/` dentro del .zip.

### 2. Preparación para construir con IA (.zip)
Obligatoria aunque no se construya la app. Mínimo:
- `AGENTS.md` en la raíz, con reglas estables: qué se construye, reglas de diseño y código, qué no debe hacer.
- **2 skills propias** en `.agents/skills/` (carpeta + `SKILL.md` con `name` y `description` en el frontmatter; cuerpo con cuándo usarla, cómo trabajar y resultado esperado), creadas a partir del propio proceso de trabajo.
- **≥5 skills instaladas** (de terceros) en la misma carpeta; pueden ser las de clase.
- **Proceso de diseño visible**: `SPEC.md`, moodboard, wireframes, sistema de diseño, plan de construcción.
- Evidencia de uso de IA + copia del documento de diseño.
- Sin `node_modules` ni carpetas generadas.

### 3. Focus group (video ≤ 7 min)
- **≥5 personas reales**, distintas de uno, **juntas en la misma conversación**.
- Llegar con una **propuesta concreta** (funcionalidades a discutir, público, dudas de diseño).
- Mostrar **prototipos o wireframes, no la app final**.
- Conversación sin guion rígido; las personas opinan y uno escucha.
- Si fue más larga, entregar un extracto representativo. Se deben ver/escuchar con claridad las personas y lo que se les muestra.
- **Avisar antes de grabar** que se grabará y que el equipo docente lo verá, y obtener su acuerdo.

### 4. Video (≤ 7 min, cámara siempre visible)
Una persona que no conoce el proyecto debe entender qué se propone y cómo se trabajó. Muestra: el problema y quién lo usaría; el documento de diseño (flujo, moodboard, wireframes, diagramas); el proceso (AGENTS.md, skills, trabajo con el agente); los cambios respecto a clases con su justificación. Si hay app, además su recorrido principal en computador y celular. El enlace debe abrirse **sin permisos** (probar en ventana privada).

## Rúbrica (100 puntos base)

Niveles: **Logrado** (completo), **Parcial** (mitad, redondeada hacia arriba), **No logrado** (0). Los criterios con número exacto (páginas, personas, duración) no tienen parcial.

**Entregable 1 — Documento de diseño (55)**
| Subcriterio | Logrado | Parcial |
|---|---|---|
| Extensión exacta: 3 páginas, legible y ordenado | 8 | n/a |
| Flujo (diagrama con IA, recorrido principal completo) | 6 | 3 |
| Diagramas (≥1 más, con IA) | 4 | 2 |
| Inspiración y moodboard (con explicación de qué se tomó) | 6 | 3 |
| Wireframes (organización de cada pantalla, idealmente PC y celular) | 7 | 4 |
| Reporte del focus group (quiénes y qué se observó) | 6 | 3 |
| Aprendizaje y cambios (qué se aprendió y qué se cambió) | 7 | 4 |
| Diferencias con lo recomendado en clases | 4 | 2 |
| Uso de IA en moodboard, wireframes y diagramas + anexo con herramienta y prompt/enlace | 7 | 4 |

**Entregable 2 — Preparación para IA (15)**
| Subcriterio | Logrado | Parcial |
|---|---|---|
| `AGENTS.md` propio: reglas estables y verificables (cada regla nombra objeto, acción y condición observable; refleja decisiones reales) | 5 | 3 |
| 2 skills propias en `.agents/skills` (SKILL.md, name/description, procedimiento, resultado esperado) | 4 | 2 |
| ≥5 skills instaladas en `.agents/skills` | 2 | 1 |
| Proceso de diseño visible (moodboard, brainstorming, especificación, sistema de diseño, wireframes, plan de construcción) | 4 | 2 |

**Entregable 3 — Focus group (20)**
| Subcriterio | Logrado | Parcial |
|---|---|---|
| ≥5 personas reales juntas | 6 | n/a |
| Archivo de video, máx. 7 min | 5 | n/a |
| Propuesta concreta + prototipos/wireframes (no app final) | 4 | 2 |
| Las personas opinan y se les escucha | 3 | 2 |
| Audio e imagen permiten ver/escuchar a participantes y lo mostrado | 2 | 1 |

**Entregable 4 — Video (10)**
| Subcriterio | Logrado | Parcial |
|---|---|---|
| Máx. 7 minutos | 2 | n/a |
| Muestra propuesta, documento de diseño y proceso con el agente | 3 | 2 |
| Cámara siempre visible | 2 | 1 |
| Explica problema, para quién, y justifica cambios respecto a clases | 2 | 1 |
| Audio y pantalla legibles | 1 | 0 |

## Bonus (hasta +35, opcionales)

| Bonus | Puntos | Condiciones clave |
|---|---|---|
| 1. App funcionando | hasta 15 | Flujo principal completable (6), responsive en celular (2), interfaz clara (1), instrucciones de instalación/ejecución en el .zip (2), **prueba con ≥1 persona real** reportada (4). Se entrega en el .zip |
| 2. Base de datos | hasta 10 | Requiere app. Lee/escribe datos reales en el flujo principal (7); credenciales fuera del código y del video (3). Documentar la conexión en `AGENTS.md` o docs |
| 3. Repo en GitHub | 5 | En vez del .zip. Historial de commits repartido en el tiempo desde el día uno. Dar acceso al profesor y ayudantes antes del cierre: **`naquiroz`, `edipizarro`, `olguitab`**. Se entrega el enlace en Canvas |
| 4. Despliegue en Vercel | 5 | Requiere app. Solo Vercel. Debe ser idéntica al código entregado y sin cambios posteriores al plazo |

Stack recomendado si se construye: **React + shadcn/ui + Next.js** (recomendado, no obligatorio; si se cambia, justificarlo en el documento). La app debe ser web y **responsive** (no nativa).

## ⚠️ Condiciones que llevan a nota 1,0

- Subir **claves, contraseñas o archivos `.env`** al .zip o al historial de git (commits o PRs), **aunque se borren después**.
- Entregar URL de Vercel con diferencias entre lo desplegado y el código, o con cambios posteriores al plazo.

Las variables de entorno van fuera del repo (`.env` local no versionado, o configuración de la plataforma). Solo se documentan sus **nombres**. Nunca en el chat con el agente.

## Notas prácticas para este repo

- El `.gitignore` actual ya excluye `.env` y `.env*.local`. Si se opta por el bonus de GitHub, conviene **verificar antes de cada commit** que no entre ningún secreto.
- El bonus de GitHub exige commits repartidos en el tiempo: ir commiteando desde ya (pendiente definir la estrategia de ramas).
