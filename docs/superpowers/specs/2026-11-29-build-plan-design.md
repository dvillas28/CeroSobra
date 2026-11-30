# DIS-08 · Diseño de construcción de CeroSobra

- **Fecha:** 2026-11-29. Aprobado por el autor.
- **Tarea:** DIS-08 (Linear DAN-27). Lo sigue el plan de construcción con `writing-plans`.
- **Fuentes:** [`SPEC.md`](../../../SPEC.md) v2, [modelo de datos](../../diseno/organizacion/README.md) (DIS-03), [flujo de pantallas](../../diseno/flujo-pantallas/) (DIS-02), [wireframes](../../diseno/wireframes/README.md) (DIS-06), [`DESIGN.md`](../../../DESIGN.md), [textos de interfaz](../../diseno/textos-interfaz.md), `web/data/catalog.json`.

Este documento cierra las decisiones que `SPEC.md` §10 deja al constructor y fija cómo se construye la app. Lo que ya decide `SPEC.md` no se repite aquí; manda `SPEC.md`.

## 1. Intención

Construir CeroSobra completa (los tres niveles de `SPEC.md` §5.9) en `web/`, de forma que cada fase deje una app que funciona y se puede mostrar en el video. El autor cuenta con tiempo suficiente; nada de §5.9 queda como opcional.

## 2. Objetivos, no objetivos y antiobjetivos

**Objetivos**

- Los tres niveles de §5.9 funcionan: (1) cuenta, hogar, rutina, menú con IA, lista con destinos, "ya lo tengo" y carrito; (2) "comí afuera", pendientes, correr platos, lo que hay en casa, cambiar plato y repetir la semana; (3) enlace compartido con permisos y porción con datos del cuerpo.
- Las 8 reglas de `SPEC.md` §6 viven en código probado sin base de datos.
- Cada fase termina con lint, typecheck y build sin errores y una prueba en el navegador anotada en `docs/PRUEBAS.md`.

**No objetivos:** los de `SPEC.md` §2 y las extensiones de §8 (incluida la recuperación de contraseña por correo).

**Antiobjetivos** (además de los de `SPEC.md` §2)

- La lista guardada queda desfasada del menú tras cambiar, correr o marcar un plato.
- Un enlace compartido logra leer datos del cuerpo o ejecutar una acción no habilitada, aunque sea llamando a la Server Action directamente.
- Una clave (Gemini, Neon, Better Auth) llega al repositorio.

## 3. Restricciones

- Las de `SPEC.md` §3 y `AGENTS.md` (servicios gratuitos, credenciales solo en variables de entorno, carrito solo por enlace, SKU solo del catálogo, textos desde `textos-interfaz.md`, colores solo por tokens de `DESIGN.md`, un botón principal por pantalla).
- Next.js 16 (App Router) ya instalado en `web/`. Antes de escribir código de Next.js se lee la guía en `web/node_modules/next/dist/docs/` (lo exige `web/AGENTS.md`).
- Neon (plan gratuito) y Better Auth, decididos en `SPEC.md` §4.2.

## 4. Enfoques

### 4.1 Qué se guarda y qué se calcula (elegido por el autor: A)

| Enfoque | Qué es | A favor | En contra |
|---|---|---|---|
| **A. Guardar decisiones, calcular el resto** ✅ | La base guarda hogar, personas, rutina, semana, plato por comida, quiénes comen, marcas ("ya lo tengo", "comí afuera") y compras. Lista, cantidades, destinos, sobrantes y "lo que hay en casa" se calculan en `web/lib/` en cada lectura | La lista nunca se desfasa; el nivel 2 es cálculo y no sincronización; los cálculos se prueban como funciones puras | Se recalcula en cada visita (14 comidas × 81 productos: despreciable) |
| B. Guardar también la lista | `ITEM_LISTA` como tabla que se reescribe en cada cambio del menú | La pantalla de lista solo lee | Cada cambio debe regenerar la lista conservando marcas; ahí aparecen los errores difíciles |
| C. API REST con fetch desde el cliente | Rutas `/api/*` y estado en el cliente | Separación clásica | Duplica lo que dan las Server Actions; más código |

