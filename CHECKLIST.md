# Checklist — Proyecto 3 IIC103G

Fuente de verdad del **avance**. Una tarea se marca como completada solo con evidencia verificable (commit, archivo, enlace o resultado). El plan, las fechas y las dependencias están en [`PLANIFICACION.md`](PLANIFICACION.md).

Cada fila tiene un issue en el proyecto de Linear [P3 IIC103G](https://linear.app/daniel-villasenor/project/p3-iic103g-4a9d9a9d8ffa), con el mismo ID al inicio del título. La skill `revision-planificacion` mantiene Linear al día con este archivo. Si no coinciden, manda este archivo.

**Estados:** ✅ completada · 🟡 iniciada · ⬜ no iniciada · ⛔ bloqueada · ⚪ cancelada

## Preparación

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| INV-01 | Leer documentos del ramo, transcribir y resumir | ✅ | `docs/` y `docs/README.md`, commit `4307027` | 2026-11-24 |
| INV-02 | Evaluar la idea y verificar el carrito de Jumbo por enlace | ✅ | `docs/investigacion/jumbo-carrito-por-url.md`, commit `d395fed` | 2026-11-24 |
| INV-03 | Revisar los términos de uso de Jumbo | ✅ | [Revisión de los términos publicados](docs/investigacion/jumbo-carrito-por-url.md#6-revisión-de-los-términos-de-jumbo-inv-03) | 2026-11-24 |
| AGT-01 | Instalar al menos 5 skills de terceros | ✅ | brainstorming, frontend-design, shadcn, show-me y wireframer en `.agents/skills`, `skills-lock.json`, commit `654f6a8` | 2026-11-24 |
| AGT-02 | Skills propias `autocommitear` y `revision-planificacion` | ✅ | commits `20ff323` y `866fd2a` | 2026-11-24 |
| PLN-01 | Crear `PLANIFICACION.md` y `CHECKLIST.md` | ✅ | commit `0329669` | 2026-11-24 |
| GH-01 | Dar acceso al repo a `naquiroz`, `edipizarro` y `olguitab` | ✅ | Invitaciones de colaborador enviadas a los 3 (Settings → Collaborators, pendientes de aceptar; se verifica en ENT-03) | 2026-11-24 |
| GH-02 | Estrategia de ramas, rama `dev` y rulesets de GitHub | ✅ | Sección Git de `AGENTS.md` (commit `d6decaa`); rama `dev` en `origin`; rulesets `main` (solo merge commit) y `dev` (solo squash, bypass admin) activos; rebase desactivado | 2026-11-24 |

## Diseño

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| DIS-01 | Brainstorming y `SPEC.md` v1 | ✅ | `SPEC.md` aprobado por el autor tras brainstorming y revisión de un agente constructor | 2026-11-24 |
| DIS-02 | Diagrama de flujo de pantallas con IA | ✅ | `docs/diseno/flujo-pantallas/` (Mermaid + SVG, generado con `show-me` y revisado por el autor) | 2026-11-25 |
| DIS-03 | Diagrama de organización de la app | ✅ | `docs/diseno/organizacion/`: modelo de datos (va en el PDF) y arquitectura (opcional), generados con `show-me` | 2026-11-25 |
| DIS-04 | Moodboard | ✅ | `docs/MOODBOARD.md` con 8 referencias de planificadores de comida y `docs/diseno/moodboard/` (tablero HTML + PNG para el PDF), reunido y generado con IA; evidencia en `docs/evidencia-ia.md` | 2026-11-25 |
| DIS-05 | Sistema de diseño `DESIGN.md` | ✅ | `DESIGN.md` v1 (paleta y tipografía del moodboard con contraste AA medido, reglas por componente y bloque CSS para shadcn), escrito con `frontend-design` y aprobado por el autor; registro en `docs/evidencia-ia.md`. Se revisa en FG-04 | 2026-11-27 |
| DIS-06 | Wireframes computador y celular | ✅ | `docs/diseno/wireframes/`: prototipo clickeable de 9 pantallas (computador y celular) y 22 capturas, generado con `wireframer` y revisado por el autor; sirve de prototipo para FG-02 | 2026-11-25 |
| DIS-07 | Textos de interfaz | ✅ | `docs/diseno/textos-interfaz.md` (textos por pantalla, errores y estados sin pantalla, revisados contra `AGENTS.md`), aplicados al prototipo local y publicado (versión 2); prueba en `docs/PRUEBAS.md` | 2026-11-26 |
| DIS-08 | Plan de construcción | ✅ | Skill `writing-plans` instalada (`skills-lock.json`); [diseño de construcción](docs/superpowers/specs/2026-11-29-build-plan-design.md) (decisiones de `SPEC.md` §10, con revisión de un agente constructor) y [plan](docs/superpowers/plans/2026-11-29-cerosobra-build.md) de 27 tareas en 6 fases, aprobados por el autor; `SPEC.md` v2.1; registro en `docs/evidencia-ia.md`. Rama `docs/build-plan` | 2026-11-29 |
| CAT-01 | Catálogo curado v1 con SKU verificados | ✅ | `data/catalog.json` (81 entradas verificadas en su ficha), `docs/catalogo/platos-base.md` (36 platos) y `scripts/catalog/` (search, verify, coverage); probado con carrito de invitado (81/81 productos; granel `qty=1` = un tramo) en `docs/PRUEBAS.md`. PR #11, commit `c1868aa` | 2026-11-26 |

## Preparación del agente

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| AGT-03 | `AGENTS.md` v1 y `CLAUDE.md` | ✅ | `CLAUDE.md` importa `AGENTS.md`, que ya no tiene ningún `<!-- TODO -->`: reglas de código, diseño, Datos y Jumbo, Git, prohibiciones y Tareas y Skills (commits `b6b0761`, `d6decaa`); estructura y comandos de `web/` con APP-01; nombre de la app (**CeroSobra**) elegido por el autor con `brainstorming` y búsqueda web, aplicado en `AGENTS.md`, `docs/diseno/textos-interfaz.md` v3 y `web/app/`; registro en `docs/evidencia-ia.md` y prueba en `docs/PRUEBAS.md` | 2026-11-29 |
| AGT-04 | `docs/evidencia-ia.md` | ✅ | `docs/evidencia-ia.md` creado con la entrada de DIS-02; se completa con cada pieza (DIS-03, DIS-04, DIS-06). Sin skill `evidencia-ia` por decisión del autor | 2026-11-25 |
| AGT-05 | Skill `catalogo-sku-jumbo` | ✅ | `.agents/skills/catalogo-sku-jumbo/SKILL.md`, alineada con `data/catalog.json` y `scripts/catalog/`; skill adicional escrita con IA (el mínimo de 2 propias lo cubre AGT-02, confirmado por el profesor); registro en `docs/evidencia-ia.md`. PR #12, commit `902d44b` | 2026-11-26 |
| AGT-06 | Skill `enlace-carrito-jumbo` | ✅ | `.agents/skills/enlace-carrito-jumbo/SKILL.md` (cálculo de envases y granel, formato del enlace, 7 casos con carrito de invitado); skill adicional escrita con IA; registro en `docs/evidencia-ia.md`. PR #12, commit `902d44b` | 2026-11-26 |

## Focus group

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| FG-00 | Decidir si se hace el focus group | ✅ | Decisión del autor: se hace el dom 29 nov (FG-01 a cargo del autor) | 2026-11-25 |
| FG-01 | Reclutar al menos 5 personas | ✅ | 3 personas confirmadas por el autor (meta ajustada a 3, decisión del 2026-11-26). Sesión fijada para el vie 27 nov, 19:00, en la casa del autor, presencial y grabada sin caras; hora y lugar en `docs/focus-group/mensaje-participantes.md` y `docs/focus-group/README.md` | 2026-11-27 |
| FG-02 | Preparar propuesta y prototipo | ✅ | `docs/focus-group/`: propuesta, pauta con preguntas abiertas, consentimiento, checklist de grabación y mensaje para participantes; prototipo publicado con los textos de DIS-07. Hora y lugar completados (vie 27 nov, 19:00, casa del autor); mensaje enviado a las 3 personas y equipo preparado según `grabacion.md` (autor). Prueba de grabación de 1 minuto hecha al comenzar la sesión (checklist de `grabacion.md` completo) | 2026-11-27 |
| FG-03 | Realizar y grabar la sesión | ✅ | Sesión del vie 27 nov con 3 personas (consentimiento grabado a las 20:28, video de 28:51). Observaciones en `docs/focus-group/pauta.md`; extracto de 6:20 armado con `ffmpeg` según `docs/focus-group/extracto.md` y aprobado por el autor. El video, el extracto y la transcripción quedan en `docs/focus-group/privado/` (ignorado por Git); el extracto se sube a Canvas con ENT-04. PR #16 | 2026-11-27 |
| FG-04 | Reporte y cambios al `SPEC.md` | ✅ | `docs/focus-group/reporte.md` (participantes, observaciones, respuesta a las dudas de la v1, cambios, lo que no se cambió y limitaciones); `SPEC.md` v2 (fecha por día, invitados por comida, repetir el menú, lista por categoría e imprimible, criterio de tiempo del flujo); textos nuevos en `docs/diseno/textos-interfaz.md` v2; registro en `docs/evidencia-ia.md` | 2026-11-28 |

## Aplicación (bonus)

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| APP-01 | Proyecto Next.js + shadcn | ✅ | Proyecto en `web/`: Next.js 16 + shadcn (`base-nova`, Base UI, `lucide-react`) y Tailwind v4. `DESIGN.md` aplicado: tokens de color y radio en `web/app/globals.css`, Fraunces y Atkinson Hyperlegible Next con `next/font`, escala tipográfica y variantes de `Button`; solo tema claro. Lint, typecheck y build sin errores; pruebas en `docs/PRUEBAS.md`. El catálogo pasó a `web/data/catalog.json` y `AGENTS.md` tiene la estructura y los comandos | 2026-11-28 |
| APP-02 | Datos del hogar y menú semanal con IA | ✅ | PR #23 (squash `d667510` en `dev`), fase 1 del [plan](docs/superpowers/plans/2026-11-29-cerosobra-build.md): cuentas con Better Auth, Neon + Drizzle con migraciones, primer uso en 3 pasos (personas con porción, rutina, inicio con invitados), menú con Gemini (`gemini-3.5-flash-lite`) validado por código con las reglas 1 a 5 y reintentos, recetario y pantalla del menú. 94 pruebas de `web/lib/` con Vitest; lint, typecheck y build sin errores; pruebas en el navegador en `docs/PRUEBAS.md` (Tasks 8 a 11 y correcciones de la revisión del autor) | 2026-11-29 |
| APP-03 | Lista de compras y enlace al carrito de Jumbo | ✅ | PR #25 (squash `fea13df` en `dev`), fase 2 del [plan](docs/superpowers/plans/2026-11-29-cerosobra-build.md) (Tasks 12 a 16): `category` en las 81 entradas del catálogo, lista con destinos, sobrantes, "Ya lo tengo", básicos e imprimir, enlace al carrito validado contra el catálogo, pantalla del carrito con aviso y "Ver ficha" como plan B, y registro de compra que guarda una sola fila ante un doble clic. 126 pruebas de `web/lib/`; lint, typecheck y build sin errores; pruebas en el navegador en `docs/PRUEBAS.md`, con carrito de invitado (15 productos, 23 unidades). Tras la revisión del autor, la confirmación de "Copiar enlace" ya no cambia el tamaño de la tarjeta | 2026-11-30 |
| APP-07 | Nivel 2: la semana en marcha | ✅ | PR #29 (squash `d1f0dd2` en `dev`), fase 3 del [plan](docs/superpowers/plans/2026-11-29-cerosobra-build.md) (Tasks 17 a 22): lo que hay en casa entre semanas (`pantry.ts`, con perecibles de una semana) y carrito con solo lo que falta, Mi semana con la comida de hoy, invitados y sobrantes, "Comí afuera" con platos pendientes, correr un pendiente con cascada y control de versión, cambiar plato desde el recetario o con IA, semana siguiente con los pendientes primero y "Repetir el menú de la semana pasada", y Ajustes del hogar (personas, rutina y máximo de repeticiones). 166 pruebas de `web/lib/`; lint, typecheck y build sin errores; pruebas en el navegador en `docs/PRUEBAS.md`. Tras la revisión del autor: comidas agrupadas por día en Mi semana, diálogo de cambios sin guardar en Ajustes del hogar y la semana siguiente empieza cuando termina la actual | 2026-11-30 |
| APP-08 | Nivel 3: enlaces compartidos y datos del cuerpo | ✅ | PR #32 (squash `f2544be` en `dev`), fase 4 del [plan](docs/superpowers/plans/2026-11-29-cerosobra-build.md) (Tasks 23 a 25): enlaces compartidos en Ajustes del hogar con permisos, duración de 1 a 30 días, copiar, revocar y "Ver como lo ve la casa"; vista por enlace sin cuenta (`/h/[token]`) con Mi semana, Menú, Lista, Carrito, Comí afuera, Correr y Cambiar plato según los permisos, y aviso de enlace vencido o revocado; regla 8: cada Server Action usable por un enlace revisa el permiso y la vista no lee datos del cuerpo ni de la cuenta; porción con datos del cuerpo calculada en el navegador, que solo se guardan con consentimiento, con borrar por persona y retirar el consentimiento. 191 pruebas de `web/lib/`; lint, typecheck y build sin errores; pruebas en el navegador en `docs/PRUEBAS.md`, con las pantallas revisadas en tema oscuro. Tras la revisión del autor: la vista por enlace no nombra a nadie, el selector de tema no lleva la etiqueta "Tema" y el ícono de la app acompaña al nombre | 2026-11-30 |
| APP-04 | Responsive y prueba con una persona real | ⬜ | | |
| APP-05 | Instrucciones de instalación y ejecución | ✅ | PR #36 (squash `3f1780d` en `dev`): sección "Instalación y ejecución local" en el `README.md` de la raíz (requisitos, clonar e instalar, las 5 variables de `web/.env.example` con su origen, `npm run db:migrate`, `npm run dev`, tabla de comandos y carrito de invitado). Probada en orden sobre un clon nuevo: instalación, migraciones, 191 pruebas, `npm run dev` leyendo Neon y creación de una cuenta que llega al primer uso; lint, typecheck y build sin errores; registro en `docs/PRUEBAS.md` | 2026-11-30 |
| DB-01 | Base de datos conectada | ✅ | La app lee y escribe en Neon con Drizzle y migraciones en `web/drizzle/` (PR #23). Las migraciones están aplicadas en la rama `production` de Neon (autor), y la integración Neon ↔ Vercel entrega `DATABASE_URL` a Production (rama `production`) y a cada Preview (rama propia). Las credenciales solo están en `web/.env.local` y en las variables de Vercel (`web/.env.example` lista los nombres). Flujo completo probado en producción, con cuenta, menú, "Ya lo tengo" y compra guardados en la base, en `docs/PRUEBAS.md` | 2026-11-30 |
| VC-01 | Despliegue en Vercel | 🟡 | Primer despliegue en producción en https://p3-iic-103-g.vercel.app (hoy https://cerosobra.vercel.app, según el autor) desde `main` (PR #27, merge commit `3422347`), con Root Directory `web` y las variables de entorno en Vercel; flujo del nivel 1 probado en producción en `docs/PRUEBAS.md`. Segundo despliegue con APP-07, APP-08, APP-06 y APP-05 (PR #38, merge commit `5172280`); APP-09 se despliega con el PR de `dev` a `main` del 2026-11-30. Falta la prueba de APP-04 | |
| APP-06 | Modo oscuro (P3, si sobra tiempo) | ✅ | PR #33 (squash `5fa4103` en `dev`), con [diseño](docs/superpowers/specs/2026-11-30-dark-mode-design.md) y [plan](docs/superpowers/plans/2026-11-30-dark-mode.md): paleta oscura "Tinta de noche" en `web/app/globals.css` y `DESIGN.md` §2.5, con contraste AA verificado por una prueba de Vitest (`web/lib/theme-tokens.test.ts`); selector Sistema · Claro · Oscuro con `next-themes` (grupo en la barra lateral, menú en el celular), que sigue al sistema por defecto y no parpadea al cargar; la impresión queda siempre en tema claro. 175 pruebas de `web/lib/`; lint, typecheck y build sin errores; pruebas en el navegador en `docs/PRUEBAS.md`, con todas las pantallas revisadas en ambos temas | 2026-11-30 |
| APP-09 | Portada (landing page) | ✅ | PR #39 (squash `7f47952` en `dev`), con [diseño](docs/superpowers/specs/2026-11-30-landing-page-design.md) y [plan](docs/superpowers/plans/2026-11-30-landing-page.md): portada para quien llega sin sesión con el título "Que nada de lo que compres quede sin usar", recortes de la app pegados con cinta (menú del martes, fila con destinos y resumen del carrito), 4 pasos con íconos grandes, cierre con "Comí afuera" y selector de tema en el encabezado, sin fotos. Reglas en `DESIGN.md` §6.11 y textos en `docs/diseno/textos-interfaz.md` §0. 192 pruebas de `web/lib/`; lint, typecheck y build sin errores; 7 casos en el navegador en `docs/PRUEBAS.md` (computador, celular a 360 px, tema oscuro, accesibilidad, con sesión, enlaces y tema). Tras la revisión del autor: menos texto, sin fotos de stock y con el selector de tema | 2026-11-30 |

## Entrega

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| ENT-01 | Documento de diseño PDF (3 páginas exactas) | ✅ | `docs/documento-de-diseno.pdf` (3 páginas A4, verificado con `pdfinfo` y `pdffonts`), con fuente en `docs/design-document/` y [diseño](docs/superpowers/specs/2026-12-01-ent-01-design-document-design.md) y [plan](docs/superpowers/plans/2026-12-01-ent-01-design-document.md). Diagramas v2 posteriores al focus group (`flujo-dueno-v2`, `modelo-datos-v2` y `mapa-datos-v2`) registrados en `docs/evidencia-ia.md`. PDF aprobado por el autor; prueba en `docs/PRUEBAS.md`. [PR #48](https://github.com/dvillas28/CeroSobra/pull/48), squash `2ea3bf6` en `dev` | 2026-12-01 |
| ENT-02 | Video (≤ 7 min, cámara visible) | ⬜ | | |
| ENT-03 | Revisión final | ⬜ | | |
| ENT-04 | Entrega en Canvas antes de las 22:00 | ⬜ | | |

## PWA móvil (opcional)

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| PWA-01 | Habilitar la instalación de CeroSobra | ✅ | [PR #43](https://github.com/dvillas28/CeroSobra/pull/43), squash `ee53bdf` en `dev`. Lint, typecheck y build de Vercel aprobados. Daniel instaló y abrió la PWA en Android desde el Preview HTTPS. Prueba física en iPhone diferida por decisión del autor hasta tener equipo. [Registro de pruebas](docs/PRUEBAS.md#2026-12-01--instalación-de-cerosobra-en-el-celular-pwa-01) | 2026-12-01 |
| PWA-02 | Guiar la instalación y revisar el uso desde el ícono | ✅ | [PR #45](https://github.com/dvillas28/CeroSobra/pull/45), squash `2785a37` en `dev`. Build de Vercel aprobado. Daniel confirmó desde el ícono que se conservan la sesión y el progreso al volver de Jumbo. [Registro de pruebas](docs/PRUEBAS.md#2026-12-01--guía-de-instalación-y-reapertura-pwa-02) | 2026-12-01 |
| PWA-03 | Validar el recorrido completo en iPhone y Android | ⚪ | Consolidada en APP-04. El [PR #45](https://github.com/dvillas28/CeroSobra/pull/45) documenta la prueba desde el ícono y el regreso de Jumbo. Daniel confirmó que los cambios hechos en la PWA se reflejan en la web. La instalación y apertura en iPhone físico quedan como caso opcional de APP-04. [Registro de pruebas](docs/PRUEBAS.md#2026-12-01--guía-de-instalación-y-reapertura-pwa-02) | 2026-12-01 |

## Mejora posterior al hito de PWA

| ID | Tarea | Estado | Evidencia | Fecha |
|---|---|---|---|---|
| PWA-04 | Recordatorios de CeroSobra | ⬜ | | |
