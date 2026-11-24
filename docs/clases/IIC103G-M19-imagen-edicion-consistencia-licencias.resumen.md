# Resumen: Clase M19 — Video y la app antes del código

Fuente: [`IIC103G-M19-imagen-edicion-consistencia-licencias.pdf`](IIC103G-M19-imagen-edicion-consistencia-licencias.pdf) · Transcripción: [`.transcripcion.md`](IIC103G-M19-imagen-edicion-consistencia-licencias.transcripcion.md)

> Nota: el nombre del archivo ("imagen-edicion-consistencia-licencias") **no coincide** con el contenido del handout, que se titula "Video y la app antes del código". Es la clase 19 del curso (Semana 12, martes 3 de noviembre, 09:40-10:50).

## Idea central

Cierra el tema multimodal (video) y abre el **diseño de aplicaciones antes del código**: no abrir una sesión vacía y pedirle al agente que construya todo, porque rellenará los vacíos con decisiones genéricas.

## Parte 1: Video en modelos multimodales

- Un video es una **secuencia de cuadros en el tiempo**; cada cuadro se corta en una **grilla de parches** (como una foto) y se convierte en tokens.
- Como cuadros × parches crece muy rápido, los modelos **muestrean cuadros** (uno o pocos por segundo, no los 30-60 originales): más barato, pero pueden perderse detalles muy rápidos.
- Son **las mismas capas** que en imagen y audio: tokenizador de entrada → modelo central compartido → capa de salida (en generación, arma el video en streaming cuadro a cuadro).
- Combinaciones de tareas: **video→texto** (guion, momentos clave), **texto→video**, **imagen+texto→video** (animar una foto), **video+texto→video** (editar/estilizar).

## Parte 2: Pensar la app antes del código

**Frontend vs backend**
- *Frontend*: lo visible (vistas, botones, formularios, colores, respuesta a clics). Foco de esta primera etapa.
- *Backend*: servidor/servicios: guarda datos, aplica reglas, verifica permisos, conecta APIs y modelos de IA.

**Las tres etapas de preparación**
1. **Brainstorming** en la *misma sesión*: pedir 3-4 maneras distintas de resolver el problema (tarjetas, tabla filtrable, asistente paso a paso), con ventajas. El contexto acumulado empuja al modelo a explorar enfoques realmente distintos. Uno decide qué combinar y qué descartar. Skill: `brainstorming` (obra/superpowers).
2. **Moodboard**: lámina visual con 2-3 pantallazos de apps reales con nota de qué se rescata de cada uno, 3-4 colores (fondo, texto, acentos/estados) y tipografía; se exporta a PNG/PDF y se adjunta al agente (el modelo multimodal lee el estilo). Skills de apoyo: `frontend-design` (Anthropic), `web-design-guidelines` (Vercel Labs), `shadcn`.
3. **Spec** (plan de implementación): qué pantallas hay, qué entra/sale en cada acción, división frontend/backend y **casos borde** (archivo que no abre, campo vacío, dato incompleto).

**Expandir y contraer el contexto**
1. *Expandir* en la conversación (requisitos, preguntas, flujo, casos borde).
2. *Contraer* en un archivo persistente del proyecto (`SPEC.md` o `PLAN.md`).
3. *Ejecutar en sesiones limpias* que leen `SPEC.md` + moodboard. Skill: `writing-plans`, que convierte la spec en pasos verificables.

## Parte 3: Piezas de diseño que quedan por escrito

| Pieza | Para qué sirve | Herramienta / skill |
|---|---|---|
| **Diagrama** | Detectar pasos faltantes y conversar el comportamiento antes de programar | **Mermaid** (texto → diagrama), skill `mermaid`; ej.: elegir sección → ¿hay cupos? → confirmar / mostrar alternativas |
| **Wireframe** | Estructura de cada pantalla en blanco y negro (zonas, orden, tamaño) | Papel, FigJam/Figma o HTML de baja fidelidad; skill `wireframe` |
| **Design system** | Reglas y componentes comunes: color, tipografía, espaciado, botones, campos | `frontend-design`, `shadcn`, Material Design |
| **Revisión UI/UX** | UI = interfaz; UX = recorrido completo. Se revisa con `web-design-guidelines` (¿se entiende la selección? ¿hay confirmación? ¿mensaje sin cupos? ¿funciona con teclado?) | `web-design-guidelines` |
| **Textos de interfaz (copy)** | Botones, instrucciones, confirmaciones, errores, estados vacíos. El botón nombra la acción ("Confirmar inscripción", no "Guardar") y el error dice qué pasó y qué hacer | `ux-writing-content-design` |

Cuatro preguntas antes de dibujar un wireframe: qué necesita hacer la persona, qué información debe ver para decidir, cuál es la acción principal y qué pasa si falta información o algo falla.

## Relevancia para el Proyecto 3

Esta clase define el **orden del proceso de diseño** que el enunciado exige mostrar: brainstorming → moodboard → spec → diagramas → wireframes → sistema de diseño → textos. Es la base de los puntos de "Flujo", "Inspiración y moodboard" y "Wireframes" de la rúbrica (clase 19).

## Recursos mencionados
Skills en skills.sh: brainstorming, frontend-design, web-design-guidelines, shadcn, writing-plans, mermaid, wireframe, ux-writing-content-design. Lecturas: Nielsen Norman Group (Mood Boards in UX; Wireframes), Mermaid docs, Material Design foundations.