El diagrama de DIS-03 sigue valiendo como modelo conceptual; `ITEM_LISTA` pasa a ser un resultado calculado, no una tabla.

### 4.2 Proveedor de IA (elegido por el autor: Google Gemini)

| Opción | Por qué |
|---|---|
| **A. Google Gemini, plan gratuito** ✅ | Gratis y con salida JSON por esquema; los límites por minuto bastan para un MVP de un hogar |
| B. Claude (Anthropic) | De pago; no cumple "servicios gratuitos" sin créditos |
| C. Groq con modelos abiertos | Gratis, pero sigue peor un esquema estricto (más reintentos) |

Se usa a través del AI SDK de Vercel (`ai` + `@ai-sdk/google`), así que cambiar de proveedor es cambiar el modelo en un archivo.

## 5. Decisiones tomadas

Las marcadas *(autor)* las tomó el autor; las demás son propuestas del agente que el autor revisa al aprobar este documento.

### 5.1 Dependencias y variables de entorno

- **Base de datos:** `drizzle-orm` + `@neondatabase/serverless`, con `drizzle-kit` para migraciones versionadas en `web/drizzle/`. Better Auth tiene adaptador para Drizzle.
- **Cuentas:** `better-auth` con correo y contraseña, **sin verificación de correo** (no hay servicio de correo gratuito en la v1). Ruta `web/app/api/auth/[...all]/route.ts`.
- **IA:** `ai` + `@ai-sdk/google` con `generateObject` y un esquema `zod`.
- **Pruebas de lógica:** `vitest`, solo para `web/lib/` (las reglas de §6, el cálculo de envases, el enlace y el traspaso de pendientes). Las pantallas se prueban en el navegador según `AGENTS.md`.
- **Variables** (solo nombres en `web/.env.example`): `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_GENERATIVE_AI_API_KEY`, `GEMINI_MODEL`. El modelo por defecto es el Gemini Flash vigente del plan gratuito; el constructor confirma el identificador exacto al instalar.

### 5.2 Esquema de tablas

Nombres en inglés y `snake_case`. Además de las tablas que crea Better Auth (`user`, `session`, `account`, `verification`):

| Tabla | Columnas principales | Notas |
|---|---|---|
| `household` | `id`, `owner_user_id` (único), `max_repeats` (2), `body_data_consent_at` (nulo) | Una cuenta = un hogar (§5.1) |
| `person` | `id`, `household_id`, `alias`, `age_band` (`child`/`teen`/`adult`/`senior`), `appetite` (`low`/`normal`/`high`), `portion_factor` (numeric), `factor_source` (`quick`/`body`/`manual`), `restrictions` (text[] de la lista cerrada), `excluded_codes` (text[] de códigos del catálogo), `position` | La lista cerrada vive en `web/lib/restrictions.ts` con su correspondencia a etiquetas del catálogo |
| `person_body_data` | `person_id` (PK), `weight_kg`, `height_cm`, `age`, `sex`, `activity` | Solo existe si hay consentimiento; se borra al retirarlo o desde la ficha |
| `routine_slot` | `household_id`, `weekday` (0 = lunes), `meal` (`lunch`/`dinner`), `cook_time` (`quick`/`normal`/`relaxed`) | PK compuesta; 14 filas por hogar |
| `routine_attendance` | `person_id`, `weekday`, `meal` | La fila existe = esa persona come en casa |
| `recipe` | `id`, `household_id`, `name`, `normalized_name`, `minutes`, `ingredients` (jsonb `[{code, qty}]`, qty por porción 1,0× en la unidad del catálogo) | Recetario (§4.1 C). Único por `(household_id, normalized_name)` |
| `week` | `id`, `household_id`, `start_date`, `status` (`active`/`closed`), `version` (int) | Una activa por hogar (índice único parcial) |
| `week_meal` | `id`, `week_id`, `date`, `meal`, `cook_time`, `guests` (0), `recipe_id` (nulo = sin plato o comida sin nadie), `state` (`planned`/`pending`/`moved`), `carried_from_meal_id` (nulo) | Único por `(week_id, date, meal)`. "Cocinada" no se guarda: se deduce (5.7) |
| `week_meal_attendee` | `week_meal_id`, `person_id`, `ate_out` (bool) | Copia de la rutina al armar la semana; cambiar la rutina después no reescribe semanas armadas |
| `already_have` | `week_id`, `product_code` | La fila existe = "ya lo tengo". Los básicos se insertan marcados al armar la semana |
| `purchase` | `id`, `week_id`, `created_at`, `items` (jsonb `[{code, sku, qty}]`), `url`, `meal_ids` (jsonb, comidas que cubre) | Una fila por enlace generado con una lista distinta de la anterior; suma lo comprado (5.7) |
| `share_link` | `id`, `household_id`, `token` (único), `label`, `can_mark_ate_out`, `can_mark_have`, `can_change_dish`, `can_build_cart`, `expires_at`, `revoked_at` | Ver 5.9 |

