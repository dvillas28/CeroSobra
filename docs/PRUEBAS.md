# Pruebas en el navegador

Registro de las pruebas que exige `AGENTS.md`: cada funcionalidad se prueba en el navegador y se anota el caso, los pasos, el resultado esperado y el resultado obtenido. Las pruebas con personas reales (bonus de la app) también se registran aquí.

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
