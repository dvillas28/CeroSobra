# Resumen: Clase M21 — Publicar la misma app, con control

Fuente: [`IIC103G-M21-publicar-la-misma-app-con-control.pdf`](IIC103G-M21-publicar-la-misma-app-con-control.pdf) · Transcripción: [`.transcripcion.md`](IIC103G-M21-publicar-la-misma-app-con-control.transcripcion.md)

Clase 21 (Unidad 5.3, Semana 13, martes 10 de noviembre, 09:40-10:50), **última del programa**. Se publica en **Vercel**, desde el agente, la app de inscripción a talleres de la clase 20.

## Dónde vive cada parte

- **Vercel** guarda y entrega los mismos archivos a cada navegador. No recibe alias ni inscripciones.
- Las **inscripciones quedan en `localStorage`** de cada navegador; no viajan entre navegadores.
- **Todo lo que llega al navegador es público** (pantallas, textos, cupos iniciales; se puede leer con las herramientas de desarrollo). Por eso la app no pide datos reales y el formulario avisa "Usa un nombre inventado".
- **Las claves** (contraseñas con que una app se conecta a otro servicio) quedan solo en la configuración del proyecto en Vercel. **Nunca en el chat ni en el código.**

## Herramientas para desplegar desde el agente

- **Plugin de Vercel**: skills de Vercel + conexión MCP (en el catálogo de plugins de Copilot).
- **MCP de Vercel**: conecta al agente con la cuenta; sirve para revisar despliegues, leer errores y crear enlaces para compartir.
- **Skill `deploy-to-vercel`**: elige cómo subir la app y parte por un enlace de prueba. Se copia en `.agents/skills/`.
- La primera vez se abre el navegador para iniciar sesión: lo hace **la persona dueña de la cuenta**. Al autorizar, el agente queda con el mismo acceso que esa cuenta, por eso se aprueba cada acción. Plan **Hobby** gratis, solo uso personal/no comercial.

## Preview vs. producción

| Nivel | Qué es |
|---|---|
| Computador local | Solo lo vemos nosotros |
| **Preview** | Enlace de prueba por cada despliegue; se revisa antes de compartir |
| **Producción** | Enlace definitivo; lo decide una persona |

⚠️ **El primer despliegue de un proyecto nuevo queda en producción aunque se pida Preview**; por eso se hace cuando todo ya pasa en local.

**Prompt de la clase:** "Usa la skill deploy-to-vercel y publica esta app como Preview. Si Vercel pide iniciar sesión, detente y avísame. No publiques en producción ni crees un despliegue temporal. Al terminar, revisa el estado con el MCP de Vercel y dame el enlace." Sin sesión iniciada, la skill haría un despliegue público provisorio sin cuenta: está prohibido por el pedido. Pasos 1-4 los hace el agente; los pasos 5 y 6 (revisar Preview y decidir publicar) siempre los decide una persona.

## Revisar el Preview (se comprueba mirando la app)

- Recorrido completo: filtrar, inscribirse, recargar, cancelar.
- Cupos iniciales: T01=12, T02 lleno, T03=8.
- Aviso de datos de prueba visible en todas las pantallas.
- En teléfono, sin desplazarse hacia los lados.
- Si el despliegue falla, el agente lee los registros de construcción por el MCP y explica el error. Principio `prove-it-works`: algo está listo solo cuando se vio funcionar en la app real.
- Si Vercel pide login para abrir el Preview, se pide al agente un enlace temporal para compartir.

## Gobernanza: quién decide publicar

1. **Reglas escritas**: `AGENTS.md` dice que el agente publica solo como Preview y cuando se lo piden; las claves nunca van en el chat.
2. **Persona responsable** que aprueba cada acción y decide pasar a producción.
3. **Registro**: `docs/PRUEBAS.md` (qué se probó, qué falló, qué no se ejecutó).

## Ciclo con el enlace de Preview

Mostrar (otra persona prueba) → Anotar (qué hizo, qué esperaba, qué vio) → Corregir (el agente reproduce, corrige la causa, despliega otro Preview; `/principle-fix-root-causes`) → Repetir (prueba original + inscripción y cancelación). Se pasa a producción cuando la observación quedó resuelta y registrada.

## Prueba en el enlace publicado

Caso: otro navegador independiente. Pasos: en producción inscribirse a T03 y abrir el mismo enlace en otro navegador o ventana privada. Esperado: el primero muestra T03 con **7** cupos; el otro, **8** y ninguna inscripción. Evidencia: dos capturas + nota en `docs/PRUEBAS.md`. Resultado: pasó/falló/no ejecutado.

## Relevancia para el Proyecto 3

Es la base del **Bonus 4 (Vercel, +5)** y de las reglas de credenciales del enunciado (claves solo como variables de entorno fuera del repo; subirlas implica nota 1,0). También muestra qué debería decir `AGENTS.md` sobre despliegues y cómo registrar pruebas en `docs/PRUEBAS.md`. Recuerda que el bonus de Vercel exige que lo desplegado sea idéntico al código entregado y sin cambios posteriores al plazo.

## Recursos
Plugin de Vercel (github.com/vercel/vercel-plugin), skill `deploy-to-vercel` (vercel-labs/agent-skills), MCP de Vercel (mcp.vercel.com), pstack (cursor/plugins).