### 5.3 Rutas

Las carpetas van en inglés (son nombres de archivo, `AGENTS.md`); los textos visibles siguen en español.

| Ruta | Pantalla (wireframe) |
|---|---|
| `/` | Portada; con sesión, redirige a `/week` o al primer uso |
| `/sign-in`, `/sign-up` | Ingresar y crear cuenta |
| `/onboarding/people`, `/onboarding/routine`, `/onboarding/start` | Primer uso, 3 pasos (1) |
| `/week` | Mi semana (2) |
| `/week/menu` | Menú semanal, paso 1 (3) |
| `/week/meals/[mealId]/change` | Cambiar plato (4) |
| `/week/list` y `/week/list/print` | Lista de compras, paso 2 (5), y versión imprimible |
| `/week/cart` | Carrito listo, paso 3 (6) |
| `/week/meals/[mealId]/ate-out` | Comí afuera (7) |
| `/week/new` | Armar semana siguiente (fecha, invitados, repetir o menú nuevo) |
| `/settings`, `/settings/people`, `/settings/people/[personId]`, `/settings/routine`, `/settings/links` | Ajustes del hogar y enlaces compartidos (8) |
| `/h/[token]`, `/h/[token]/list`, `/h/[token]/cart`, `/h/[token]/meals/[mealId]/…` | Vista por enlace compartido (9), con las mismas pantallas limitadas por permisos |

Las pantallas leen datos en componentes de servidor; cada acción es una Server Action en `web/app/**/actions.ts`.

### 5.4 Módulos de `web/lib/` y componentes

**Lógica sin interfaz** (funciones puras salvo las de `db/` y `ai/`):

| Módulo | Responsabilidad |
|---|---|
| `catalog.ts` | Carga y tipa `catalog.json`; búsqueda por código |
| `restrictions.ts` | Lista cerrada de restricciones y qué etiquetas del catálogo choca cada una |
| `portion.ts` | Tramo + apetito → factor; Mifflin-St Jeor → factor; factor → palabras (5.6) |
| `ranges.ts` | Rango razonable por porción de cada ingrediente (5.8) |
| `menu-schema.ts` | Esquema `zod` del JSON de la IA (5.5) |
| `menu-validate.ts` | Reglas 1 a 5 de §6; devuelve la lista de errores por comida |
| `menu-generate.ts` | Arma el prompt, llama a Gemini y reintenta con los errores (5.5) |
| `quantities.ts` | Cantidad por comida = qty base × (suma de factores de quienes comen + invitados) |
| `shopping-list.ts` | Agrupa por producto y categoría, calcula envases (redondeo hacia arriba), destinos y sobrantes; aplica "ya lo tengo", pendientes y lo que hay en casa. Regla 6 |
| `pantry.ts` | Lo que hay en casa, por hogar y a través de las semanas: comprado + "ya lo tengo" − lo usado por comidas cocinadas (5.7) |
| `reschedule.ts` | Correr un plato pendiente y la cascada hacia la semana siguiente (5.7) |
| `cart-link.ts` | Enlace `https://www.jumbo.cl/?sku=…&qty=…`. Regla 7. Sigue la skill `enlace-carrito-jumbo` |
| `permissions.ts` | `getViewer()` (dueño o enlace con permisos) y `assertCan(viewer, action)`. Regla 8 |
| `dates.ts` | Fechas en `America/Santiago`, días con fecha ("lun 30 nov"), cuándo una comida ya pasó |
| `db/schema.ts`, `db/index.ts` | Esquema Drizzle y cliente Neon |
| `auth.ts`, `auth-client.ts` | Configuración de Better Auth |

