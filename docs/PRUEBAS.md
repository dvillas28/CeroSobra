# Pruebas en el navegador

Registro de las pruebas que exige `AGENTS.md`: cada funcionalidad se prueba en el navegador y se anota el caso, los pasos, el resultado esperado y el resultado obtenido. Las pruebas con personas reales (bonus de la app) también se registran aquí.

## APP-04 · Responsive y prueba con una persona real

### Sesión con Pao · 2026-12-02

- **Entorno.** CeroSobra en producción después del [PR #50](https://github.com/dvillas28/CeroSobra/pull/50). Pao hizo el recorrido en un PC HP y exploró la PWA en un Samsung Galaxy A57. Navegador de escritorio sin dato en el apunte.
- **Tiempos.** Configuró un hogar de dos personas en **2 min 38 s**. Tardó **1 min 30 s** desde el hogar configurado hasta abrir Jumbo. Ese tramo incluyó revisar la impresión de la lista.
- **Consigna.** «Imagina que vas a organizar las comidas de tu casa para una semana. Arma un menú y deja lista la compra. Después, imagina que terminaste comiendo afuera en una comida para la que ya tenías los ingredientes».

| Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Configurar el hogar | Entrar con una cuenta nueva. Definir quiénes comen, su rutina y el inicio de la semana. | La persona llega al armado de la semana con la configuración guardada. | Configuró el hogar de dos personas en 2 min 38 s. Encontró limitadas las opciones de «No come». |
| Armar el menú | Generar el menú y revisar qué hay para un día de la semana. | La persona encuentra el día y puede decir qué se cocinará. | Pao llegó al menú semanal y sugirió poder abrir cada plato para leer su receta e imprimir el menú para el hogar. |
| Entender la lista | Abrir la lista, elegir un producto y contar para qué comida sirve. Marcar uno que ya está en casa. | La persona identifica el destino y el producto marcado queda fuera de lo que necesita comprar. | Filtró lo que ya tenía en casa y revisó la vista de impresión de la lista. Identificación de destinos por confirmar. |
| Abrir el carrito | Armar el carrito, abrir Jumbo como invitado y regresar a CeroSobra. | Jumbo recibe la selección y CeroSobra conserva el carrito guardado. Registrar el tiempo hasta que abre Jumbo. | Llegó a Jumbo en 1 min 30 s, incluida la revisión de la impresión. El total que vio en Jumbo le pareció razonable para lo que faltaba comprar. |
| Adaptar la semana | Elegir una comida cubierta por el carrito guardado con otro horario apto más adelante. Marcar «Comí afuera», reubicar el plato y revisar el menú. | La persona encuentra dónde dejar el plato, lo mueve y lo ve en el día y comida elegidos. | Pao marcó «Comí afuera», reubicó el plato y valoró la funcionalidad. |
| Explorar la PWA en Android | Abrir la PWA en el Samsung Galaxy A57, recorrer las secciones y comparar los datos con la versión en navegador. | El contenido se lee bien y los datos coinciden con los del navegador. | Pao exploró varias secciones, dijo que se leía todo bien y confirmó que los datos coincidían con los del navegador. |
| Instalar en iPhone (opcional) | Si hay un iPhone físico, abrir la versión HTTPS en Safari, agregar CeroSobra a Inicio y abrirla desde el ícono. | La app se abre en su propia ventana desde Inicio. | Pendiente si hay equipo |

**Comentarios de Pao**

- Encontró muy restringidas las opciones de «No come». Buscó interiores de animales y guatitas.
- Esperaba poder tocar un plato y ver su receta. Mencionó «Cookido» y Cookpad como referencias.
- Sugirió poder imprimir el menú semanal para que todos en la casa sepan qué hay para comer.
- Encontró pequeño el texto del aviso sobre el recálculo de la lista al cambiar un plato.
- A «¿Qué paso te costó más?», respondió que ninguno en particular.

**Otras observaciones de la sesión**

- Considerar los implementos y herramientas disponibles en la cocina al armar el menú con IA.
- «Más variación de tiempo al final».
- Explorar una conexión con «Cookido», por ejemplo mediante una API.

### Revisión responsive

| Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Recorrido principal | Recorrer primer uso, Mi semana, Menú, Lista, Carrito y el flujo de «Comí afuera» a 375 px y 1280 px. | Contenido y controles legibles dentro del ancho. En celular se ve un día a la vez en Rutina y una tarjeta por día en Menú. | ✅ Daniel confirmó que el recorrido se ajustó al resultado esperado a 375 y 1280 px. En la sesión, el contenido también se vio claro en el PC HP y en la PWA del Galaxy A57. |
| Cabecera estrecha | Abrir Menú a 320 px con la sesión iniciada. | La cabecera y sus controles caben sin desplazamiento horizontal. | ✅ Daniel confirmó que a 320 px la cabecera se veía como se esperaba. |
| Acción principal de la lista | Abrir Lista en celular y desplazarse hasta el final. | «Armar carrito en Jumbo» queda accesible sobre la barra inferior y el contenido final se puede leer completo. | ✅ Daniel confirmó que la posición del botón y la visibilidad del contenido quedaron conforme a lo esperado. |

- **Verificaciones.** Pasaron `npm run lint`, `npm run typecheck` y las 192 pruebas de `npm run test`. El [build de Vercel del PR #50](https://vercel.com/dvillasc-8007s-projects/cerosobra-iic1103g/5ofZgnkcEgvfoPRajDc6aWUSHSEr) pasó en `1f9df1b`, con el mismo código de `web/` que esta rama. El build local quedó bloqueado primero al solicitar Google Fonts y, al repetir con red, por la restricción de Turbopack al abrir un puerto interno.

## 2026-12-02 · Revisión final (ENT-03)

- **Qué se probó:** que el repositorio, el PDF y producción estén listos para entregar en Canvas (ENT-04), con las referencias remotas actualizadas (`git fetch`). `main` en `a2292a5` y `dev` en `ebe89cd`.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Sin archivos de secretos en el historial | Listar todos los archivos agregados en cualquier rama (`git log --all --diff-filter=A --name-only`) y buscar `.env`, `secret`, `credential`, `.pem` y `.key` | Solo aparece `web/.env.example` | ✅ Solo `web/.env.example`, con los nombres de las 5 variables y sin valores en ninguna versión. `.gitignore` excluye `.env*` y las carpetas `privado/` |
| 2 | Sin claves en el historial | Buscar en `git log --all -p` cadenas con forma de clave: conexión Postgres con contraseña, `npg_`, `sk-`, `ghp_`, `github_pat_`, `AKIA`, `AIza`, `BETTER_AUTH_SECRET=` con valor y llaves privadas | Ninguna coincidencia | ✅ Ninguna coincidencia |
| 3 | PDF en `docs/` | `pdfinfo docs/documento-de-diseno.pdf` y `sha256sum` | 3 páginas, el mismo archivo que se sube a Canvas | ✅ 3 páginas A4. SHA-256 `57fc6a183ea82f0c8bc6655713b39d0b19d8a3b166ea13f8dc4a12e3a19bc6a5`, anotado en la [lista de entrega](entrega/canvas.md) |
| 4 | Accesos al repo (GH-01) | `gh api repos/dvillas28/CeroSobra/collaborators` e `invitations` | `naquiroz`, `edipizarro` y `olguitab` como colaboradores, sin invitaciones pendientes | ✅ Los 3 aceptaron. No quedan invitaciones pendientes |
| 5 | Código igual a Vercel | Revisar el estado de Vercel del último commit de `main` y comparar `web/` entre `main` y `dev` | Despliegue exitoso del mismo commit de `main` y salida vacía en la comparación | ✅ [Vercel](https://vercel.com/dvillasc-8007s-projects/cerosobra-iic1103g/6yk4ZNTcR26HskjtQyXuBiTZLY8r) en `success` para `a2292a5`. `git diff --stat origin/main origin/dev -- web/` sin cambios: lo que falta por llevar a `main` es solo documentación |
| 6 | Producción en línea | Pedir `/`, `/manifest.webmanifest`, `/sign-in` y `/sign-up` en https://cerosobra.vercel.app | HTTP 200 | ✅ HTTP 200 en las 4 rutas |
| 7 | Archivos de video fuera del repo | Medir con `ffprobe` el extracto del focus group y el video final, y confirmar que sus carpetas están en `.gitignore` | Ambos de 7:00 o menos y sin versionar | ✅ Extracto de 6:20 (380 s) y video de 6:59,7 (419,7 s), ambos en carpetas `privado/` ignoradas por Git |

- **Condición para que siga valiendo:** el merge de `dev` a `main` que lleva estos registros cambia solo documentación. Si antes del plazo entra a `main` algo que toque `web/`, se repiten los casos 5 y 6.

## 2026-12-02 · Video del proyecto (ENT-02)

- **Qué se probó:** el video final ([YouTube, no listado](https://youtu.be/oDt3Rgi5Z8U)), grabado por el autor sobre [CeroSobra en producción](https://cerosobra.vercel.app) (versión de VC-01) según [`docs/entrega/guion-video.md`](entrega/guion-video.md). El archivo queda en `docs/entrega/privado/`, fuera del repo.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Duración | `ffprobe -show_entries format=duration` sobre la toma editada | Menos de 7:00 | ❌ Primera versión: 420,9 s (7:00,9) |
| 2 | Recorte sin cortar la voz | Medir el audio de los bordes con `silencedetect` y `volumedetect`; recortar con `ffmpeg -ss 0.2 -to 419.9` | La voz queda completa y la duración baja de 7:00 | ✅ 419,7 s (6:59,7), con video y audio de la misma duración. La voz empieza a los 0,25 s y termina cerca de los 419,3 s |
| 3 | Enlace sin permisos | Abrir el enlace en una ventana privada del navegador | El video se reproduce sin iniciar sesión y la plataforma muestra menos de 7:00 | ✅ Confirmado por el autor |
| 4 | Lista previa a la grabación | Revisar la lista "Antes de grabar" del guion | Pestañas en orden, ventana privada nueva para Jumbo, `verify.mjs` sin errores, correo de prueba, celular proyectado, sin credenciales en pantalla y zoom al 125 % | ✅ Los 7 puntos marcados por el autor |
| 5 | Revisión del video final | Revisar la lista "Después de grabar" del guion | La cámara se ve en todos los cortes y ningún cuadro muestra claves, `.env` ni paneles de Neon o Vercel | ✅ Confirmado por el autor |

## 2026-12-02 · Validación de producción (VC-01)

- **Entorno.** [CeroSobra en producción](https://cerosobra.vercel.app), merge `a2292a5` de [PR #50](https://github.com/dvillas28/CeroSobra/pull/50) en `main`. Es la versión validada en la sesión de APP-04 y la que se usará para grabar ENT-02.

| Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Build de Preview | Revisar el estado del PR #50 en GitHub. | Vercel completa el build del PR. | ✅ [Preview exitoso](https://vercel.com/dvillasc-8007s-projects/cerosobra-iic1103g/5ofZgnkcEgvfoPRajDc6aWUSHSEr) en `1f9df1b`. |
| Despliegue de producción | Revisar el estado de Vercel para el merge en `main` y solicitar la portada y `/manifest.webmanifest` en producción. | Despliegue exitoso y ambos recursos disponibles. | ✅ [Vercel completó el despliegue](https://vercel.com/dvillasc-8007s-projects/cerosobra-iic1103g/6yk4ZNTcR26HskjtQyXuBiTZLY8r) en `a2292a5`. La portada y el manifiesto respondieron HTTP 200. |
| Recorrido en el navegador | Revisar la sesión de Pao en producción y las comprobaciones responsive de APP-04. | La persona arma el menú, llega a Jumbo como invitada y adapta su semana. | ✅ Pao configuró el hogar, llegó a Jumbo y reubicó un plato con «Comí afuera». [Sesión de APP-04](#app-04--responsive-y-prueba-con-una-persona-real) |
| Coincidencia con el repo | Ejecutar `git diff --exit-code origin/main origin/dev -- web` con las referencias remotas actualizadas. | El código de la app coincide con el de producción. | ✅ Salida vacía y código 0 al comparar `main` (`a2292a5`) con `dev` (`43bfea5`). |

## 2026-12-01 · Documento de diseño en PDF (ENT-01)

- **Qué se probó:** `docs/documento-de-diseno.pdf`, exportado por el autor desde el navegador (Chrome 158, "Guardar como PDF", A4, sin márgenes) a partir de `docs/design-document/design-document.html`. Brave y Firefox sin interfaz no funcionaron en el entorno del agente, así que el agente revisó las imágenes de cada exportación y el autor aprobó la tercera.
- **Iteraciones:** en la primera exportación se cortaban el mapa de datos (página 1) y la tabla de diferencias (página 3). En la segunda se cortaba el pie de la página 1. La tercera quedó completa.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Extensión exacta | `pdfinfo docs/documento-de-diseno.pdf` | `Pages: 3` y tamaño A4 | ✅ `Pages: 3`, 594.96 × 841.92 pts (A4) |
| 2 | Tipografías | `pdffonts docs/documento-de-diseno.pdf` | Fraunces y Atkinson Hyperlegible Next incrustadas | ✅ Ambas con `emb yes`. Arimo aparece incrustada solo en el texto de los diagramas SVG (fuente de Mermaid) |
| 3 | Nada cortado | Revisar las 3 páginas como imagen | Cada página termina con su pie ("1 de 3", "2 de 3", "3 de 3") y no se corta ninguna figura ni tabla | ✅ Los tres pies se ven completos |
| 4 | Las 6 partes del enunciado §2.1 | Buscar cada parte en el PDF | Flujo, otro diagrama, moodboard con lo que se tomó, wireframes, focus group con aprendizaje y cambios, y diferencias con clases | ✅ Secciones 1 a 6, en ese orden |
| 5 | Rúbrica del entregable 1 | Cotejar cada subcriterio con el PDF | Flujo con IA, mapa de datos con IA, 8 referencias con lo que se tomó, 4 wireframes (computador y celular), quiénes participaron, qué se aprendió y cambió, diferencias justificadas y remisión al anexo de IA | ✅ Cada subcriterio tiene su lugar. El anexo (`docs/evidencia-ia.md`) se cita en el pie de la página 3 |
| 6 | Afirmaciones verificables | Cotejar números y PR con el repositorio | 3 personas y 28:51 (`docs/focus-group/reporte.md`), 81 productos (`web/data/catalog.json`), PR #17, #23, #25 y #29 con sus cambios | ✅ Coinciden. El PR #17 trae `SPEC.md` v2 y `textos-interfaz.md`, el #23 los invitados, el #25 la categoría e "Imprimir lista" y el #29 "Repetir el menú de la semana pasada" |
| 7 | Reglas de `AGENTS.md` | Leer el PDF completo | Español de Chile, sin precios ni calorías como función, sin nombres de participantes y colores de `DESIGN.md` | ✅ Precios y calorías solo aparecen como lo que la app no hace; los participantes son P1 a P3 |

## 2026-12-01 · Guía de instalación y reapertura (PWA-02)

- **Entorno.** Chromium de vista previa con un perfil de invitado, Next.js local con Webpack y una cuenta temporal en Neon de desarrollo. Se simularon la identificación de iPhone y Android, el evento de instalación y la propiedad `navigator.standalone`. El menú de prueba tenía un plato con arroz y camote.

| Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Primer menú | Abrir Menú con un plato por armar. Completar el menú y volver a abrirlo con identificación de iPhone y escritorio. | El aviso aparece en móvil cuando el menú está listo. | ✅ El aviso estuvo ausente con un plato pendiente de generar y en escritorio. Apareció con el menú listo en móvil. |
| Guía manual | Abrir «Instalar CeroSobra» desde el aviso a 320 px en modo iPhone. Repetir desde Ajustes en modo Android. | La guía muestra los pasos de la plataforma y cabe dentro de su contenedor. | ✅ Se desplegaron los pasos de Safari y Chrome según correspondía. El aviso cabe a 320 px. A ese ancho, la cabecera móvil existente desborda 26 px. |
| Diálogo del navegador | Simular `beforeinstallprompt`, tocar «Instalar CeroSobra» y repetir la acción. Simular otro evento cuyo diálogo falla. | Se usa el evento una vez y los pasos manuales aparecen cuando no hay diálogo disponible. | ✅ La primera acción llamó al diálogo simulado una vez. La segunda mostró la guía y el evento que falló también abrió los pasos manuales. |
| Instalación y descarte | Simular modo independiente. Volver al modo navegador, ocultar el aviso, recargar y entrar a Ajustes. | El aviso queda oculto en ambos casos. Ajustes conserva la acción en el navegador. | ✅ La simulación de modo independiente ocultó el aviso. El descarte sobrevivió a la recarga y Ajustes conservó «Instalar CeroSobra». Un `appinstalled` simulado reemplazó la acción de Ajustes por el estado de instalación. |
| Regreso desde Jumbo | Marcar arroz como «Ya lo tengo», armar el carrito y abrir Jumbo desde CeroSobra como invitado. Volver a la pestaña de CeroSobra. | Se abre Jumbo y el carrito guardado sigue visible en CeroSobra. | ✅ Jumbo abrió en otra pestaña sin iniciar sesión. CeroSobra conservó el carrito con un envase de camote y mostró «Guardamos tu compra». |
| Reapertura en navegador | Cerrar la pestaña de CeroSobra. Abrir `/` en otra pestaña del mismo perfil y volver a Lista. | La sesión vigente abre «Mi semana» y se conserva el cambio guardado. | ✅ Abrió «Mi semana» sin iniciar sesión de nuevo. El arroz seguía marcado. |
| Reapertura desde el ícono | En el Preview de Vercel del PR #45, abrir CeroSobra desde Inicio, guardar un cambio, abrir Jumbo como invitado, volver y relanzar desde el ícono. | La app conserva la sesión vigente y el cambio guardado. | ✅ Daniel confirmó en su teléfono que conservó la sesión y el cambio guardado tras volver de Jumbo y reabrir desde el ícono. |
| Cambios de la PWA visibles en la web | Abrir la PWA instalada en el teléfono, guardar un cambio y comprobarlo en la versión web. | La versión web muestra el cambio guardado desde la PWA. | ✅ Daniel confirmó que los cambios hechos en la PWA desde su teléfono se reflejan correctamente en la web. |

- **Verificaciones.** Lint, typecheck y 192 tests pasaron. Los dos checks del PR #45 pasaron en `ccf5baa`, incluido el build completo del [Preview de Vercel](https://vercel.com/dvillasc-8007s-projects/cerosobra-iic1103g/5TUxisdzsE6jRHRtm2gfmBHm1V3N). En local, Turbopack falló al abrir un puerto interno (`Operation not permitted`). Webpack compiló las rutas de PWA-02 en modo selectivo y se detuvo en el build completo por la importación de `node:crypto` de la pantalla de enlaces compartidos, presente en `dev`.

## 2026-12-01 · Instalación de CeroSobra en el celular (PWA-01)

- **Entorno:** Chromium de vista previa, Next.js local con `npm run dev -- --webpack` y `http://127.0.0.1:3100` como origen seguro de loopback.
- **Verificaciones:** `npm run lint` y `npm run typecheck` pasaron. El build local quedó bloqueado al abrir un puerto interno de Turbopack. El intento con `--webpack` falló en la importación de `node:crypto` desde el formulario de enlaces compartidos, presente en la base de la rama. Vercel completó el build y el [despliegue de Preview](https://vercel.com/dvillasc-8007s-projects/cerosobra-iic1103g/9n67oj2dzsEqzYTP7CF5cLtaqt72) tras configurar `BETTER_AUTH_SECRET` para ese entorno.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Manifiesto detectable | Abrir `/sign-in`, buscar el enlace `rel="manifest"` y cargarlo | HTTP 200, `application/manifest+json`, nombre CeroSobra, inicio `/` y `display: standalone` | ✅ Coincide y el navegador informa que el contexto es seguro |
| 2 | Íconos de instalación | Cargar los tres PNG del manifiesto y el enlace `apple-touch-icon`. Decodificar las imágenes en el navegador | HTTP 200 y dimensiones declaradas de 192 × 192, 512 × 512, 512 × 512 recortable y 180 × 180 para iPhone | ✅ Los cuatro PNG se cargan y coinciden sus dimensiones |
| 3 | Instalación en Android | En Chrome de Android, abrir el Preview HTTPS, elegir **Instalar** y abrir CeroSobra desde Inicio | Se ve el ícono de CeroSobra y la app abre en su propia ventana | ✅ Daniel confirmó la instalación y apertura en su Android |
| 4 | Instalación en iPhone | En Safari de iPhone, abrir el Preview HTTPS, agregar CeroSobra a Inicio y abrirla desde el ícono | Se ve el ícono de CeroSobra y la app abre en su propia ventana | Diferida por el autor hasta disponer de un iPhone |

## 2026-11-26 · Textos de interfaz en el prototipo (DIS-07)

- **Qué se probó:** `docs/diseno/wireframes/index.html` servido en local y abierto en el navegador de vista previa (Chromium, 1280 × 800), en computador y celular.
- **Lint y build:** no aplican, porque el prototipo es HTML estático y la app todavía no existe (APP-01).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Alias vacío en el primer uso | Paso 1 → borrar el alias de Persona 1 → "Continuar a la rutina" | Aparece "Escribe un alias para cada persona para continuar." y no se avanza | ✅ Aparece el mensaje y se queda en el paso 1 |
| 2 | Alias completo | Escribir "Cami" → "Continuar a la rutina" | Pasa al paso 2 y el mensaje se oculta | ✅ Pasa a la rutina sin mensaje |
| 3 | Botón de quitar persona | Ver la ficha de Persona 1 | El botón dice "Quitar persona" | ✅ |
| 4 | Copiar el enlace del carrito | Carrito listo → "Copiar enlace" | Confirmación "Copiaste el enlace del carrito." | ✅ |
| 5 | Copiar un enlace compartido | Ajustes del hogar → "Copiar enlace" | Confirmación "Copiaste el enlace. Compártelo con tu casa." | ✅ |
| 6 | Permisos no habilitados en la vista compartida | Ajustes → "Ver como lo ve la casa" → Mi semana y Lista | Los avisos dicen cómo seguir: "Si los necesitas / lo necesitas, pídeselo a Cami." | ✅ En las dos pantallas |
| 7 | Ayuda de la rutina en celular | Celular → Primer uso, paso 2 | La ayuda incluye "Sin apuro: sin límite." | ✅ |
| 8 | Errores de JavaScript | Recargar y recorrer los casos 1 a 7 | Consola sin errores | ✅ Consola vacía |

La versión publicada del prototipo (https://claude.ai/artifact/EUgkGccgu8Vu2SvwbNuqXu, versión 2) recibió los mismos cambios con el mismo script.

## 2026-11-26 · Catálogo curado v1 con carrito de invitado (CAT-01)

- **Qué se probó:** los 81 SKU de `data/catalog.json` y el significado de `qty` en productos a granel, en el navegador de vista previa con perfil incógnito (carrito de invitado, sin cuenta). Antes de cada caso se borraron el almacenamiento y las cookies del sitio, y al terminar se dejó el carrito vacío.
- **Lint y build:** no aplican, porque todavía no existe el proyecto Next.js (APP-01). Los scripts se probaron ejecutándolos: `node scripts/catalog/verify.mjs` (81/81 coinciden con su ficha) y `node scripts/catalog/coverage.mjs` (sin errores).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Todos los SKU del catálogo | Abrir el enlace que imprime `verify.mjs` (81 SKU, `qty=1` cada uno) | El carrito carga los 81 productos; un agotado puede aparecer como "no disponible" | ✅ "81 productos (81 unidades)", sin productos no disponibles |
| 2 | Granel con `qty=1` | Abrir `/?sku=18784,10583&qty=1,1` (camote a granel, tramo de 0,5 kg; trutro, tramo de 0,85 kg) | Saber si `qty=1` es un tramo o 1 kg | ✅ Camote 500 g y trutro 850 g: `qty=1` es un tramo |
| 3 | Granel con `qty=3` | Abrir `/?sku=18784&qty=3` | 3 tramos = 1,5 kg | ✅ Camote 1.5 kg |


## 2026-11-28 · Base del proyecto Next.js + shadcn en `web/` (APP-01, base)

- **Qué se probó:** la página inicial de `web/` con `npm run dev`, abierta en el navegador de vista previa en computador (1536 × 960) y en celular (iPhone SE, 375 × 667).
- **Lint, typecheck y build:** `npm run lint`, `npm run typecheck` y `npm run build`, ejecutados desde `web/`, terminan sin errores ni advertencias.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | La página carga | Abrir `http://localhost:3000/` | Título "[Nombre]" y el texto "Configura tu hogar una vez: después solo armas la semana" | ✅ |
| 2 | Idioma del documento | Leer el atributo `lang` de `<html>` | `es-CL` | ✅ |
| 3 | Celular sin scroll horizontal | Cambiar a iPhone SE | El contenido cabe a lo ancho | ✅ Sin desborde |
| 4 | Errores en la consola | Recargar y revisar la consola y la red | Sin errores; todas las peticiones con 200 | ✅ Solo el aviso de HMR conectado |
| 5 | Catálogo en su nueva ruta | `node scripts/catalog/coverage.mjs` desde la raíz | Lee `web/data/catalog.json` y entrega la cobertura | ✅ |

## 2026-11-28 · Sistema de diseño aplicado a la app (APP-01, cierre)

- **Qué se probó:** una ruta temporal (`/design-check`, borrada después de la prueba) con un título de sección, un nombre de plato, los cuatro botones y una etiqueta de destino, más la página inicial. Se usó el navegador de vista previa en computador (1280 × 800) y en celular (375 × 667), y se leyeron los estilos calculados.
- **Lint, typecheck y build:** sin errores ni advertencias del proyecto, ejecutados desde `web/`.

| # | Caso | Pasos | Resultado esperado (`DESIGN.md`) | Resultado obtenido |
|---|---|---|---|---|
| 1 | Fondo y texto | Leer `body` | Papel `#FAF7F0` y tinta `#1F2A24`, Atkinson Hyperlegible Next | ✅ `rgb(250,247,240)` y `rgb(31,42,36)`, Atkinson cargada |
| 2 | Botón principal | Leer "Armar carrito en Jumbo" | Hierba `#3E7C59`, texto papel en 700, 44 px de alto, radio 8 px | ✅ |
| 3 | Botón secundario | Leer "Cambiar plato" | Hoja `#FFFDF8`, borde de campo `#7F8B82`, texto tinta | ✅ |
| 4 | Enlace | Leer "Ver ficha" | Texto hierba oscura `#2F6347` subrayado, sin fondo | ✅ |
| 5 | Destructivo | Leer "Quitar persona" | Hoja, borde y texto tomate oscuro `#A8432F` | ✅ |
| 6 | Foco visible | Enfocar el botón principal con teclado | Anillo de 2 px en hierba con 2 px de separación | ✅ `0 0 0 2px` papel + `0 0 0 4px` hierba |
| 7 | Etiqueta de destino | Leer "lun cena" | Fondo brote `#E4EFE7`, texto hierba oscura, radio 4 px | ✅ |
| 8 | Títulos y platos | Leer `h2` y `.text-dish` | Fraunces con `SOFT 50`; 24 px y 20 px | ✅ |
| 9 | Título de pantalla en celular | Página inicial a 375 px | Fraunces 600, 28/34 px; margen lateral de 16 px; sin scroll horizontal | ✅ |
| 10 | Título de pantalla en computador | Página inicial a 1280 px | 32/38 px; margen lateral de 32 px; ancho máximo de 1120 px | ✅ |
| 11 | Consola | Revisar la consola y la red | Sin errores; todas las peticiones con 200 | ✅ |

## 2026-11-29 · Nombre de la app en `web/` (AGT-03)

- **Qué se probó:** la página inicial de `web/` con `npm run dev`, abierta en el navegador de vista previa en computador (1536 × 960) y en celular (iPhone SE, 375 × 667).
- **Lint, typecheck y build:** `npm run lint`, `npm run typecheck` y `npm run build`, ejecutados desde `web/`, terminan sin errores ni advertencias.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Nombre en la página | Abrir `http://localhost:3000/` | Título "CeroSobra" en Fraunces | ✅ |
| 2 | Nombre en la pestaña | Leer `document.title` | "CeroSobra" | ✅ |
| 3 | Celular sin scroll horizontal | Cambiar a iPhone SE | El título cabe a lo ancho | ✅ Sin desborde |

## 2026-11-29 · Cuentas con correo y contraseña (APP-02, Task 8)

- **Qué se probó:** las pantallas `/sign-up` y `/sign-in` y la protección de rutas, con `npm run dev` y la rama `dev` de Neon, en el navegador de vista previa (1536 × 960). Cuenta de prueba `prueba-app02@cerosobra.test`. La pantalla `/onboarding/people` todavía no existe (Task 9), así que el caso 1 comprueba solo la ruta de llegada.
- **Lint, typecheck, pruebas y build:** `npm run lint`, `npm run typecheck`, `npm run test` (69 pruebas) y `npm run build`, ejecutados desde `web/`, terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Crear cuenta | `/sign-up` → correo nuevo y contraseña de 8 caracteres → "Crear cuenta" | Entra con sesión y llega a `/onboarding/people`; se crea un solo hogar para la cuenta | ✅ Llega a `/onboarding/people`; la base tiene 1 hogar para la cuenta |
| 2 | Correo ya usado | Cerrar sesión → `/sign-up` con el mismo correo → "Crear cuenta" | "Ese correo ya tiene una cuenta. Inicia sesión con él." | ✅ |
| 3 | Contraseña corta | `/sign-up` con contraseña de 7 caracteres → "Crear cuenta"; además, `POST /api/auth/sign-up/email` directo con 7 caracteres | "Usa una contraseña de al menos 8 caracteres."; el servidor también la rechaza | ✅ Mensaje en pantalla; el servidor responde 400 `PASSWORD_TOO_SHORT` |
| 4 | Contraseña equivocada | `/sign-in` con la contraseña mala → "Iniciar sesión" | "El correo o la contraseña no coinciden. Revísalos y vuelve a intentarlo." | ✅ Mensaje bajo los campos, con ícono y borde en tomate |
| 5 | Ruta protegida sin sesión | Sin sesión, abrir `/week` | Redirige a `/sign-in` | ✅ |
| 6 | Volver a entrar | `/sign-in` con la contraseña correcta | Llega al primer paso pendiente (`/onboarding/people`) sin crear otro hogar | ✅ Sigue habiendo 1 hogar |

## 2026-11-29 · Primer uso, paso 1: personas (APP-02, Task 9)

- **Qué se probó:** `/onboarding/people` con la cuenta de prueba, en el navegador de vista previa en computador (1536 × 960) y en celular (iPhone SE, 375 × 667). Lo guardado se revisó con una consulta a la rama `dev` de Neon. La pantalla `/onboarding/routine` todavía no existe (Task 10), así que el caso 6 comprueba solo la ruta de llegada.
- **Lint, typecheck, pruebas y build:** `npm run lint`, `npm run typecheck`, `npm run test` (79 pruebas) y `npm run build`, ejecutados desde `web/`, terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Alias vacío | Hogar nuevo → "Continuar a la rutina" sin escribir alias | "Escribe un alias para cada persona para continuar." y no avanza | ✅ Mensaje bajo el campo Alias |
| 2 | Hogar sin personas | "Quitar persona" → confirmar "Quitar persona" → "Continuar a la rutina" | Pide confirmación ("¿Quitas a … de tu casa? También sale de la rutina.") y luego "Agrega al menos una persona para continuar." | ✅ |
| 3 | Confirmación al agregar | Alias "Cami", Vegetariano → "Agregar persona" | "Agregaste a Cami a tu casa." y su ficha cerrada dice "Normal · porción normal (1,0×) · vegetariano" | ✅ |
| 4 | Alias repetido | Segunda persona con alias "cami" → "Agregar persona" | "Ya hay una persona llamada Cami. Usa otro alias para distinguirlas." | ✅ |
| 5 | Porción en palabras y a mano | Seba con "Come harto"; Flo "Niño o niña" con porción a mano "0,6" (con coma) | Seba: "grande (1,25×)"; Flo: "pequeña (0,6×)" | ✅ |
| 6 | Alimento que no come y guardado de 3 personas | Flo: buscar "champi" → "Champiñones" → "Continuar a la rutina" | Llega a `/onboarding/routine`; la base guarda 3 personas en orden, Flo con `factor_source = manual`, `0.60` y `champinones` | ✅ |
| 7 | Volver al paso | Abrir `/onboarding/people` de nuevo → "Editar a Flo" | Las 3 fichas cargan y la porción a mano aparece como "0,6" | ✅ |
| 8 | Celular | iPhone SE | Una columna, botones a todo el ancho, sin scroll horizontal; el indicador muestra solo el nombre del paso actual | ✅ |

## 2026-11-29 · Primer uso, pasos 2 y 3: rutina e inicio de la semana (APP-02, Task 10)

- **Qué se probó:** `/onboarding/routine` y `/onboarding/start` con el hogar de prueba (Cami, Seba y Flo), en computador (1280 × 900) y celular (iPhone SE, 375 × 667). Lo guardado se revisó con consultas a la rama `dev` de Neon. El caso "nadie come en casa" y el de "solo invitados" también están cubiertos por `lib/week-builder.test.ts`. La pantalla `/week/menu` todavía no existe (Task 11), así que el caso 7 comprueba la ruta de llegada y la base.
- **Lint, typecheck, pruebas y build:** `npm run lint`, `npm run typecheck`, `npm run test` (91 pruebas) y `npm run build`, ejecutados desde `web/`, terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Grilla en computador | Abrir el paso 2 | Columnas con fecha ("lun 30 nov" … "dom 6 dic"), bloques Almuerzo y Cena, "Cami come en casa" con una casilla por día y "Tiempo para cocinar"; por defecto todos en casa y normal | ✅ |
| 2 | Cambiar tiempo y asistencia | Desmarcar a los 3 el mar 1 dic al almuerzo; tocar 2 veces el tiempo de los almuerzos de lunes a viernes | El tiempo pasa normal → sin apuro → rápido; el `aria-label` dice "Tiempo para cocinar del lun 30 nov, almuerzo: rápido. Toca para cambiarlo." | ✅ |
| 3 | Celular, un día a la vez | iPhone SE → botón "mar" | Tarjeta "mar 1 dic" con almuerzo (rápido, nadie marcado) y cena; sin scroll horizontal | ✅ El estado se conserva al cambiar de tamaño |
| 4 | Guardar la rutina | "Continuar al inicio de la semana" | Llega a `/onboarding/start`; la base tiene 14 `routine_slot` (almuerzos de semana `quick`) y asistencia en 13 comidas | ✅ |
| 5 | Resumen de la semana | Paso 3 → primer día lun 30 nov | "lun 30 nov – dom 6 dic", "13 comidas en casa", "1 almuerzo sin nadie en casa" | ✅ |
| 6 | Errores del paso 3 | Máximo de repeticiones 0; luego 25 invitados en una comida | "Elige cuántas veces se puede repetir un plato, entre 1 y 7." y "Indica entre 0 y 20 invitados por comida." | ✅ |
| 7 | Comida solo con invitados y crear la semana | 2 invitados el mar 1 dic al almuerzo → el resumen sube a 14 → "Armar menú de la semana" | Va a `/week/menu`; la base tiene 1 semana activa con 14 comidas, el martes al almuerzo con 2 invitados y 0 personas, y los 12 básicos marcados como "ya lo tengo" | ✅ |

## 2026-11-29 · Menú semanal con IA y pantalla del menú (APP-02, Task 11)

- **Qué se probó:** el flujo completo desde `/onboarding/start` hasta `/week/menu` con Gemini real (`gemini-3.5-flash-lite`), el hogar de prueba (Cami vegetariana; Flo no come champiñones) y la rama `dev` de Neon, en computador (1280 × 900) y celular (iPhone SE). Los platos guardados se revisaron con consultas a la base. Para los casos 5 y 6 se dejaron sin plato comidas del fin de semana directamente en la base (dato de prueba).
- **Lint, typecheck, pruebas y build:** `npm run lint`, `npm run typecheck`, `npm run test` (92 pruebas) y `npm run build`, ejecutados desde `web/`, terminan sin errores. El typecheck se corrió después de detener `npm run dev`, porque el servidor de desarrollo deja tipos generados desfasados en `.next/dev/` al crear rutas nuevas mientras corre.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Armar el menú | Paso 3 → "Armar menú de la semana" | Mientras corre: "Armando tu menú con lo que hay en el catálogo…"; luego `/week/menu` con "Tu menú está listo. Revísalo y cambia lo que no te guste." y 14 platos | ✅ Unos 6 s; 14 platos y 8 recetas en el recetario |
| 2 | Reglas en los platos | Revisar en la base los ingredientes de cada comida | Ninguna comida con Cami lleva carne, cerdo, pescado ni mariscos; ninguna lleva champiñones; los almuerzos rápidos duran 20 min o menos; ningún plato se repite más de 2 veces | ✅ El pastel de choclo es sin carne; el único plato con pollo es el almuerzo del mar 1 dic, que es solo de invitados |
| 3 | Comida solo con invitados | Ver el mar 1 dic al almuerzo | Tiene plato y muestra "2 invitados" sin fichas de persona | ✅ |
| 4 | Mismo plato | Ver los platos repetidos | Etiqueta "Mismo plato" con ícono y la ayuda "se repite como máximo 2 veces en la semana" | ✅ |
| 5 | IA caída | Dejar sin plato el dom 6 dic, poner `GEMINI_MODEL` inexistente → "Volver a armar el menú" | Mientras corre: "Armando las comidas que faltan…"; luego "No pudimos conectarnos para armar el menú. Revisa tu conexión y vuelve a intentarlo." y las comidas quedan "Sin plato todavía." | ✅ |
| 6 | Reintento | Restaurar el modelo → "Volver a armar el menú" | Se arman solo las comidas sin plato; las demás no cambian; vuelve "Tu menú está listo…" | ✅ Unos 8 s |
| 7 | Grilla y celular | Ver el menú a 1280 px y en iPhone SE | Una tarjeta por día (3 columnas a 1280 px, 1 en celular); barra lateral en computador y barras superior e inferior en celular; sin scroll horizontal | ✅ La grilla 7 × 2 se dejó desde 1536 px porque a 1280 px el nombre del plato no cabía (`DESIGN.md` §6.2) |

**Limitación observada:** en un reintento, la IA llamó "Tortilla de acelga" a un plato hecho con espinaca (la acelga no está en el catálogo). Los ingredientes sí son del catálogo y cumplen las reglas; el prompt ahora pide que el nombre mencione solo ingredientes de su lista, pero eso no se puede validar por código.

## 2026-11-29 · Correcciones de la revisión del autor (APP-02)

- **Qué se probó:** las dos observaciones del autor, en `/onboarding/people` y `/onboarding/routine`, en computador (1280 × 900).
- **Lint, typecheck, pruebas y build:** `npm run lint`, `npm run typecheck`, `npm run test` (94 pruebas) y `npm run build`, ejecutados desde `web/`, terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Letra en la porción a mano | Editar a Flo → porción a mano "abc" → "Continuar a la rutina" (también con "Agregar persona") | "Revisa la porción de Flo: escribe un número entre 0,4 y 1,6." bajo "Porción a mano", con el campo en tomate; el Alias no se marca | ✅ Antes el mensaje aparecía bajo el Alias |
| 2 | Error en una persona cerrada | Porción "2" en Flo con la ficha cerrada → "Continuar a la rutina" | Se abre la ficha de Flo con el mensaje bajo su porción | ✅ |
| 3 | "Sin apuro" en la rutina | Poner los 14 tiempos en "sin apuro" | Las 7 columnas de días siguen del mismo ancho (98 px) y todos los botones tienen el mismo alto, en una línea | ✅ Antes "sin apuro" ensanchaba su columna y desplazaba la tabla |

## 2026-11-30 · Lista de compras, "Ya lo tengo" e imprimir (APP-03, Task 15)

- **Qué se probó:** `/week/list` y `/week/list/print` con la semana activa del autor (lun 30 nov – dom 6 dic, menú armado con Gemini) y la rama `dev` de Neon, en computador (1536 × 960) y celular (iPhone 12 Pro). La prueba se hizo el lun 30 nov a las 11:45 (hora de Chile), así que todas las comidas de la semana contaban.
- **Lint, typecheck, pruebas y build:** `npm run lint`, `npm run typecheck`, `npm run test` (126 pruebas) y `npm run build`, ejecutados desde `web/` con el servidor de desarrollo detenido, terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Ver la lista | Abrir "Lista de compras" | Productos agrupados por categoría (Frutas y verduras → Congelados), cada uno con envase, ×N, etiquetas de destino (3 y "+N más") y "Te sobrarán ~…"; los básicos aparte, marcados y con la etiqueta "Básico"; resumen "15 productos van al carrito · 5 marcados" | ✅ Se corrigió "Te sobrarán ~0 unidades" (un sobrante menor que 1 ya no se muestra) y el `aria-label` "1 envases" |
| 2 | Marcar "Ya lo tengo" | Marcar Cebolla → recargar | La fila pasa a fondo harina con "Ya lo tienes · no va al carrito" y conserva sus destinos; el resumen baja a 14 / 6; tras recargar sigue marcada | ✅ |
| 3 | Dos pestañas | Desmarcar Cebolla en una segunda pestaña → recargar la primera | La primera pestaña muestra Cebolla desmarcada y el resumen 15 / 5 | ✅ |
| 4 | Desmarcar un básico | Desmarcar Sal | Sal muestra ×1 y pasa al carrito (16 productos) | ✅ |
| 5 | Todo marcado | Marcar los 16 productos que quedaban | "0 productos van al carrito"; "Armar carrito en Jumbo" desactivado con "Marcaste todo como "ya lo tengo", así que no hay nada para el carrito. Desmarca lo que te falte para armarlo." | ✅ Luego se volvió al estado inicial (15 / 5) |
| 6 | Imprimir | "Imprimir lista" | `/week/list/print` con la lista por categoría y la cantidad de envases, sin SKU ni enlaces a Jumbo; la navegación y los botones llevan `print:hidden` | ✅ No se abrió el diálogo de impresión del navegador |
| 7 | Celular | Ver la lista en iPhone 12 Pro | Una columna, barras superior e inferior con la pestaña "Lista" activa, sin scroll horizontal | ✅ El botón principal queda al final de la página y no fijo sobre la barra inferior (`DESIGN.md` §6.1); queda para el responsive de APP-04 |

## 2026-11-30 · Carrito listo y registro de compra (APP-03, Task 16)

- **Qué se probó:** "Armar carrito en Jumbo" desde `/week/list`, la pantalla `/week/cart` y el enlace en Jumbo con carrito de invitado (perfil incógnito del navegador, sin iniciar sesión). Las compras se contaron con una consulta a la tabla `purchase` de la rama `dev` de Neon.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Doble clic | Con 0 compras en la semana, dos clics seguidos en "Armar carrito en Jumbo" (en el mismo instante, antes de que el botón se desactive) | Se abre `/week/cart` y la base tiene una sola fila en `purchase` | ✅ 1 fila con 15 productos |
| 2 | Pantalla del carrito | Ver `/week/cart` | Indicador en el paso 3; "Abrir carrito en Jumbo" (único botón principal), "Copiar enlace", el enlace visible, el aviso "Revisa tu carrito: Jumbo puede omitir productos no disponibles." antes de la lista, "Lista enviada (15 productos)" con "para lun cena, …" y "Ver ficha"; "Guardamos tu compra…" con "Ir a Mi semana" y "Volver a la lista" | ✅ La lista enviada salía en el orden de los SKU; se ordenó por categoría, como la lista |
| 3 | Copiar enlace | "Copiar enlace" | "Copiaste el enlace del carrito." en su propia línea, bajo el enlace, sin mover los botones ni cambiar el tamaño de la tarjeta | ✅ Tras la revisión del autor: antes el mensaje aparecía bajo el botón, ensanchaba su columna y agrandaba la tarjeta; ahora la línea queda reservada (tarjeta de 178 px y botón de 164 px, antes y después de copiar) |
| 4 | Carrito de invitado | Abrir el enlace en el perfil incógnito | Jumbo carga los 15 productos con sus cantidades (suma de `qty` = 23) | ✅ "15 productos (23 unidades)" |

## 2026-11-30 · Primer despliegue en producción (DB-01 y VC-01)

- **Qué se probó:** el flujo del nivel 1 en https://p3-iic-103-g.vercel.app, desplegado desde `main` (PR #27), con la rama `production` de Neon conectada por la integración Neon ↔ Vercel. Se usó una cuenta de prueba nueva (`prueba-produccion-20261130@example.com`) en el perfil incógnito del navegador, en computador (1280 × 800).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Portada | Abrir la URL de producción | Portada de CeroSobra con "Crear cuenta" e "Iniciar sesión" | ✅ |
| 2 | Crear cuenta | "Crear cuenta" con correo y contraseña | `POST /api/auth/sign-up/email` responde 200 y se abre `/onboarding/people`, así que Better Auth y la base de producción funcionan | ✅ |
| 3 | Primer uso | Una persona ("Prueba", adulto, normal) → rutina por defecto → inicio lun 30 nov | Cada paso guarda y avanza; el resumen dice "lun 30 nov – dom 6 dic · 14 comidas en casa" | ✅ |
| 4 | Menú con Gemini | "Armar menú de la semana" | "Tu menú está listo. Revísalo y cambia lo que no te guste." y ninguna comida "Sin plato todavía" | ✅ |
| 5 | Lista | "Ver lista de compras" | Secciones por categoría y básicos; "22 productos van al carrito · 3 marcados" | ✅ |
| 6 | "Ya lo tengo" | Marcar y desmarcar Brócoli | El resumen pasa a 21 / 4 y vuelve a 22 / 3 | ✅ |
| 7 | Carrito | "Armar carrito en Jumbo" | `/week/cart` con "Lista enviada (22 productos)", el aviso fijo y un enlace con 22 SKU y 23 unidades | ✅ |
| 8 | Carrito de invitado | Borrar cookies y almacenamiento de jumbo.cl → abrir el enlace | Jumbo carga "22 productos (23 unidades)" | ✅ El primer intento mostró 27 productos (31 unidades), porque el perfil incógnito conservaba el carrito de invitado de la prueba local; después de borrar cookies y almacenamiento, el carrito coincidió con el enlace |

## 2026-11-30 · Favicon de CeroSobra

- **Qué se probó:** el favicon servido por el build local, con una visita a la portada en Firefox y una página de prueba que renderiza el ícono a 16 y 32 px.
- **Lint y build:** `npm run lint` y `npm run build` terminaron sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Favicon de la app | Abrir la portada y revisar el HTML de `/` y `/sign-in`. Solicitar la URL del ícono declarada por cada página. | Ambas páginas declaran un solo favicon y apuntan al mismo SVG. | ✅ Ambas apuntan a `/icon.svg` con el mismo identificador de versión. El recurso responde 200 como `image/svg+xml`. |
| 2 | Lectura a tamaño de pestaña | Cargar el SVG servido en Firefox a 16 × 16 y 32 × 32 px. | Se distinguen los cubiertos cruzados en hierba oscura sobre el fondo brote. | ✅ Se renderizaron ambos tamaños y se distinguieron el símbolo y el fondo. |

## 2026-11-30 · Mi semana, comí afuera, correr plato y lo que hay en casa (APP-07, Tasks 17 a 20)

- **Qué se probó:** `/week`, `/week/meals/[mealId]/ate-out`, `/week/meals/[mealId]/move` y `/week/list` en local, con la rama `dev` de Neon y una cuenta de prueba nueva (`prueba-app07-20261130@example.com`, en el perfil incógnito para no tocar la semana del autor): Cami y Seba, adultos, rutina por defecto, semana lun 30 nov – dom 6 dic armada con Gemini. La prueba se hizo el lun 30 nov entre las 18:20 y las 18:35 (hora de Chile), con la ventana a 647 × 952.
- **Lint, typecheck y pruebas:** `npm run lint`, `npm run typecheck` y `npm run test` (152 pruebas) terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Mi semana antes de comprar | Abrir "Mi semana" | "lun 30 nov – dom 6 dic · quedan 13 comidas", "Armar semana siguiente", "qué hacer hoy", la comida de hoy con "Usa: …", "Comí afuera" (único botón principal) y "Cambiar plato"; las comidas que quedan con quiénes comen, tiempo y minutos; "Todavía no armas el carrito de esta semana." y "Todavía no sobra nada de los envases…" | ✅ |
| 2 | Comí afuera sin marcar a nadie | "Comí afuera" en mar 1 almuerzo → "Marcar comí afuera" sin casillas | "Marca al menos a una persona para continuar." y no se guarda | ✅ |
| 3 | Comí afuera de uno antes de comprar | Marcar a Seba → "Marcar comí afuera" | Vuelve a Mi semana con "Listo. Seba comió afuera: el plato se cocina igual para el resto."; la fila dice "Cami · …" y "Comió afuera: Seba"; en la lista, el spaghetti pasa de "Te sobrarán ~220 g" a "~310 g" (una porción de 90 g menos) | ✅ |
| 4 | Invitados durante la semana | Tres clics rápidos en "+" de dom 6 cena → recargar; luego tres en "−" | Cada clic cuenta y, al recargar, queda el número que se veía | ✅ Antes, dos clics rápidos guardaban 1 en vez de 2; ahora el número cambia al instante y los guardados van en orden |
| 5 | Lista después de comprar | "Armar carrito en Jumbo" → volver a la lista | Todo dice "Ya está en casa", "0 productos van al carrito" y el botón desactivado con "Lo que necesitan las comidas que quedan ya está en casa…" | ✅ La primera vez quedó la carne molida ×1, porque la lista contaba la porción de Seba (que comió afuera antes de comprar); ahora la lista cuenta solo a quienes comen en casa |
| 6 | Mi semana después de comprar | Abrir "Mi semana" | "Carrito armado el lun 30 nov · 33 productos." con "Ver lo que enviaste a Jumbo"; la comida de hoy agrega "Todo ya está en casa."; "En casa" lista los sobrantes de los envases (arroz ~320 g, …) | ✅ |
| 7 | Comí afuera de todos después de comprar | Marcar a Cami y Seba en mar 1 cena (Tortilla de zapallo italiano) | Se abre "El plato quedó pendiente", con el aviso de perecibles (zapallo italiano y cebolla), las comidas posteriores donde cabe y "A la semana siguiente" | ✅ Como la semana está llena, cada opción avisa qué plato pasa a la semana siguiente |
| 8 | Correr con cascada | Elegir "Jueves 3, almuerzo" → "Correr plato" | "Tortilla de zapallo italiano quedó para el jueves 3, almuerzo."; cada plato siguiente se corre una comida y el último (Chuleta de cerdo con puré) queda pendiente para la semana siguiente, con "Correr plato" | ✅ |
| 9 | Dos pestañas a la vez | Abrir "Correr plato" del mismo pendiente en dos pestañas → correr en la primera → correr en la segunda | La segunda no cambia nada, muestra "Alguien cambió la semana mientras la editabas. Revisa cómo quedó y vuelve a intentarlo." y se actualiza con el nuevo pendiente | ✅ |

## 2026-11-30 · Cambiar plato (APP-07, Task 21)

- **Qué se probó:** `/week/meals/[mealId]/change` desde el menú y desde Mi semana, con la misma cuenta de prueba y la compra ya hecha, en computador (1280 × 900).
- **Lint, typecheck y pruebas:** `npm run lint`, `npm run typecheck` y `npm run test` (157 pruebas) terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Pantalla | "Cambiar plato" en el jue 3 almuerzo desde el menú | "Jueves 3, almuerzo · hoy está: Merluza apanada con puré", las reglas ("normal · hasta 45 min", "comen Cami, Seba"), "Del recetario de tu hogar · 13 platos" con las recetas que cumplen, cada una con minutos, veces en el menú (máx. 2), "Aprovecha: …" y "Hay que comprar: …", primero las que usan más de lo que hay en casa; "Generar plato nuevo con IA" como único botón principal y el aviso "Como ya compraste esta semana, el carrito nuevo traerá solo lo que falta." | ✅ La receta actual no aparece |
| 2 | Usar un plato del recetario | "Usar este plato" en Tacos de porotos negros | Vuelve al menú con "Cambiaste a Tacos de porotos negros: la lista se recalculó."; la lista se recalcula y el carrito trae solo lo que falta | ✅ "1 producto va al carrito" (carne molida, porque el Pastel de choclo quedó en la cena del dom 6, que tiene 2 invitados) |
| 3 | Generar con IA | "Generar plato nuevo con IA" en el sáb 5 almuerzo desde Mi semana | Mientras corre: "Buscando un plato que cumpla las reglas de esta comida…"; luego Mi semana con "Cambiaste a Merluza con puré: la lista se recalculó." | ✅ Unos 6 s |
| 4 | Menú con los estados nuevos | Ver el menú | La comida pendiente lleva el borde de tomate y la etiqueta "Pendiente"; ninguna comida sin nadie que coma muestra "No pudimos armar un menú…" | ✅ |

## 2026-11-30 · Semana siguiente, repetir el menú y Ajustes del hogar (APP-07, Task 22)

- **Qué se probó:** `/settings`, `/settings/people`, `/settings/routine` y `/week/new` con la misma cuenta de prueba, que tenía un plato pendiente (Garbanzos con arroz) en la semana lun 30 nov – dom 6 dic, en computador (1280 × 900).
- **Lint, typecheck, pruebas y build:** `npm run lint`, `npm run typecheck`, `npm run test` (164 pruebas) y `npm run build`, ejecutados desde `web/` con el servidor de desarrollo detenido, terminan sin errores.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Ajustes del hogar | Abrir "Ajustes del hogar" en la barra lateral | Personas (Cami y Seba con su porción, "Editar personas"), Rutina ("Editar rutina") y Mismo plato con "Guardar máximo de repeticiones" como único botón principal | ✅ La primera carga mostró un aviso de hidratación de Next porque la barra lateral se editó con el servidor corriendo; después de reiniciar el servidor no volvió a aparecer |
| 2 | Máximo de repeticiones | Escribir 9 → guardar; luego 3 → guardar | Con 9: "Elige cuántas veces se puede repetir un plato, entre 1 y 7."; con 3: "Guardaste el máximo de repeticiones." | ✅ |
| 3 | Editar la rutina | "Editar rutina" → martes almuerzo a "rápido" → "Guardar rutina" | Vuelve a Ajustes con "Guardaste la rutina. Se usa al armar la semana siguiente." | ✅ |
| 4 | Editar personas | "Editar personas" → "Guardar personas" | Vuelve a Ajustes con "Guardaste las personas de tu casa."; hay "Volver a Ajustes del hogar" | ✅ |
| 5 | Semana siguiente | "Armar semana siguiente" en Mi semana | Primer día lun 7 dic (el día después de la semana actual) y el resumen "lun 7 dic – dom 13 dic · 14 comidas en casa · 1 plato pendiente de la semana pasada" | ✅ |
| 6 | Repetir el menú | "Repetir el menú de la semana pasada" | Mientras corre: "Copiando el menú de la semana pasada…"; luego el menú nuevo con el pendiente en la primera comida (lun 7 almuerzo), cada plato en el mismo día y comida, y el martes almuerzo sin plato (Tallarines dura 30 min y ahora es rápido), con "Repetimos el menú de la semana pasada…" y "Volver a armar el menú" | ✅ El pendiente también se copiaba como plato normal de su comida original (mar cena); ahora solo se copian platos que se cocinaron en su comida |
| 7 | Lista con el pendiente | Abrir la lista de la semana nueva | "Ya en casa por un plato pendiente" con los ingredientes de Garbanzos con arroz para "Lun almuerzo"; el resto se compra descontando lo que sobra en casa | ✅ La primera vez salió "0 productos van al carrito", porque las comidas que quedaban de la semana anterior (la prueba fue el lunes) no se descontaban de lo que hay en casa; ahora sí y salen 11 productos |
| 8 | Mi semana con el pendiente | Abrir Mi semana | "Próxima comida · lunes 7 · almuerzo" y "Garbanzos con arroz quedó pendiente la semana pasada. Sus ingredientes ya están en casa y lo tienes el lunes 7 en el almuerzo." | ✅ Decía "en la almuerzo"; corregido |
| 9 | Armar con IA | "Armar semana siguiente" → "Armar menú de la semana" | Se cierra la semana anterior y el menú del lun 14 – dom 20 dic queda con 14 platos y "Tu menú está listo…" | ✅ Unos 15 s |

## 2026-11-30 · Revisión del autor: días agrupados en Mi semana (APP-07)

- **Qué se probó:** "Lo que queda de la semana" en `/week`, en computador (1536 × 960) y celular (iPhone 12 Pro), con la cuenta de prueba.
- **Lint, typecheck, pruebas y build:** sin errores (164 pruebas).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Días agrupados | Ver "Lo que queda de la semana" | Cada día aparece una vez a la izquierda ("lun 14 dic"), con su almuerzo y su cena juntos a la derecha, cada uno encabezado por "Almuerzo" o "Cena"; la línea separa días, no comidas | ✅ Antes el día se repetía en cada comida y la línea separaba también el almuerzo de la cena |
| 2 | Celular | Ver la misma sección en iPhone 12 Pro | El día queda arriba de sus dos comidas, sin scroll horizontal | ✅ |

## 2026-11-30 · Revisión del autor: cambios sin guardar en Ajustes del hogar (APP-07)

- **Qué se probó:** `/settings/people` y `/settings/routine` con la cuenta de prueba, en celular (647 × 952).
- **Lint, typecheck, pruebas y build:** sin errores (164 pruebas).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Aviso | "Agregar persona" en Personas | Antes del botón: "Tienes cambios sin guardar. Presiona "Guardar personas" para no perderlos." | ✅ Antes no había ningún aviso y el cambio se perdía al volver |
| 2 | Volver y seguir editando | "Volver a Ajustes del hogar" → "Seguir editando" | Abre el diálogo "¿Sales sin guardar?" con el foco en "Seguir editando"; al tocarlo se cierra y se queda el borrador | ✅ Tras la revisión del autor, el diálogo del navegador se reemplazó por uno con el diseño de la app (`AlertDialog`) |
| 3 | Salir por la navegación | "Menú" en la barra lateral → "Salir sin guardar"; en celular, la pestaña "Lista" con el máximo de repeticiones cambiado | Abre el mismo diálogo y, al salir, va al menú sin guardar; en celular el diálogo ocupa el ancho con los botones uno sobre otro | ✅ |
| 4 | Guardar | Cambiar un tiempo en Rutina → "Guardar rutina" | Aparece el aviso; al guardar vuelve a Ajustes con "Guardaste la rutina…" sin preguntar | ✅ |
| 5 | Sin cambios | Abrir Personas → "Volver a Ajustes del hogar" | Vuelve sin preguntar | ✅ |

## 2026-11-30 · Revisión del autor: la semana siguiente empieza cuando termina la actual (APP-07)

- **Qué se probó:** `/week/new` con la cuenta de prueba, cuya semana activa va del lun 14 al dom 20 dic, en computador (1536 × 960).
- **Lint, typecheck, pruebas y build:** sin errores (166 pruebas, con dos nuevas de `validateWeekStart`).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Fecha por defecto | Abrir "Armar semana siguiente" | Primer día lun 21 dic, que también es el mínimo del calendario | ✅ |
| 2 | Día antes de que termine la semana | Escribir 16 dic → "Armar menú de la semana" | Bajo "Primer día": "La semana siguiente empieza cuando termina la actual. Elige el lun 21 dic o un día posterior para continuar."; no se crea ninguna semana | ✅ Antes se podía elegir y los días que quedaban de la semana actual dejaban de verse en Mi semana |

## 2026-11-30 · Enlaces compartidos y porción con datos del cuerpo (APP-08, Tasks 23 a 25)

- **Qué se probó:** `/settings/links`, `/h/[token]` (Mi semana, menú, lista, comí afuera y cambiar plato), `/settings/people/[personId]` y la sección "Datos del cuerpo" de `/settings`, en local con la rama `dev` de Neon y la cuenta de prueba de APP-07 (`prueba-app07-20261130@example.com`, perfil incógnito), semana lun 14 – dom 20 dic. Computador (1280 × 800) y celular (iPhone 12 Pro). Las páginas por enlace se pidieron también con `curl`, sin cookies, para comprobar que no hace falta sesión y que la respuesta no trae datos de más; las Server Actions se llamaron directamente con su identificador y el token. Lo guardado se revisó con consultas a Neon.
- **Lint, typecheck, pruebas y build:** sin errores (182 pruebas, con las nuevas de `permissions`, `share-token`, `shared-view` y `resolveFactor`).
- **Observación:** durante la prueba, la conexión a Neon falló de forma intermitente (`NeonDbError: fetch failed`, también en consultas sueltas fuera de la app); al recargar, las páginas cargaron. No es un error de esta rama.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Crear enlace sin decir para quién | Ajustes › Administrar enlaces → "Crear enlace" con el campo vacío | "Escribe para quién es el enlace, así lo reconoces después." bajo el campo | ✅ |
| 2 | Crear enlace con permisos por defecto | Escribir "Seba y Flo" (aparece el aviso de cambios sin guardar) → "Crear enlace" | "Creaste el enlace. Cópialo y compártelo con tu casa." y la tarjeta "Seba y Flo · activo · …/h/OJmR3eAv · vence el lun 7 dic · Puede: comí afuera, ya lo tengo"; token de 22 caracteres | ✅ |
| 3 | Vista por enlace | "Ver como lo ve la casa" | Sin Ajustes ni "Armar semana siguiente" ni invitados; aviso "Entraste con el enlace que te compartió Cami. Puedes ver el menú y la lista, y marcar "Comí afuera" y "Ya lo tengo"."; "Estás viendo la semana como el resto de la casa"; solo "Comí afuera" en cada comida; al pie: ""Cambiar plato" y "Armar carrito en Jumbo" no están habilitados en este enlace. Si los necesitas, pídeselo a Cami." | ✅ |
| 4 | Sin sesión y sin datos de más (regla 8) | `curl` sin cookies a `/h/{token}`, `/list`, `/menu`, `/meals/…/ate-out` y `/meals/…/change`, buscando `factor`, `portionFactor`, `restrictions`, `excludedCodes`, `weightKg`, `heightCm`, `email` | Las 5 páginas responden con el aviso del enlace y sin ninguna de esas claves; `/change` muestra el aviso de permiso no habilitado | ✅ |
| 5 | "Ya lo tengo" por enlace | Lista por enlace → marcar Cebolla → recargar sin cookies | Queda "Ya lo tienes · no va al carrito"; sin "Armar carrito en Jumbo" y con su aviso de permiso | ✅ |
| 6 | "Comí afuera" por enlace | Lun 14 almuerzo → marcar a Seba → "Marcar comí afuera" | Vuelve a `/h/{token}` con "Listo. Seba comió afuera: el plato se cocina igual para el resto." | ✅ |
| 7 | Acción no habilitada llamada directamente | Llamar a `changeDish` y `buildCart` con el identificador de la Server Action y el token del enlace | Ambas devuelven el aviso de permiso no habilitado y no cambian nada | ✅ ""Cambiar plato" no está habilitado en este enlace…" y ""Armar carrito en Jumbo" no está habilitado…" |
| 8 | Revocar | "Revocar enlace" → diálogo "¿Revocas el enlace de Seba y Flo?" → "Revocar enlace" | "Revocaste el enlace: quien lo abra verá que ya no está activo"; la tarjeta pasa a "revocado · revocado el lun 30 nov"; `/h/{token}` y un token inventado muestran solo "Este enlace ya no está activo"; `toggleAlreadyHave` con ese token devuelve el mismo aviso | ✅ |
| 9 | Enlace con todos los permisos, en celular | Crear "Abuela" con "Cambiar un plato", "Armar el carrito en Jumbo" y 1 día → abrir en iPhone 12 Pro → Mar 15 almuerzo › Cambiar plato › "Usar este plato" | Barra superior "enlace compartido · Salir" y 3 pestañas; el aviso nombra los 4 permisos; el cambio vuelve a `/h/{token}` con "Cambiaste a Tacos de porotos negros: la lista se recalculó." | ✅ |
| 10 | Datos del cuerpo incompletos | Ajustes › Editar personas › Seba › "Calcular la porción con sus datos (opcional)" → "Guardar porción" vacío | "Completa peso, altura, edad, sexo y actividad para calcular la porción, o elige cuánto come." | ✅ |
| 11 | Sin consentimiento | 82 kg, 180 cm, 28 años, Hombre, Moderada → "Calcular porción" → "Guardar porción" | Calcular no hace peticiones ("Según sus datos, su porción es grande (1,4×)"); la petición al guardar lleva solo `{factor: 1.4, adjusted: false, consent: false}`; en Neon, Seba queda con 1,40 y `factor_source = body`, y `person_body_data` no tiene fila | ✅ |
| 12 | Con consentimiento | Mismos datos con actividad Ligera → marcar "Acepto guardar estos datos…" → "Guardar porción" | La petición lleva el cuerpo; hay fila en `person_body_data`, el hogar queda con consentimiento y el factor lo recalcula el servidor (1,25×); aparece "Datos guardados" | ✅ |
| 13 | Borrar datos | "Borrar sus datos del cuerpo" → confirmar | "Borramos los datos del cuerpo de Seba. Su porción queda en 1,25×."; sin fila y el factor queda | ✅ Primero el formulario conservaba lo escrito y quedaba como "cambios sin guardar" (la página no se reiniciaba); corregido |
| 14 | Guardar personas no pisa la porción | Editar personas → "Guardar personas" | Seba sigue con porción 1,25× | ✅ |
| 15 | Retirar consentimiento | Guardar datos con consentimiento → Ajustes del hogar › "Retirar consentimiento" → confirmar | "Retiraste el consentimiento: borramos los datos del cuerpo de tu hogar. Las porciones quedan como estaban."; sin filas, sin consentimiento y la sección desaparece | ✅ |
| 16 | El enlace no nombra a nadie | Cuenta de prueba: crear "Prueba sin nombre" con los permisos por defecto → abrir `/h/{token}` en un perfil sin sesión → Mi semana y Lista | Aviso "Entraste con un enlace compartido. Puedes ver el menú y la lista, y marcar "Comí afuera" y "Ya lo tengo"."; al pie de Mi semana: "… Si los necesitas, pídeselo a quien te compartió el enlace."; en la Lista: ""Armar carrito en Jumbo" no está habilitado en este enlace. Si lo necesitas, pídeselo a quien te compartió el enlace."; ningún alias del hogar en esos avisos | ✅ Ajustado tras la revisión del autor: antes se mostraba el alias de la primera persona del hogar, que no siempre es quien comparte |
| 17 | Pantallas de APP-08 en tema oscuro (tras traer APP-06 de `dev`) | Cuenta de prueba, "Oscuro" en el selector de tema → `/settings/links`, `/h/{token}` en computador (1280 px) y celular (iPhone SE), `/settings/people/[personId]` guardando datos con consentimiento y la sección "Datos del cuerpo" de `/settings` | Fondos, bordes y textos con los tokens oscuros; etiquetas "activo"/"revocado", franja punteada del enlace, avisos con candado y "Revocar enlace"/"Retirar consentimiento" legibles; el selector de tema aparece también en la vista por enlace (barra lateral y menú del celular, junto a "enlace compartido · Salir") | ✅ Todo con contraste legible; sin colores fijos fuera de los tokens |
| 18 | Selector de tema sin la etiqueta "Tema" (pedido del autor) | Abrir `/week` y `/h/{token}` en computador (1280 px), tema oscuro | Al pie de la barra lateral solo los tres íconos (Sistema, Claro, Oscuro), con el primero alineado con los íconos de la navegación; el grupo sigue llamándose "Tema" para lectores de pantalla | ✅ Sin texto "Tema" visible; íconos alineados a 28 px, como los de la navegación; el grupo se anuncia como "Tema" |
| 19 | Ícono junto a "CeroSobra" (pedido del autor) | `/week` en computador (1280 px) en claro y oscuro, y en celular (375 px); `/h/{token}` en celular a 375 y 360 px; `/h/{token}` con un token inexistente; `/sign-in` sin sesión | El ícono de la pestaña a la izquierda del nombre, centrado con los íconos de la navegación, con los colores del tema; la barra superior de la vista por enlace en una sola línea | ✅ Centro del ícono a 38 px, igual que los íconos del menú; en oscuro, fondo verde profundo y cubiertos verde claro; a 360 px la barra de la vista por enlace se partía en dos líneas, así que ahí el ícono se oculta bajo 400 px y queda en una; aparece en "Este enlace ya no está activo" y en `/sign-in` (revisado en el HTML, porque el navegador tenía sesión). El onboarding usa el mismo componente y no se abrió, porque necesita una cuenta sin hogar |

## 2026-11-30 · Modo oscuro: selector de tema (APP-06, Task 2)

- **Qué se probó:** el selector de tema y el tema oscuro "Tinta de noche" en `/week/menu`, con `npm run dev` en el puerto 3100 y la rama `dev` de Neon. Se usó la cuenta de prueba de APP-07 (Cami y Seba) en el perfil incógnito del navegador de vista previa, en computador (1536 × 960) y en celular (360 × 740).
- **Lint, typecheck, pruebas y build:** sin errores (174 pruebas, con las 8 nuevas de `theme-tokens.test.ts`).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Elegir tema en computador | Barra lateral → "Oscuro" | El tema cambia al instante (fondo `#141B17`), la opción queda marcada (`aria-pressed`) y se guarda en el navegador | ✅ Al cargar por primera vez estaba marcado "Sistema" |
| 2 | Sin destello al recargar | Con "Oscuro" elegido, recargar `/week/menu` | La página nunca se ve en claro: el script de `next-themes` va en el HTML antes de `<main>` y pone la clase `dark` antes de pintar | ✅ El script está antes de `<main>` y la clase `dark` está puesta al cargar el documento. La máquina estaba muy cargada, así que no se pudo limitar la red para verlo con calma |
| 3 | "Sistema" en vivo | Elegir "Sistema" con el sistema emulado en claro → cambiar la emulación a oscuro | La app pasa de claro a oscuro sin recargar y "Sistema" sigue marcado | ✅ |
| 4 | Teclado | Foco en "Sistema" → flecha derecha → Enter | El foco pasa a "Claro" con anillo hierba de 2 px visible y Enter lo elige | ✅ |
| 5 | Celular | Ventana de 360 px → "Cambiar tema" → "Oscuro" | La barra superior no se desborda; el menú muestra Sistema, Claro y Oscuro (44 px cada una), con la elegida marcada; el ícono pasa a la luna | ✅ El menú usa la sombra `rgb(0 0 0 / 0.4)` en oscuro y la tinta en claro |
| 6 | Pantallas sin navegación | Pedir `/`, `/sign-in` y `/sign-up` sin sesión | Cada una trae el script de tema, así que respeta el tema elegido | ✅ Comprobado en el HTML. No se vieron en el navegador para no cerrar la sesión de prueba |
| 7 | Avisos de hidratación | Revisar la consola después de cargar y de cambiar el tema | Sin "Hydration failed" ni avisos de React | ✅ Solo hay avisos de precarga de CSS del servidor de desarrollo, que ya existían |
| 8 | Impresión | En oscuro, abrir `/week/list/print` y revisar las hojas de estilo cargadas | La única regla `.dark` está dentro de `@media screen`, así que al imprimir se usan los tokens claros | ✅ En pantalla se ve oscura; al imprimir usa papel y tinta |

## 2026-11-30 · Modo oscuro: pantallas e impresión (APP-06, Task 3)

- **Qué se probó:** cada página de la app en tema oscuro, con la misma cuenta de prueba y servidor que en la Task 2. En cada página se corrió en el navegador una auditoría que calcula, para cada texto visible, su contraste contra el fondo real (mezclando las transparencias) y busca superficies claras que no respondan al tema. Antes se buscaron en el código colores escritos a mano (`#hex`, `bg-white`, `text-black`, sombras de Tailwind y colores de su paleta): no hay ninguno.
- **Lint, typecheck, pruebas y build:** sin errores (174 pruebas).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Semana y menú | Auditar `/week` y `/week/menu` en computador | Todo texto ≥ 4,5:1 (≥ 3:1 si es grande) y ninguna superficie clara | ✅ 129 textos en `/week`, sin fallas. `/week/menu` revisado también a ojo en la Task 2 |
| 2 | Lista e impresión | Auditar `/week/list` y `/week/list/print`, en computador y en iPhone 12 Pro | Igual que el caso 1; etiquetas de destino, "Ya lo tienes" y casillas marcadas legibles | ✅ 142 y 54 textos sin fallas; la única superficie clara es el botón principal hierba, como corresponde |
| 3 | Semana siguiente y Ajustes del hogar | Auditar `/week/new`, `/settings`, `/settings/people` y `/settings/routine` | Igual que el caso 1; campos y casillas con borde visible | ✅ Sin fallas. Bordes de campos en `#7A887F` (4,72:1 sobre el fondo) |
| 4 | Comida | Auditar `/week/meals/[mealId]/change` y `/ate-out` | Igual que el caso 1 | ✅ Sin fallas. `/move` responde 404 con esa comida porque no está pendiente, y el 404 de Next también sale en oscuro |
| 5 | Diálogo "¿Sales sin guardar?" | `/settings/people` → "Agregar persona" → "Menú" en la barra lateral | El diálogo se ve sobre la pantalla atenuada y lleva la sombra de `DESIGN.md` §4 | ❌ → ✅ El fondo del diálogo usaba `foreground/20`, que en oscuro es tinta clara y **aclaraba** la pantalla. Se agregó el token `--overlay` (tinta al 20 % en claro, negro al 60 % en oscuro) y el diálogo ahora usa `shadow-float`, que antes no tenía. En claro el fondo sigue igual que antes |
| 6 | Impresión | Revisar las hojas de estilo cargadas en `/week/list/print` | El bloque `.dark` solo se aplica en pantalla | ✅ La única regla `.dark` está dentro de `@media screen` |
| 7 | Carrito | Abrir `/week/cart` | — | ⚠️ No se revisó: la cuenta de prueba no ha armado el carrito y la página redirige a la lista. Usa los mismos componentes y tokens que la lista |

Durante la prueba, Neon falló dos veces de forma pasajera (`fetch failed` al leer la sesión) y una vez el servidor de desarrollo no tomó un cambio de archivo, por la carga de la máquina. Se reintentó y se reinició el servidor; no son problemas del tema oscuro.

## 2026-11-30 · Modo oscuro: correcciones de la revisión de la rama (APP-06)

- **Qué se probó:** las correcciones que pidió la revisión final de la rama (un subagente revisor), en `/week` con la misma cuenta de prueba y en el CSS del build de producción.
- **Lint, typecheck, pruebas y build:** sin errores (175 pruebas).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | `color-scheme` al imprimir | Con "Oscuro" elegido, revisar el estilo de `<html>` | `next-themes` ya no escribe `color-scheme` en línea (`enableColorScheme={false}`); lo define `globals.css`, que vuelve a `light` fuera de pantalla | ✅ Sin estilo en línea; `color-scheme: dark` sale del CSS en pantalla. Antes el estilo en línea dejaba el esquema oscuro también al imprimir |
| 2 | Variante `dark:` al imprimir | Buscar en el CSS del build las utilidades `dark:` | Quedan dentro de `@media screen`, como el bloque `.dark` | ✅ Por ejemplo `dark:has-data-checked:border-primary/20` está dentro de `@media screen` |
| 3 | Opción elegida visible | Ver la opción marcada en el grupo "Tema" de la barra lateral | Además del fondo brote, un borde interior de 1 px en hierba (8,52:1 sobre la barra en oscuro; la prueba de tokens lo cubre en los dos temas) | ✅ |

## 2026-11-30 · Instrucciones de instalación y ejecución local (APP-05)

- **Qué se probó:** las instrucciones de la sección "Instalación y ejecución local" del `README.md` de la raíz, siguiéndolas en orden sobre un clon nuevo del repositorio (rama `docs/local-setup-instructions`) en una carpeta temporal, con Node 22.19. Se usaron los valores de `web/.env.local` del autor (rama `dev` de Neon), copiados sin mostrarlos.
- **Lint, typecheck y build:** sin errores en el repositorio. En el clon, `npm run test` pasó las 191 pruebas.

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Instalar desde cero | `git clone` → `cd web` → `npm install` | Se instalan las dependencias sin errores; el clon trae `.env.example` y no trae `.env.local` | ✅ 614 paquetes en 13 s; solo `.env.example` |
| 2 | Variables de entorno | `cp .env.example .env.local` y completar los valores | Las 5 variables del `README.md` coinciden con las de `.env.example` y con las que lee el código (`DATABASE_URL`, `GEMINI_MODEL`, `GOOGLE_GENERATIVE_AI_API_KEY`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`) | ✅ Coinciden. El `.env.local` del autor trae además `DATABASE_URL_UNPOOLED`, que agrega la integración de Neon y la app no usa |
| 3 | Crear las tablas | `npm run db:migrate` | Drizzle lee `.env.local` y aplica las migraciones de `web/drizzle/` | ✅ "migrations applied successfully" (ya estaban aplicadas en esa rama, así que no hubo cambios) |
| 4 | Pruebas sin servicios externos | `npm run test` | Pasan sin conectarse a la base ni a Gemini | ✅ 24 archivos y 191 pruebas |
| 5 | Ejecutar y leer la base | `npm run dev` → abrir http://localhost:3000 en el navegador de vista previa con la sesión de la cuenta de prueba | La app abre en el puerto 3000 y muestra datos guardados en Neon | ✅ Se abrió `/week/menu` con el menú de Cami y Seba (lun 14 – dom 20 dic, 14 comidas) |
| 6 | Crear cuenta en local | `POST /api/auth/sign-up/email` con un correo desechable (`readme-app05-…@example.com`) → abrir `/week` con la cookie recibida | Better Auth crea la cuenta y la sesión con `BETTER_AUTH_SECRET` y `BETTER_AUTH_URL`; sin hogar, `/week` lleva al primer uso | ✅ Cuenta creada sin verificar el correo; `/week` redirige a `/onboarding/people` ("Personas · CeroSobra"). La cuenta quedó en la rama `dev` de Neon. Se probó con la API porque los dos perfiles del navegador ya tenían una sesión abierta |
| 7 | Sin Gemini | Revisar `web/lib/ai/menu-generate.ts` y `web/lib/menu-build.ts` | Sin `GEMINI_MODEL` o sin clave la app abre y marca el menú como no disponible, como dice el `README.md` | ✅ `AiUnavailableError` deja las comidas con `buildError = unavailable` y la pantalla lo avisa; no se probó apagando la variable |

## 2026-11-30 · Portada (APP-09)

- **Qué se probó:** la portada nueva de `/` ([diseño](superpowers/specs/2026-11-30-landing-page-design.md), [plan](superpowers/plans/2026-11-30-landing-page.md)) con `npm run dev`, en el navegador de vista previa. Los casos sin sesión se probaron en una pestaña de incógnito.
- **Lint, typecheck, pruebas y build:** sin errores; 192 pruebas (1 nueva: `web/lib/landing.test.ts`).

| # | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| 1 | Computador, tema claro | Abrir `/` sin sesión a 1280 px | Portada en 2 columnas, 3 recortes girados con cinta, 4 pasos en fila y cierre; un solo botón en hierba | ✅ Como se esperaba. Tras la revisión de la rama, las columnas de recortes tienen 24 px de margen desde `md`, para que el recorte horizontal de las secciones no corte la sombra |
| 2 | Celular | Abrir `/` a 360 × 760 px | 1 columna, recortes bajo los botones, pasos en 2 × 2, sin scroll horizontal | ✅ `scrollWidth` 345 con un viewport de 360 (los 15 px que faltan son la barra de scroll); las etiquetas de destino pasan a otra línea. No se probó a 390 px |
| 3 | Tema oscuro | Apariencia del sistema en oscuro, a 1280 px | Cinta, bloques de íconos, etiquetas y sombra visibles; texto legible | ✅ Se aplica la clase `dark` y todo se distingue; la cinta toma el mostaza suave oscuro |
| 4 | Accesibilidad | Leer el árbol de accesibilidad y los encabezados | Un h1 y los h2 "Cómo se usa" y "Si cambian los planes, nada se pierde"; los recortes se anuncian solo con el texto equivalente; solo "Crear cuenta" e "Iniciar sesión" se pueden enfocar, con foco visible | ✅ Los recortes llevan `aria-hidden` y el texto `sr-only` está presente; al enfocar "Crear cuenta" aparece el anillo de 2 px en hierba |
| 5 | Con sesión | Abrir `/` con la cuenta de prueba (perfil normal) | Redirige a la semana sin mostrar la portada | ✅ Fue a `/week/menu` ("Menú de la semana · CeroSobra") |
| 6 | Enlaces | Pedir los `href` de "Crear cuenta" e "Iniciar sesión" | `/sign-up` y `/sign-in` responden 200 | ✅ "Crea tu cuenta · CeroSobra" e "Inicia sesión · CeroSobra" |
| 7 | Cambiar tema (pedido por el autor tras la revisión) | En incógnito a 1280 px, clic en el botón de ícono "Cambiar tema" del encabezado → "Oscuro" | El menú muestra Sistema, Claro y Oscuro; al elegir Oscuro la portada pasa a tema oscuro y la elección se guarda | ✅ Menú con las 3 opciones y "Oscuro" marcado; `<html>` toma la clase `dark` y `localStorage.theme` queda en `dark`. Lint, typecheck y build sin errores |
