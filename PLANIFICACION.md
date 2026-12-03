# Planificación — Proyecto 3 IIC103G

Fuente de verdad del **plan**: jornadas, fechas, prioridades, dependencias y capacidad. El **avance** y su evidencia se registran en [`CHECKLIST.md`](CHECKLIST.md). Se revisa con la skill `revision-planificacion`.

- **Proyecto:** carrito de supermercado automático (menú semanal → lista de compras → enlace al carrito de Jumbo).
- **Linear:** proyecto [P3 IIC103G](https://linear.app/daniel-villasenor/project/p3-iic103g-4a9d9a9d8ffa) (team `DAN`). Un issue por tarea, cuya fecha límite es la de su jornada y cuyas relaciones "blocked by" salen de la columna "Depende de".
- **Entrega:** domingo 6 de diciembre de 2026, **22:00** (hora de Chile), en Canvas.
- **Alcance de puntaje:** 4 entregables obligatorios + focus group + 4 bonus (app, base de datos, GitHub, Vercel). El focus group se hace el vie 27 nov a las 19:00, presencial y con 3 personas (decisión del autor, 2026-11-26; adelantado desde el dom 29 nov el 2026-11-27).
- **Creado:** 2026-11-24.

## Convenciones

- Cada jornada es un día calendario. Una jornada se cierra solo con una revisión explícita, no por el paso de la fecha.
- **Principal:** tarea que define la jornada. **Paralela:** tarea menor que avanza junto a la principal.
- **Prioridad:** P1 = obligatorio o bloquea a otras · P2 = suma puntaje de bonus · P3 = mejora.
- **Arrastre:** una tarea movida conserva la marca de su jornada original, `*(n)`.

## Capacidad

> ⚠️ **Supuesto por confirmar:** capacidad estándar de **1-2 principales y hasta 2 paralelas** por jornada. Ajustar si algún día tiene menos disponibilidad (otros ramos, evaluaciones).

| Jornada | Fecha | Capacidad |
|---|---|---|
| J1 | mar 24 nov | estándar |
| J2 | mié 25 nov | estándar |
| J3 | jue 26 nov | estándar |
| J4 | vie 27 nov | estándar |
| J5 | sáb 28 nov | estándar |
| J6 | dom 29 nov | estándar |
| J7 | lun 30 nov | estándar |
| J8 | mar 1 dic | estándar |
| J9 | mié 2 dic | estándar |
| J10 | jue 3 dic | estándar |
| J11 | vie 4 dic | estándar |
| J12 | sáb 5 dic | estándar |
| J13 | dom 6 dic | reducida: solo cierre y entrega antes de las 22:00 |

## Tareas

| ID | Tarea | Prioridad | Depende de | Jornada |
|---|---|---|---|---|
| INV-01 | Leer documentos del ramo, transcribir y resumir | P1 | — | J1 |
| INV-02 | Evaluar la idea y verificar el carrito de Jumbo por enlace | P1 | — | J1 |
| AGT-01 | Instalar al menos 5 skills de terceros en `.agents/skills` | P1 | — | J1 |
| AGT-02 | Agregar skills propias `autocommitear` y `revision-planificacion` | P1 | — | J1 |
| PLN-01 | Crear `PLANIFICACION.md` y `CHECKLIST.md` | P1 | — | J1 |
| DIS-01 | Brainstorming y `SPEC.md` v1 (alcance, datos de entrada, reglas, casos borde) | P1 | INV-02 | J2 |
| AGT-03 | `AGENTS.md` v1 con reglas verificables y `CLAUDE.md` que lo importe | P1 | DIS-01, DIS-05, DIS-06, APP-01 | J8 *(2) (borrador adelantado a J1) |
| GH-01 | Dar acceso al repo a `naquiroz`, `edipizarro` y `olguitab` | P2 | — | J1 (adelantada de J2) |
| GH-02 | Estrategia de ramas en `AGENTS.md`, rama `dev` y rulesets de GitHub para `main` y `dev` | P2 | — | J1 (no prevista) |
| DIS-02 | Diagrama de flujo de pantallas generado con IA (`show-me`) | P1 | DIS-01 | J3 |
| DIS-03 | Diagrama de organización de la app (partes y datos) | P1 | DIS-01 | J2 (adelantada de J3) |
| AGT-04 | `docs/evidencia-ia.md` con primeras entradas (sin skill propia, decisión del autor 2026-11-25) | P1 | DIS-02 | J2 (adelantada de J3) |
| FG-00 | Decidir si se hace el focus group | P1 | — | J2 |
| FG-01 | Reclutar personas y fijar la sesión (hora, lugar o enlace, aviso de grabación). La sesión quedó el vie 27 nov, 19:00, en la casa del autor. Meta ajustada a 3 personas por decisión del autor (2026-11-26) | P1 | FG-00 | J4 *(2) |
| DIS-04 | Moodboard reunido o generado con IA (`docs/MOODBOARD.md`) | P1 | DIS-01 | J2 (adelantada de J4) |
| DIS-05 | Sistema de diseño `DESIGN.md` (`frontend-design`) | P1 | DIS-04 | J4 (v1 antes del focus group, adelantada de J6 *(4)) |
| INV-03 | Revisar los términos de uso de Jumbo | P2 | INV-02 | J1 (adelantada de J5) |
| DIS-06 | Wireframes de pantallas principales, computador y celular (`wireframer`), en baja fidelidad para el focus group | P1 | DIS-02 | J2 (adelantada de J4) |
| DIS-07 | Textos de interfaz (botones, errores, aviso "revisa tu carrito") | P1 | DIS-06 | J3 (adelantada de J5) |
| CAT-01 | Catálogo curado v1 (ingrediente, SKU, URL, gramaje, alternativas, fecha de verificación) | P1 | DIS-01 | J3 (adelantada de J7 *(6)) |
| AGT-05 | Skill adicional `catalogo-sku-jumbo` | P2 | CAT-01 | J3 (adelantada de J7 *(6)) |
| FG-02 | Preparar el focus group: propuesta concreta, prototipo clickeable, preguntas abiertas, consentimiento y prueba de grabación | P1 | DIS-01, DIS-06, FG-01 | J4 (adelantada de J5; el material quedó listo en J3 y la logística y la prueba de grabación se cierran en J4, antes de la sesión) |
| FG-03 | Realizar y grabar el focus group el vie 27 nov, 19:00 (3 personas juntas por decisión del autor, consentimiento, grabación sin caras, extracto ≤ 7 min) | P1 | FG-02 | J4 (adelantada de J6) |
| DIS-08 | Plan de construcción (`writing-plans`) | P1 | DIS-05, DIS-06 | J6 (adelantada de J8 *(7)) |
| FG-04 | Reporte del focus group y cambios aplicados al `SPEC.md` | P1 | FG-03 | J5 (adelantada de J7) |
| APP-01 | Proyecto Next.js + shadcn con el sistema de diseño | P2 | DIS-05 | J8 (base sin `DESIGN.md` adelantada a J5) |
| APP-02 | Datos del hogar y menú semanal con IA (salida JSON validada por código) | P2 | APP-01, FG-04, DIS-08 | J7 (adelantada de J9) |
| AGT-06 | Skill adicional `enlace-carrito-jumbo` | P2 | CAT-01 | J3 (adelantada de J9) |
| APP-03 | Lista de compras, enlace al carrito de Jumbo y plan B por producto | P2 | APP-02, CAT-01 | J7 (adelantada de J10) |
| DB-01 | Base de datos conectada al flujo principal (credenciales solo en variables de entorno) | P2 | APP-02 | J7 (adelantada de J10; iniciada en J6) |
| APP-04 | Responsive y prueba con al menos 1 persona real, con registro en `docs/PRUEBAS.md`. Si hay un iPhone físico disponible, probar también la instalación y apertura de la PWA desde Inicio como caso opcional | P2 | APP-03 | J11 |
| APP-05 | Instrucciones de instalación y ejecución local | P2 | APP-03 | J7 (adelantada de J11) |
| VC-01 | Despliegue en Vercel (Preview y luego producción) | P2 | APP-04, DB-01 | J11 |
| APP-07 | Nivel 2 de `SPEC.md` §5.9: Mi semana, comí afuera, platos pendientes y corridos, lo que hay en casa entre semanas, cambiar plato, repetir la semana y ajustes del hogar (plan, fase 3) | P2 | APP-03 | J7 (adelantada de J11) |
| APP-08 | Nivel 3 de `SPEC.md` §5.9: enlaces compartidos con permisos, vista por enlace y porción con datos del cuerpo y consentimiento (plan, fase 4) | P2 | APP-07 | J7 (adelantada de J12) |
| APP-06 | Modo oscuro: tokens oscuros en `DESIGN.md` con contraste AA medido y selector de tema | P3 | APP-01 | J7 (sin jornada prevista; hecha con tiempo de holgura) |
| APP-09 | Portada (landing page) para quien llega sin sesión: qué hace la app, instrucciones mínimas en 4 pasos y "Crear cuenta" | P3 | APP-01 | J7 (no prevista; pedida por el autor antes de APP-04) |
| ENT-01 | Documento de diseño PDF de exactamente 3 páginas | P1 | DIS-03, DIS-06, FG-04 | J8 (adelantada de J12) |
| ENT-02 | Grabar el video (≤ 7 min, cámara siempre visible) | P1 | ENT-01, VC-01 | J12 |
| ENT-03 | Revisión final: sin secretos en el historial, PDF en `docs/`, accesos al repo, código igual a Vercel | P1 | ENT-01, ENT-02 | J13 |
| ENT-04 | Entregar en Canvas antes de las 22:00 (PDF, enlace al repo, focus group, video, URL de Vercel) | P1 | ENT-03 | J13 |
| PWA-01 | Habilitar la instalación de CeroSobra | P3 | — | Sin jornada asignada |
| PWA-02 | Guiar la instalación y revisar el uso desde el ícono | P3 | — | Sin jornada asignada |

El hito opcional PWA móvil abarca la instalación y la guía (PWA-01 y PWA-02). La revisión general del recorrido se registró en APP-04, que incluyó la instalación y apertura en iPhone como caso opcional.

## Plan por jornada

| Jornada | Principales | Paralelas |
|---|---|---|
| J1 · mar 24 nov | INV-01, INV-02 | AGT-01, AGT-02, PLN-01, GH-01 (adelantada), GH-02, AGT-03 (borrador), INV-03 (adelantada) |
| J2 · mié 25 nov | DIS-01 | FG-00, FG-01, DIS-02, DIS-03, AGT-04, DIS-04 y DIS-06 (adelantadas) |
| J3 · jue 26 nov | FG-02 (adelantada; material listo, logística pendiente), CAT-01 (adelantada) ✅ | DIS-07 (adelantada) ✅, AGT-05 y AGT-06 (adelantadas) ✅ |
| J4 · vie 27 nov | FG-01 *(2) ✅; FG-03 (adelantada) — sesión a las 19:00 con prueba de grabación de 1 minuto al comenzar, según `docs/focus-group/grabacion.md`; DIS-05 (adelantada) ✅ — `DESIGN.md` v1 a partir del moodboard y los wireframes | FG-02 (adelantada) — mensaje enviado y equipo listo; falta la prueba de grabación de 1 minuto al comenzar |
| J5 · sáb 28 nov | FG-04 (adelantada) ✅ — reporte y `SPEC.md` v2 | APP-01 (base adelantada) — Next.js + shadcn con lint y build, sin `DESIGN.md`; resolver los TODO de AGT-03 que dependen del proyecto |
| J6 · dom 29 nov | APP-02 (adelantada) ✅ — fase 1 del plan, PR #23 | AGT-03 (adelantada) ✅ — nombre de la app: CeroSobra; DIS-08 (adelantada) ✅ — diseño y plan de construcción; DB-01 (iniciada) — Neon conectado en local |
| J7 · lun 30 nov | APP-03 (adelantada) ✅ — plan, fase 2, PR #25; DB-01 (adelantada) ✅ — rama principal de Neon con las migraciones; APP-07 (adelantada) ✅ — plan, fase 3, PR #29; APP-08 (adelantada) ✅ — plan, fase 4, PR #32 | APP-02 ✅ (cerrada en J6); primer despliegue en Vercel ✅ al cerrar APP-03 (parte de VC-01, cuando el autor lo pida); APP-06 (no prevista) ✅ — modo oscuro, PR #33; APP-05 (adelantada) ✅ — instrucciones en el `README.md`, PR #36; APP-09 (no prevista) ✅ — portada, PR #39 |
| J8 · mar 1 dic | APP-01 ✅ (cerrada en J5); ENT-01 (adelantada) ✅ — documento de diseño, PR #48 | DIS-08 *(7) ✅ (cerrada en J6), AGT-03 *(2) ✅ (cerrada en J6) |
| J9 · mié 2 dic | ENT-02 (adelantada) ✅ — video, 6:59,7; ENT-03 (adelantada) ✅ — revisión final; ENT-04 (adelantada) ✅ — entrega en Canvas | — |
| J10 · jue 3 dic | — (holgura; APP-03 y DB-01 adelantadas a J7) | — |
| J11 · vie 4 dic | APP-07 ✅ (cerrada en J7), VC-01 ✅ (cerrada en J9) | APP-04 ✅ (cerrada en J9), APP-05 ✅ (cerrada en J7) |
| J12 · sáb 5 dic | ENT-02 ✅ (adelantada a J9 y cerrada ahí); ENT-01 ✅ (adelantada a J8 y cerrada ahí) | APP-08 ✅ (adelantada a J7 y cerrada ahí) |
| J13 · dom 6 dic | ENT-03 ✅ (adelantada a J9 y cerrada ahí); ENT-04 ✅ (adelantada a J9 y cerrada ahí) | — |

## Riesgos

- **Focus group el dom 29 nov (ajuste 2026-11-24):** se adelantó FG-03 de J7 a J6. Los wireframes (DIS-06) se hacen en baja fidelidad sin esperar el sistema de diseño, que pasa después del focus group para incorporar lo aprendido. Si al jueves 26 no hay 5 personas confirmadas, volver a evaluar la fecha.
- **Adelanto (revisión J2, 2026-11-25):** DIS-04 y DIS-06 se cerraron en J2 e INV-03 en J1. FG-02 y DIS-07 se adelantan a J3, y J4 y J5 quedan como holgura antes del focus group. FG-01 sigue abierta y es la que decide si se mantiene el dom 29 nov.
- **Revisión J3 (2026-11-26):** DIS-07 cerrada. FG-02 queda iniciada: el material (`docs/focus-group/`) está listo y faltan la hora, el lugar y la prueba de grabación. FG-01 sigue abierta y pasa a J4 *(2). **Decisión del autor:** el focus group se hace igual el dom 29 nov con 3 personas, presencial y grabado sin mostrar caras. Se pierden los 6 puntos de "≥5 personas" (criterio sin nota parcial); el autor lo compensa con los bonus. Si se suman 2 personas antes del domingo, se recuperan sin cambiar el material.
- **Revisión J3, continuación (2026-11-26):** CAT-01 se cerró en J3 (PR #11). AGT-05 y AGT-06 también se cerraron en J3 (PR #12). **Decisión del autor:** el profesor confirmó que las skills del proyecto 2 cuentan como propias, así que `autocommitear` y `revision-planificacion` (AGT-02) cubren el mínimo de 2 y estas dos quedan como skills adicionales escritas con IA. La base de APP-01 (sin `DESIGN.md`) se adelanta a J5; APP-01 se cierra en J8 al aplicar el sistema de diseño, así que su dependencia de DIS-05 y DIS-08 no cambia. J7 queda con FG-04 y holgura. **Decisión del autor:** DIS-05 se adelanta a J4 como `DESIGN.md` v1, antes del focus group; los ajustes que salgan del focus group se aplican junto con FG-04 en J7. Esto reemplaza lo dicho en el ajuste del 2026-11-24 ("el sistema de diseño pasa después del focus group").
- **Revisión J4 (2026-11-27):** FG-01 cerrada con 3 personas confirmadas. **Decisión del autor:** el focus group se adelanta del dom 29 nov (J6) a hoy vie 27 nov (J4), 19:00, en su casa. FG-02 pasa a J4 (enviar el mensaje y la prueba de grabación antes de la sesión), FG-03 a J4 y FG-04 a J5. J6 y J7 quedan como holgura. APP-02 sigue en J9, así que nada más se mueve.
- **Revisión J5 (2026-11-28):** FG-04 cerrada (PR #17). **Decisión del autor:** APP-01 deja de depender de DIS-08, porque crear el proyecto y aplicar `DESIGN.md` no usan ninguna decisión del plan de construcción. La dependencia pasa a APP-02, que es donde empiezan las decisiones abiertas de `SPEC.md` §10 (tablas, rutas, componentes y formato del JSON del menú). Las jornadas no cambian.
- **Revisión J5, continuación (2026-11-28):** APP-01 se cerró completa en J5, con `DESIGN.md` aplicado. **Decisión del autor:** la app vive en `web/` y el catálogo pasó a `web/data/catalog.json`, para separar el código de la documentación. J8 queda con DIS-08 y AGT-03. **Decisión del autor:** la v1 queda solo con tema claro y el modo oscuro pasa a APP-06 (P3), sin jornada, para hacerlo solo si sobra tiempo.
- **Revisión J6 (2026-11-29):** AGT-03 se adelanta a J6 y se cierra. **Decisión del autor:** la app se llama **CeroSobra**, porque dice en una palabra la promesa de comprar lo justo y la búsqueda web no encontró otra app ni marca con ese nombre. J8 queda solo con DIS-08.
- **Revisión J6, continuación (2026-11-29):** DIS-08 se adelanta a J6 y se cierra con el [diseño de construcción](docs/superpowers/specs/2026-11-29-build-plan-design.md) y el [plan](docs/superpowers/plans/2026-11-29-cerosobra-build.md), aprobados por el autor. **Decisión del autor:** la app se construye completa (los tres niveles de `SPEC.md` §5.9), con Google Gemini (plan gratuito) como proveedor de IA; lo que sobra de los envases pasa a la semana siguiente (`SPEC.md` v2.1). **Decisión del autor:** se agregan APP-07 (nivel 2, J11) y APP-08 (nivel 3, J12); el primer despliegue se hace al cerrar APP-03 para tener una versión segura para el video, y se vuelve a desplegar al cerrar cada nivel. Para no pasar la capacidad de J11, APP-04 pasa de principal a paralela de J11 y su prueba con una persona real se hace sobre los niveles 1 y 2. **Decisión del autor:** APP-02 se adelanta de J9 a J7 (lun 30 nov), porque sus dependencias ya están cerradas; J8 y J9 quedan como holgura para la fase 1 si se alarga.
- **Revisión J6, cierre (2026-11-29):** APP-02 se cerró en J6, un día antes de lo previsto (PR #23, mergeado en `dev`). DB-01 queda iniciada: la base funciona en local con la rama `dev` de Neon; falta la rama principal y Vercel, que se cierran con el primer despliegue. J7, J8 y J9 quedan como holgura. **Decisión del autor:** APP-03 y el cierre de DB-01 se adelantan de J10 a J7 (lun 30 nov), junto con el primer despliegue en Vercel cuando el autor lo pida. J8, J9 y J10 quedan como holgura para APP-07 y APP-08 o por si la fase 2 se alarga.
- **Revisión J7 (2026-11-30):** APP-03 se cerró en J7, como estaba previsto (PR #25, mergeado en `dev`), con la revisión del autor aplicada. DB-01 sigue iniciada: faltan las migraciones en la rama principal de Neon y la conexión en Vercel, que se cierran con el primer despliegue cuando el autor lo pida. Ninguna jornada se mueve; J8, J9 y J10 siguen como holgura para APP-07 y APP-08. Quedan dos pendientes anotados: lo que hay en casa entre semanas (`pantry.ts`) entra con APP-07, y el botón principal fijo en celular (`DESIGN.md` §6.1) con APP-04.
- **Revisión J7, cierre (2026-11-30):** **Decisión del autor:** primer despliegue en producción (PR #27, `dev → main`) en https://p3-iic-103-g.vercel.app. El autor aplicó las migraciones en la rama `production` de Neon y conectó Neon con Vercel mediante la integración, que crea una rama de Neon para cada Preview. `BETTER_AUTH_URL` solo está en Production, porque en los Preview Better Auth toma la URL de cada despliegue. DB-01 se cierra con el flujo completo probado en producción. VC-01 queda iniciada y se cierra en J11, después de volver a desplegar con APP-07 y de la prueba de APP-04. Ninguna jornada se mueve.
- **Revisión J7, APP-07 (2026-11-30):** APP-07 se adelanta de J11 a J7 y se cierra (PR #29, squash `d1f0dd2` en `dev`), con la fase 3 del plan completa y tres ajustes de la revisión del autor: Mi semana agrupa las comidas por día, Ajustes del hogar avisa los cambios sin guardar con un diálogo y la semana siguiente solo puede empezar cuando termina la actual (se revisará en la prueba de APP-04). Ninguna otra jornada se mueve. **Decisión del autor:** APP-08 se adelanta de J12 a J7 (lun 30 nov), porque su dependencia ya está cerrada; J8 a J10 quedan como holgura por si la fase 4 se alarga. VC-01 sigue iniciada: falta volver a desplegar con APP-07 y la prueba de APP-04.
- **Revisión J7, APP-06 (2026-11-30):** **Decisión del autor:** APP-06 (modo oscuro, P3) se hace en J7 mientras APP-08 sigue en curso, porque había holgura, y se cierra (PR #33, squash `5fa4103` en `dev`). Esto reemplaza la decisión de la revisión J5 de dejar la v1 solo con tema claro: la app sigue al tema del sistema por defecto y tiene un selector Sistema · Claro · Oscuro. Ninguna jornada se mueve. APP-08 sigue en J7 y, antes de mergearla, su rama debe traer `dev` (conflicto en `web/components/app-nav.tsx`, `DESIGN.md`, `docs/diseno/textos-interfaz.md` y `docs/PRUEBAS.md`) y sus pantallas se revisan en tema oscuro.
- **Revisión J7, APP-08 (2026-11-30):** APP-08 se cierra en J7, como quedó adelantada (PR #32, squash `f2544be` en `dev`), con la fase 4 del plan completa. Antes del merge, la rama trajo `dev` con APP-06 y sus pantallas se revisaron en tema oscuro. Tres ajustes de la revisión del autor: la vista por enlace no nombra a quien comparte (la app no sabe cuál persona del hogar es la dueña de la cuenta), el selector de tema va sin la etiqueta "Tema" y el ícono de la app acompaña al nombre "CeroSobra". Con esto la app tiene los tres niveles de `SPEC.md` §5.9. Ninguna jornada se mueve; J8 a J10 siguen como holgura. VC-01 sigue iniciada: falta volver a desplegar con APP-07, APP-08 y APP-06 y la prueba de APP-04.
- **Revisión J7, APP-05 (2026-11-30):** APP-05 se adelanta de J11 a J7, porque su única dependencia (APP-03) ya estaba cerrada, y se cierra (PR #36, squash `3f1780d` en `dev`) con las instrucciones de instalación y ejecución local en el `README.md` de la raíz, probadas sobre un clon nuevo. Ninguna otra jornada se mueve; J11 queda con VC-01 como principal y APP-04 como paralela. **Dato del autor:** la URL de producción pasó a https://cerosobra.vercel.app; el `README.md` ya la usa y VC-01 la toma al cerrarse.
- **Revisión J7, APP-09 (2026-11-30):** **Decisión del autor:** se agrega APP-09 (P3), una portada para quien llega sin sesión, porque la actual se ve aburrida. Se hace en J7 con el tiempo de holgura, con [diseño corto](docs/superpowers/specs/2026-11-30-landing-page-design.md) aprobado. Depende solo de APP-01, que está cerrada. Ninguna otra jornada se mueve: APP-04 sigue como paralela de J11, y el autor la empieza el mar 1 dic.
- **Revisión J7, cierre de APP-09 (2026-11-30):** APP-09 se cierra en J7 (PR #39, squash `7f47952` en `dev`). Tras la revisión del autor, la portada no lleva fotos de stock y suma un selector de tema en el encabezado. **Decisión del autor:** se abre el PR de `dev` a `main` para desplegar APP-09 en producción. APP-07, APP-08, APP-06 y APP-05 ya estaban desplegadas con el PR #38 (merge commit `5172280`), que no se había registrado. VC-01 sigue iniciada hasta la prueba de APP-04 en J11. Ninguna jornada se mueve.
- **Cierre de PWA-01 (2026-12-01):** el [PR #43](https://github.com/dvillas28/CeroSobra/pull/43) se integra en `dev` con el squash `ee53bdf`. El build de Vercel pasó y Daniel confirmó la instalación en Android. El autor difirió la prueba física en iPhone por falta de equipo.
- **Cierre de PWA-02 (2026-12-01).** El [PR #45](https://github.com/dvillas28/CeroSobra/pull/45) se integró en `dev` con el squash `2785a37`. Vercel completó el build y Daniel confirmó que la sesión y el progreso se conservan al volver de Jumbo y reabrir desde el ícono.
- **Consolidación de PWA-03 en APP-04 (2026-12-01).** Daniel confirmó que los cambios guardados en la PWA desde su teléfono se reflejan en la web. Se cancela PWA-03 como tarea independiente con la evidencia del [PR #45](https://github.com/dvillas28/CeroSobra/pull/45) y el [registro de pruebas](docs/PRUEBAS.md#2026-12-01--guía-de-instalación-y-reapertura-pwa-02). APP-04 sigue en J11 y concentra la prueba con una persona real. Si hay un iPhone disponible, se verifica su instalación y apertura desde Inicio como caso opcional.
- **Cierre de ENT-01 (2026-12-01).** ENT-01 se adelanta de J12 a J8, porque sus dependencias estaban cerradas, y se cierra con el [PR #48](https://github.com/dvillas28/CeroSobra/pull/48) (squash `2ea3bf6` en `dev`): `docs/documento-de-diseno.pdf` de 3 páginas, con los diagramas v2 posteriores al focus group. **Decisión del autor:** los diagramas v2 van en archivos nuevos y la tabla de cambios cita los PR donde quedó cada cambio. El PDF lo exporta el autor desde el navegador, porque la exportación sin interfaz no funciona en el entorno del agente. ENT-02 sigue en J12 y ya no espera a ENT-01; depende solo de VC-01. ENT-03 debe confirmar que el PDF de `docs/` es el mismo que se sube a Canvas.
- **Inicio de APP-04 (2026-12-01).** El autor prioriza la revisión responsive y la prueba con una persona real. APP-04 se inicia con la [pauta de prueba](docs/PRUEBAS.md#app-04--responsive-y-prueba-con-una-persona-real) y conserva J11 como fecha de cierre prevista. PWA-04 vuelve al backlog dentro del hito opcional de PWA móvil para dar prioridad a la validación y al cierre del proyecto.
- **Cierre de APP-04 (2026-12-02).** Se cierra en J9 con la sesión de Pao en producción, la revisión en Android y las comprobaciones responsive del autor. La evidencia se registra en [PRUEBAS.md](docs/PRUEBAS.md#app-04--responsive-y-prueba-con-una-persona-real). VC-01 ya cuenta con esta validación.
- **Cancelación de PWA-04 (2026-12-02).** El autor retira los recordatorios del plan por el tiempo disponible y el alcance del proyecto. La decisión queda registrada en [DAN-49](https://linear.app/daniel-villasenor/issue/DAN-49/pwa-04-recordatorios-de-cerosobra).
- **Cierre de VC-01 (2026-12-02).** Se cierra en J9 con la versión del [PR #50](https://github.com/dvillas28/CeroSobra/pull/50), validada en APP-04 y desplegada en producción desde `main` (`a2292a5`). El código de `web/` coincide con `dev`. ENT-02 queda desbloqueada y usará esa versión para grabar. Los registros de entrega se incorporarán en `dev`. [Comprobaciones](docs/PRUEBAS.md#2026-12-02--validación-de-producción-vc-01)
- **Cierre de ENT-02 (2026-12-02).** ENT-02 se adelanta de J12 a J9, porque VC-01 se cerró el mismo día, y se cierra con el [video en YouTube](https://youtu.be/oDt3Rgi5Z8U) (no listado). **Decisión del autor:** grabar en una sola toma con la cámara en un recuadro y cortar después, siguiendo un [guion por bloques](docs/entrega/guion-video.md) con frases fijas de entrada y salida. La toma original duró 7:00,9; se recortaron 0,2 s al inicio y 1,0 s al final, sin cortar la voz, y quedó en 6:59,7. El margen es de 0,3 s: no se vuelve a editar sin medir la duración. El archivo vive en `docs/entrega/privado/`, fuera del repo. ENT-03 queda desbloqueada.
- **Cierre de ENT-03 (2026-12-02).** ENT-03 se adelanta de J13 a J9, porque ENT-01 y ENT-02 estaban cerradas, y se cierra con la [revisión final](docs/PRUEBAS.md#2026-12-02--revisión-final-ent-03): sin secretos en el historial, PDF de 3 páginas en `docs/`, los 3 accesos aceptados y producción igual al `web/` de `main` y `dev`. ENT-04 se adelanta también a J9 y se cierra ese día: el autor entregó en Canvas lo de la [lista de entrega](docs/entrega/canvas.md). Con esto quedan cerradas todas las tareas del plan. **Condición:** el merge de `dev` a `main` que lleva estos registros cambia solo documentación; si antes del plazo entra a `main` algo que toque `web/`, se repite la comparación con Vercel.
- **Ruta crítica larga:** DIS-01 → DIS-02 → DIS-06 → FG-02 → FG-03 → FG-04 → APP-02 → APP-03 → APP-04 → VC-01 → ENT-02. Un día de retraso en cualquiera de ellas empuja el video al último día.
- **Focus group (FG-00):** se hace (decidido en J2). Con 3 personas el techo del entregable baja de 20 a 14 puntos; los 13 puntos del reporte en el documento no cambian. El riesgo restante es que alguna de las 3 personas falle hoy; si pasa, el dom 29 nov (J6) queda libre como fecha de respaldo.
- **Bonus encadenados:** DB-01 y VC-01 dependen de que APP-03 esté funcionando. Si la app se atrasa, priorizar los entregables obligatorios (ENT-01, ENT-02).
- **Catálogo:** un SKU inexistente vacía el carrito completo (ver `docs/investigacion/jumbo-carrito-por-url.md`). **Mitigado (2026-11-26):** CAT-01 quedó verificado antes de APP-03 (81/81 SKU en un enlace de invitado). Volver a correr `node scripts/catalog/verify.mjs` y probar el enlace antes del video (ENT-02), con la skill `catalogo-sku-jumbo`.
- **`AGENTS.md` (ajuste 2026-11-24):** AGT-03 se cierra cuando `AGENTS.md` no tenga ningún `<!-- TODO -->`. Los TODO restantes dependen del nombre de la app, de `DESIGN.md` (DIS-05), de los wireframes (DIS-06) y del proyecto Next.js (APP-01), así que su cierre pasa a J8 *(2).
- **Credenciales:** la clave de la IA y de la base de datos van solo en variables de entorno. Subirlas al historial significa nota 1,0.