**Componentes:** los de shadcn se agregan con `npx shadcn@latest add` según se necesiten (card, checkbox, input, label, radio-group, select, dialog, badge, alert, separator, sonner). Los propios van en `web/components/` y se reutilizan entre la vista del dueño y la del enlace: `steps-indicator`, `person-form`, `routine-grid`, `week-grid`, `meal-card`, `shopping-list`, `list-item`, `cart-summary`, `ate-out-form`, `share-link-form`. Cada componente que muestra una acción recibe los permisos del visitante y oculta lo que no está habilitado (la verificación real ocurre en la Server Action).

### 5.5 Menú con IA

- **Una llamada por semana** para el menú completo y **una por comida** al pedir un plato nuevo en "Cambiar plato".
- **Entrada al modelo:** el catálogo (código, ingrediente, tamaño y unidad del envase, etiquetas), y por comida: fecha, almuerzo o cena, tiempo máximo en minutos (rápido 20, normal 45; sin apuro no tiene límite, como dice `textos-interfaz.md`), restricciones y alimentos excluidos de quienes comen, máximo de repeticiones, platos pendientes ya fijados, **lo que sobró en casa de la semana anterior** (código y cantidad, para que lo prefiera) y la indicación de preferir envases completos.
- **Salida (esquema `zod`):**

  ```json
  {
    "meals": [
      {
        "date": "2026-11-30",
        "meal": "lunch",
        "dish": {
          "name": "Arroz con pollo",
          "minutes": 40,
          "ingredients": [{ "code": "arroz", "qty": 80 }, { "code": "pechuga-pollo", "qty": 150 }]
        }
      }
    ]
  }
  ```

  `qty` es por porción 1,0× en la unidad de esa entrada del catálogo.
- **Validación:** `menu-validate.ts` aplica las reglas 1 a 5. El mismo plato se reconoce por `normalized_name` (minúsculas, sin tildes ni espacios repetidos).
- **Reintentos:** hasta **2 reintentos** (3 llamadas en total). Cada reintento manda solo las comidas que fallaron con la lista de errores. Las comidas válidas se conservan. Si tras los reintentos sigue fallando alguna, se aplica el caso borde de §7 ("no se muestra un menú inválido"): esas comidas quedan marcadas con su razón y la opción de reintentar.
- **Recetario:** cada plato aceptado se guarda en `recipe` (si ya existe por nombre normalizado, se reutiliza).
- **Cambiar plato:** primero se listan recetas del hogar que cumplen las reglas de esa comida, ordenadas por cuántos ingredientes ya hay en casa; "Generar plato nuevo con IA" pide uno solo.
- **Repetir la semana pasada:** copia `recipe_id` por (día de la semana, comida) y valida cada uno con la rutina actual; los que no pasan quedan sin plato para cambiarlo.

### 5.6 Tablas de porción

**Camino rápido:** factor = base del tramo × apetito, redondeado a 0,05 y acotado a 0,4–1,6.

| Tramo | Base | | Apetito | Multiplicador |
|---|---|---|---|---|
| Niño | 0,6 | | Come poco | 0,8 |
| Adolescente | 1,0 | | Normal | 1,0 |
| Adulto | 1,0 | | Harto | 1,25 |
| Adulto mayor | 0,85 | | | |

**Con datos del cuerpo:** Mifflin-St Jeor (hombre: 10·peso + 6,25·altura − 5·edad + 5; mujer: … − 161) × actividad (sedentaria 1,2; ligera 1,375; moderada 1,55; alta 1,725) = calorías diarias; factor = calorías / 2.000, con el mismo redondeo y tope. Las calorías nunca se muestran (`AGENTS.md`).

**En palabras:** menos de 0,9 "pequeña", de 0,9 a 1,1 "normal", más de 1,1 "grande", siempre con el número ("tu porción es grande (1,3×)"). El ajuste manual cambia `factor_source` a `manual`.

