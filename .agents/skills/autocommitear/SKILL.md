---
name: autocommitear
description: Inspecciona los cambios no commiteados de un repositorio, agrupa archivos relacionados en base a la estructura actual del proyecto, y crea commits semánticos. Usar cuando el usuario diga /autocommitear o pida commitear los cambios actuales.
---

# Autocommitear

Agrupa cambios sin commitear en commits semánticos por dominio. No tan atómico ni todo en un solo commit. Cada commit debería representar una unidad coherente de trabajo. No asumas un framework, lenguaje o _layout_ de archivos.

## Pasos

1. Ejecuta `git status --short`, `git diff --stat` y `git diff --cached --stat` para ver los cambios trackeados y no trackeados, incluyendo cambios que ya están en _staging_.

2. Inspecciona la estructura del repositorio (find o rg --files) y los diffs relevantes antes de decidir los grupos. Deduce los dominios a partir de los directorios de primer nivel, paquetes, módulos y nombres de archivo reales, y de las relaciones que muestre el diff. Nunca des por hecho que existen carpetas como types/, services/ o composables/, ni que se usa Nuxt, Vue u otro framework.

3. Agrupa los archivos que implementan una misma funcionalidad de cara al usuario o un mismo aspecto técnico. Si un cambio transversal es coherente, mantenlo junto aunque abarque varios directorios. Une cambios pequeños y aislados cuando eso dé un commit más claro. No crees un grupo solo porque varios archivos comparten directorio.

4. Haz un commit por grupo, con un mensaje semántico en inglés:

   - Usa conventional commits: feat:, fix:, refactor:, chore:, docs:
   - Mensajes concisos (menos de 72 caracteres)
   - Describe QUÉ se añadió o cambió, no CÓMO
   - Ejemplos: `feat(types): add domain models for posts, comments, and profiles`, `feat(services): add mock services for posts, courses, and chat`

5. Prepara (en _staging_) solo los archivos seleccionados para ese grupo con `git add -- <archivo>...` y después haz el commit. Pon las rutas entre comillas cuando haga falta. Nunca uses comandos de _staging_ amplios. Una excepción, si hay cambios ya preparados en el area de _staging_, se tienen que sacar del indice `git restore --staged ...`, y agruparlos junto al resto de archivos. Si la versión en _staging_ y la versión actual del mismo archivo difieren, entonces commitea primero la versión en _staging_ y luego consideras la versión actual.

6. Termina cada mensaje de commit con una línea de coautor del agente que hizo el commit, separada del resto por una línea en blanco. Usa el nombre y el correo que el propio agente use para atribuirse (por ejemplo, `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`). Si el agente no tiene una atribución definida, omite la línea en vez de inventarla.

7. NO hagas push al remoto.

8. Al terminar todos los commits, muestra un resumen de lo que se ha commiteado.

## Reglas

- Nunca commitear `.env`, credenciales o secretos.
- Trata a los archivos que contienen tokens, llaves privadas, credenciales, secretos locales o valores que parecen secretos como protegidos incluso si sus nombres no son familiares. Detente y pregunta antes de subir a _staging_ algo sospechoso.
- Nunca ocupes `git add -A` o `git add .`, siempre agrega archivos específicos.
- Nunca uses `git push` (incluso si está asociado a un alias).
- Si no estás seguro de una agrupación, prefiere menos commits más grandes por sobre muchos pequeños.
- Ignora archivos que parezca que no deberían ser commiteados (artefactos de _builds_ o archivos temporales).
