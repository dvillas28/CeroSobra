# Resumen: Clase M20 — Del diseño a una app local

Fuente: [`IIC103G-M20-del-diseno-a-una-app-local.pdf`](IIC103G-M20-del-diseno-a-una-app-local.pdf) · Transcripción: [`.transcripcion.md`](IIC103G-M20-del-diseno-a-una-app-local.transcripcion.md)

Clase 20 (Unidad 5.2, Semana 13, martes 10 de noviembre, 08:20-09:30). Se diseña y construye, paso a paso, una **app local de inscripción a talleres** como caso de práctica.

## El caso de práctica

Una persona busca un taller por jornada, ve cupos simulados, confirma una inscripción de prueba y la cancela. Los datos viven en el navegador (`localStorage`); otro navegador ve los cupos iniciales.

- **T01** Fotografía con celular: mañana, 10:00, 12 cupos.
- **T02** Encuadernación artesanal: tarde, 15:00, 0 cupos.
- **T03** Huerto en espacios pequeños: tarde, 17:00, 8 cupos.

## Dos tipos de instrucciones para el agente

- **`AGENTS.md`** (raíz): reglas que valen siempre: qué se construye, con qué datos, qué límites.
- **Skills** (`.agents/skills/<nombre>/SKILL.md`): guías paso a paso para una tarea. Para saber si el agente *siguió* una skill hay que mirar su actividad (qué archivos leyó); que la carpeta exista no lo demuestra.

**Skills de la clase** (las 7 primeras se copian en `.agents/skills/`; las 2 últimas vienen con pstack):
`show-me` (flujo) · `brainstorming` · `frontend-design` · `wireframe` · `ux-writing-content-design` · `writing-plans` · `shadcn` · `principle-prove-it-works` · `principle-fix-root-causes`.

## El orden del proceso (cada paso deja un archivo)

| Paso | Qué se hace | Archivo resultante |
|---|---|---|
| 1. **Flujo** | Diagrama con cada camino (catálogo, filtro, taller sin cupos, alias vacío, inscripción repetida, cancelación). Cada salida llega a un destino. Skill `show-me` en Mermaid | `docs/flujo.mmd` |
| 2. **Moodboard** | Se escribe antes la dirección (palabras guía, tipo de imágenes, color base/acento, tipografía, radio, densidad, íconos). El agente busca **referencias reales** que se puedan abrir, con autor/sitio, enlace, qué aporta y qué no copiar. *No* se le pide inventar la dirección ni generar imágenes. Técnicas de NN/g: palabras guía y composición | `docs/MOODBOARD.md` + `docs/moodboard.html` |
| 3. **Brainstorming** | Skill de *superpowers*: Mirar → Preguntar (una a la vez) → Devolver → Comparar (2-3 alternativas con costos y recomendación) → Esperar aprobación. Nada se construye antes de aprobar | primer `SPEC.md` |
| 4. **Especificación** | Reúne flujo + moodboard + brainstorming | `SPEC.md` |
| 5. **Sistema de diseño** | Solo a partir del moodboard; reglas elegidas en **shadcn/create**; skill `frontend-design`. Color (fondo neutro, texto de alto contraste, un acento), una tipografía, mismo radio, espaciado uniforme, una biblioteca de íconos | `DESIGN.md` |
| 6. **Wireframes** | Boceto en blanco y negro de zonas (escritorio, móvil, detalle), skill `wireframe` | `docs/wireframes/` |
| 7. **Construcción** | Una función por vez, con el sistema de diseño, wireframes y flujo; `writing-plans` divide la spec en funciones | código |

**Sobreescribir comportamientos de una skill:** el prompt manda sobre la skill cuando chocan, sin editarla. Ej.: la skill guarda el diseño en `docs/superpowers/specs/` → se le pide `SPEC.md`; al aprobar salta a escribir un plan → se le pide seguir con la especificación (el plan llega después de los wireframes).

**Contenido de la spec del caso:** alcance (catálogo con filtro por jornada, detalle, confirmación con alias de prueba, cancelación local), regla de cupos (iniciales − inscripción local activa; reconfirmar no resta otra vez), fuera de alcance (BD, cuentas, auth, pagos, correos, reservas compartidas) y criterio de éxito (filtrar Tarde → T02 lleno → inscribirse a T03 → recargar → comprobar → cancelar; otro navegador conserva sus cupos). El "acuerdo" del brainstorming incluye: qué queremos y por qué, qué buscamos/queda fuera/haría fracasar la app, restricciones y alternativas comparadas.

## Estados y textos de la interfaz

- Tres estados de tarjeta, **nombrados con palabras** (no solo color): Disponible, Lleno, Con inscripción ("Tienes una inscripción de prueba").
- Botones que nombran la acción ("Confirmar inscripción" y no "Enviar"). Errores que dicen qué falta y cómo seguir ("Escribe un alias de prueba para continuar").

## pstack (plugin de Lauren Tan / poteto)

- Instalación (Copilot CLI): `copilot plugin marketplace add cursor/plugins` y `copilot plugin install pstack@cursor-plugins`.
- 58 skills de tres tipos: una puerta de entrada (`/poteto-mode`, elige el procedimiento), skills por situación y **24 principios**.
- Pedido a `poteto-mode`: se dice **qué está mal, cuándo está listo, qué evidencia, lo que ya sabemos y la restricción**; no cómo hacerlo ni qué skills usar.
- Cuatro principios: `exhaust-the-design-space`, `sequence-verifiable-units`, **`prove-it-works`** (probar en lo real) y **`fix-root-causes`** (reproducir primero y corregir donde empezó).
- `brainstorming` pregunta una cosa a la vez; `poteto-mode` reformula y avanza sin esperar (prototipa en vez de preguntar).

## La app en el navegador

- **HTML** = qué hay, **CSS** = cómo se ve, **JavaScript** = qué pasa. El **estado** es lo que la app recuerda; cuando cambia, cambia la pantalla.
- **React** (componentes con estado), **shadcn** (Card, Button, Dialog como código del proyecto), **Next.js** (reúne las pantallas, listo para abrir y publicar).
- **Actividad de prueba** en el navegador integrado: Caso (confirmar T03), Pasos (filtrar Tarde, abrir T03, alias, confirmar), Esperado (aparece en Mis inscripciones; cupo 8→7), Evidencia (captura + nota en `docs/PRUEBAS.md`), Resultado (pasó/falló/no ejecutado). Lo observado es lo que se ve en pantalla, no lo que dice el agente.
- Vercel solo entrega archivos; las inscripciones quedan en `localStorage` de cada navegador.

## Relevancia para el Proyecto 3

Es la guía directa del **Entregable 2** (AGENTS.md, skills, proceso de diseño visible: `SPEC.md`, moodboard, `DESIGN.md`, wireframes, plan) y del stack recomendado (React + shadcn + Next.js) cuyas desviaciones hay que justificar. Ojo con una diferencia: aquí el moodboard usa **referencias reales encontradas por el agente** y no imágenes generadas, mientras el enunciado pide moodboard "generado o reunido con IA".
