# Qué estamos construyendo

Estamos construyendo **CeroSobra**, una aplicación que permite a un usuario armar un menú semanal para su hogar y comprar solo lo que ese menú necesita. Le dice para qué comida es cada producto, y arma el carrito en Jumbo con un enlace. Además, lo acompaña durante la semana para que nada quede sin destino cuando los planes cambian.

En el archivo de [especificaciones](SPEC.md) encontrarás información más detallada sobre la aplicación.

# Stack y estructura

El stack es Next.js (App Router), shadcn (estilo `base-nova`, con Base UI y `lucide-react`), Tailwind v4, Neon y Better Auth.

- `web/`: la aplicación Next.js. Todo el código y sus dependencias viven aquí; en Vercel es el *Root Directory*.
  - `web/app/`: rutas y pantallas.
  - `web/components/ui/`: componentes de shadcn, que se agregan con `npx shadcn@latest add` desde `web/`.
  - `web/lib/`: lógica sin interfaz (cálculo de envases, enlace al carrito, validaciones).
  - `web/data/catalog.json`: el catálogo curado de Jumbo.
  - `web/AGENTS.md`: reglas de Next.js que escribe `next dev`; se commitea tal como queda.
- `scripts/catalog/`: scripts para curar y verificar el catálogo. No son parte de la app.
- `docs/`: documentación del proceso (diseño, focus group, investigación, pruebas y evidencia de IA).
- `.agents/skills/`: skills del proyecto y de terceros.

# Reglas de código

Los comandos se ejecutan dentro de `web/`, con npm:

- `npm run dev`: servidor local en `http://localhost:3000`.
- `npm run lint`: ESLint.
- `npm run typecheck`: TypeScript sin generar archivos.
- `npm run build`: build de producción.

- Los mensajes de commit se escriben en inglés y en formato conventional commits.
- El código, los nombres de variables, funciones, componentes y archivos se escriben en inglés.
- Todos los textos de la interfaz se escriben en español de Chile y tratan de "tú" a la persona.
- Cada botón nombra la acción que ejecuta (por ejemplo "Armar carrito" y no "Enviar").
- Cada mensaje de error dice qué falta y cómo seguir (por ejemplo "Indica al menos una persona para continuar").
- Una tarea se da por terminada solo cuando el lint y el build terminan sin errores y la funcionalidad se probó en el navegador, con el caso, los pasos, el resultado esperado y el resultado obtenido anotados en `docs/PRUEBAS.md`.

# Reglas de diseño

- La interfaz sigue [`DESIGN.md`](DESIGN.md) (colores, tipografía, radio, espaciado, íconos y componentes) y la estructura de pantallas de los [wireframes](docs/diseno/wireframes/README.md). Si falta una regla, se agrega a `DESIGN.md` antes de usarla en el código.
- Los colores se usan solo a través de los tokens de `DESIGN.md` (por ejemplo `bg-primary` o `text-destino`), nunca con valores hex escritos en un componente.
- Todo texto cumple contraste AA. Mostaza y tomate nunca se usan como color de texto.
- Cada pantalla tiene un solo botón principal.
- La app no muestra calorías, macros, precios, ofertas ni stock.
- Los textos de la interfaz salen de [`docs/diseno/textos-interfaz.md`](docs/diseno/textos-interfaz.md).

# Datos y Jumbo

- Los SKU de Jumbo salen solo del catálogo curado. No inventes SKU ni los busques en vivo: un solo SKU inexistente deja vacío todo el carrito.
- Cada entrada del catálogo tiene SKU, nombre, URL de la ficha, gramaje del envase y fecha de última verificación.
- El carrito se arma únicamente con el enlace `https://www.jumbo.cl/?sku=A,B&qty=1,2`. Está prohibido usar Playwright, scraping o la API privada de Jumbo.
- Las cantidades del enlace se calculan a partir del gramaje del envase y de lo que necesita el menú.
- El catálogo vive en `web/data/catalog.json`. Para curarlo o volver a verificarlo se pueden leer las fichas públicas de Jumbo con los scripts de `scripts/catalog/` (una petición por segundo). La app nunca lee páginas de Jumbo.
- Los productos a granel se registran en g con el tramo de venta como envase: `qty=1` es un tramo (por ejemplo, 500 g de camote).
- Las pruebas del carrito se hacen siempre con carrito de invitado. Nunca ingreses credenciales de Jumbo.
- Precio, stock y comuna están fuera de alcance: la app no los muestra ni los calcula.
- Junto al enlace al carrito, la app muestra la lista enviada y el aviso "Revisa tu carrito: Jumbo puede omitir productos no disponibles".