### 5.7 Semana, comidas cocinadas y lo que hay en casa

- **Cuándo pasó una comida:** el almuerzo pasa a las 16:00 y la cena a las 23:00, hora de Chile. Una comida pasada que no está `pending` ni `moved` cuenta como **cocinada** y descuenta sus ingredientes de lo que hay en casa.
- **Lo que hay en casa** (`pantry.ts`) se lleva **por hogar**, no por semana *(autor, 2026-11-29: lo que sobra de los envases pasa a la semana siguiente)*. Por producto: envases comprados × tamaño en todas las semanas − lo usado por las comidas cocinadas, nunca menos de 0. "Ya lo tengo" cubre la necesidad de esa semana sin sumar una cantidad, porque la persona no dice cuánto tiene.
- **Sobrantes perecibles** *(agente)*: lo perecible que sobra pasa solo a la semana inmediatamente siguiente y se ofrece primero; después deja de contarse. Lo no perecible se sigue contando hasta que se usa.
- **Semana nueva:** Gemini recibe lo que hay en casa para preferirlo (5.5), y la lista descuenta esas cantidades antes de calcular envases. La pantalla "Mi semana › En casa" muestra los sobrantes, como ya dice `textos-interfaz.md`.
- **Carrito después de comprar:** necesidad de las comidas que quedan − lo que hay en casa; solo entra lo que falta.
- **Volver a generar el enlace** *(agente, a partir de la revisión)*: si la lista a enviar es igual a la del último enlace de la semana, no se registra otra compra y se muestra el mismo enlace. Así, generar el enlace, no comprar y volver a la pantalla no deja un carrito vacío. Si la lista cambió, se registra una compra con lo nuevo.
- **Comí afuera antes de comprar** *(agente)*: mientras ninguna compra cubra esa comida, las cantidades cuentan solo a quienes comen en casa (`ate_out = false`) más los invitados. Si quedan todos marcados, la comida queda sin plato (como "nadie come en casa") y no como pendiente, porque no hay nada comprado.
- **Comí afuera después de comprar:** marca `ate_out` por persona. Si quedan todos marcados, `state = pending`. Si quedan solo algunos, se cocina igual y se descuenta la porción completa planificada (`SPEC.md` §5.6: la porción sobrante no se reasigna en la v1).
- **Correr un pendiente** (`reschedule.ts`): solo a comidas posteriores de la misma semana donde quepa en tiempo **y** donde nadie que come ahí choque con sus restricciones o alimentos excluidos (regla 2 de §6) *(agente, a partir de la revisión)*. El plato desplazado se corre con las mismas condiciones al siguiente lugar que le sirva; lo que no entra queda para la semana siguiente. Los platos con perecibles se ofrecen primero.
- **Semana siguiente:** los pendientes entran primero como comidas con `carried_from_meal_id`; sus ingredientes ya están en lo que hay en casa.

### 5.8 Rangos razonables por ingrediente

Rango por porción 1,0× según la unidad, con excepciones por ingrediente en `ranges.ts`:

| Unidad | Rango por defecto |
|---|---|
| g | 5 a 300 |
| ml | 5 a 250 |
| unidad | 0,1 a 3 |

El constructor agrega excepciones para los grupos evidentes (carnes y pescados 80–250 g, arroz y pastas secas 50–120 g, básicos como sal y especias 0,5–10 g) y deja cubiertas las 81 entradas con una prueba que recorra el catálogo.

### 5.9 Enlace compartido

- **Identificador:** 16 bytes aleatorios de `crypto.randomBytes`, en base64url (22 caracteres, no adivinable). Se guarda tal cual para poder copiarlo de nuevo desde Ajustes.
- **Acceso:** `getViewer()` resuelve el token, rechaza vencidos y revocados ("Este enlace ya no está activo") y devuelve los permisos. Toda Server Action que se puede usar por enlace empieza con `assertCan`. Las consultas de la vista por enlace nunca seleccionan `person_body_data` ni datos de la cuenta (regla 8, con prueba).
- **Duración:** días (7 por defecto), revocable.

### 5.10 Cambios al mismo tiempo

