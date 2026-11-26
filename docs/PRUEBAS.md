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