# Git

## Estrategia de ramas

La estrategia de ramas es la siguiente:

- `main` es la rama principal y la que está desplegada en Vercel. Todo el código que ingresa a `main` llega por Pull Request desde la rama `dev`.
- `dev` es la rama de desarrollo y la que se usa la mayor parte del tiempo. El código ingresa a `dev` por commits directos o por Pull Request, según lo que pida el autor. Si el autor no lo indica, trabaja en una rama de funcionalidad y abre un Pull Request hacia `dev`.
- Cada rama de funcionalidad contiene una sola funcionalidad, sale de `dev` y vuelve a `dev` por Pull Request.
- El nombre de cada rama sigue el formato `tipo/nombre-descriptivo`, donde `tipo` es uno de los tipos de conventional commits: `feat` (funcionalidad), `fix` (corrección), `hotfix` (corrección urgente), `docs` (documentación), `refactor` (reestructuración sin cambio de comportamiento), `test` (pruebas) o `chore` (configuración, dependencias y despliegue).
- Las ramas `hotfix/...` siguen el mismo camino que las demás: salen de `dev`, vuelven a `dev` por Pull Request y llegan a `main` con el Pull Request de `dev` hacia `main`.
- Los Pull Requests de `dev` hacia `main` se integran solo con **Merge commit** (`gh pr merge --merge`), para conservar en `main` el historial de commits de `dev`.
- Los Pull Requests hacia `dev` se integran solo con **Squash and merge** (`gh pr merge --squash`), para que cada funcionalidad quede como un único commit en `dev`.
- El título de cada Pull Request hacia `dev` sigue el formato conventional commits en inglés, porque se convierte en el mensaje del commit al hacer squash.
- Antes de cada commit, confirma con `git branch --show-current` que no estás en `main`. Si lo estás, no commitees y avisa al autor.
- No abras ni mergees Pull Requests hacia `main` sin que el autor lo pida, porque cada merge a `main` despliega en Vercel.
- Después del plazo de entrega (domingo 6 de diciembre de 2026, 22:00, hora de Chile) no se hace ningún merge a `main`.

## Cómo hacer commits

Todos los commits deben realizarse siguiendo la skill `autocommitear`. El push al repositorio remoto en GitHub se hace solo con autorización del autor.

# Está prohibido

Las siguientes reglas aplican en todo momento:

- Está prohibido subir secretos al repositorio. Antes de cada commit, revisa `git diff --cached`; si aparece un archivo `.env` o un valor con forma de clave, contraseña o token, no commitees y avisa al autor.
- Las variables de entorno se documentan solo por su nombre en `.env.example`, nunca con su valor.
- Está prohibido pedir o escribir secretos en el chat. Si el autor pega un secreto en el chat, no lo uses ni lo repitas, y avisa al autor que debe rotarlo.
- No se debe desplegar en Vercel sin que el autor lo pida.
- No debes modificar `node_modules` ni los directorios de librerías instaladas por el autor.
- No debes modificar las skills de terceros en `.agents/skills/` (las registradas en `skills-lock.json`).
- No debes cambiar decisiones registradas en `SPEC.md` sin preguntar antes al autor.

# Tareas y Skills

| Tarea                                                            | Skill                                               |
| ---------------------------------------------------------------- | --------------------------------------------------- |
| Cualquier funcionalidad o cambio nuevo, antes de escribir código | `brainstorming`                                     |
| Plan de construcción, después de `brainstorming`                 | `writing-plans`                                     |
| Diagramas de flujo y de organización                             | `show-me`                                           |
| Wireframes                                                       | `wireframer`                                        |
| Componentes e interfaz                                           | `shadcn` y `frontend-design`, siguiendo `DESIGN.md` |
| Commits                                                          | `autocommitear`                                     |
| Revisar el avance contra la planificación                        | `revision-planificacion`                            |