- Las marcas ("ya lo tengo", "comí afuera") son filas pequeñas e idempotentes (insertar o borrar), así que dos personas marcando a la vez no se pisan.
- Las acciones que cambian el menú (cambiar plato, correr, repetir) comprueban `week.version` y la incrementan. Si cambió entre que se abrió la pantalla y se confirmó, la acción no se aplica y se muestra un mensaje que pide revisar y volver a intentar (texto nuevo para `textos-interfaz.md`).
- Tras cada acción se revalida la ruta, así que quien recarga ve el estado actual. No hay tiempo real en la v1.

### 5.11 Credenciales y entornos

- El autor crea la base en Neon y la clave de Gemini; nunca se pegan en el chat. Es el primer paso de la fase 1 y bloquea el resto.
- Una rama de Neon para desarrollo local y la rama principal para producción (Vercel). Las migraciones se aplican con `drizzle-kit` en ambas.

### 5.12 Catálogo

- Al catálogo le falta `category` (`SPEC.md` §5.8). Se agrega a las 81 entradas al comienzo de la fase de la lista, con la skill `catalogo-sku-jumbo`, y `catalog.ts` lo exige en su tipo.

## 6. Fases de construcción

Cada fase termina con lint, typecheck, build y pruebas de `web/lib/` sin errores, la prueba en el navegador en `docs/PRUEBAS.md` y la app funcionando de punta a punta hasta donde llega.

| Fase | Tareas del checklist | Contenido |
|---|---|---|
| 1 | APP-02 (+ DB-01 local) | Dependencias, Neon y Drizzle con migraciones, Better Auth, primer uso (personas con porción rápida, rutina, fecha de inicio e invitados), menú con IA validado, recetario, pantalla del menú |
| 2 | APP-03 | `category` en el catálogo, cantidades, lista con destinos y sobrantes, "ya lo tengo" y básicos, carrito con aviso y plan B por ficha, registro de compra, lista imprimible |
| 3 | Nivel 2 de §5.9 | Mi semana, comí afuera, pendientes y corrimientos, lo que hay en casa y "solo lo que falta", cambiar plato, repetir la semana, semana siguiente con pendientes |
| 4 | Nivel 3 de §5.9 | Enlaces compartidos con permisos y vista `/h/[token]`; porción con datos del cuerpo, consentimiento y borrado |
| 5 | APP-04, APP-05, DB-01 | Revisión responsive, prueba con una persona real, instrucciones de instalación y `.env.example`. El despliegue (VC-01) se hace solo cuando el autor lo pida |

Los textos que falten en `textos-interfaz.md` se agregan allí antes de usarlos, y las reglas de diseño que falten, en `DESIGN.md`.

### 6.1 Calendario *(autor, 2026-11-29)*

- Fase 1 en J9 (mié 2 dic) y fase 2 en J10 (jue 3 dic), como ya dice `PLANIFICACION.md`.
- **Despliegue en Vercel al terminar la fase 2** (nivel 1 completo), para tener una versión segura que mostrar en el video. Se despliega solo cuando el autor lo pida.
- Fases 3 y 4 entre el jue 3 y el sáb 5 dic, con un nuevo despliegue después de cada una.
- Se agregan a `PLANIFICACION.md` y `CHECKLIST.md` como tareas nuevas, **APP-07** (nivel 2) y **APP-08** (nivel 3), con `revision-planificacion`, que también las crea en Linear.

## 7. Cambios a `SPEC.md` que trae este diseño

- §5.6 "Lo que hay en casa": pasa de llevarse por semana a llevarse por hogar, y lo que sobra de los envases pasa a la semana siguiente (perecibles, solo una semana). §5.4 paso 1: la IA recibe lo que hay en casa. Decisión del autor del 2026-11-29; se aplica como `SPEC.md` v2.1 junto con este diseño.

## 8. Lo que queda al constructor

- El identificador exacto del modelo Gemini y la redacción del prompt.
- Las excepciones de `ranges.ts` más allá de los grupos de 5.8.
- La categoría de cada entrada del catálogo.
- Qué componentes de shadcn se agregan y el detalle visual dentro de `DESIGN.md` y los wireframes.
- Nombres de migraciones, de Server Actions y la organización interna de cada carpeta.
