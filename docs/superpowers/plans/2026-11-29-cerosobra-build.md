# CeroSobra — Plan de construcción

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** construir CeroSobra completa (los tres niveles de `SPEC.md` §5.9) en `web/`, en 5 fases que dejan cada una la app funcionando.

**Architecture:** la base (Neon + Drizzle) guarda solo decisiones: hogar, personas, rutina, semanas, plato por comida, asistentes, marcas y compras. Lista, cantidades, destinos, sobrantes y lo que hay en casa se calculan en funciones puras de `web/lib/`, probadas con Vitest. Las pantallas leen en componentes de servidor y cada acción es una Server Action que valida permisos.

**Tech Stack:** Next.js 16 (App Router), React 19, shadcn `base-nova` (Base UI, `lucide-react`), Tailwind v4, Drizzle ORM + `@neondatabase/serverless`, Better Auth (correo y contraseña), AI SDK de Vercel (`ai` + `@ai-sdk/google`, Gemini), `zod`, Vitest.

**Spec:** [`docs/superpowers/specs/2026-11-29-build-plan-design.md`](../specs/2026-11-29-build-plan-design.md) (el diseño, con la numeración §5.x que se cita abajo) y [`SPEC.md`](../../../SPEC.md) v2.1 (las reglas §6 y los casos borde §7). Quien ejecute lee ambos.

## Global Constraints

- Todos los comandos se ejecutan dentro de `web/` con npm. Cada tarea termina con `npm run lint`, `npm run typecheck`, `npm run test` y `npm run build` sin errores.
- Antes de escribir código de Next.js se lee la guía de `web/node_modules/next/dist/docs/` que corresponda (`web/AGENTS.md`). En Next 16 el middleware se llama `proxy.ts`.
- Código, nombres de archivos, carpetas de rutas, funciones y variables en inglés. Textos de la interfaz en español de Chile con "tú", copiados de `docs/diseno/textos-interfaz.md`. Un texto que no esté ahí se agrega primero a ese archivo.
- Cada botón nombra su acción. Cada error dice qué falta y cómo seguir. Un solo botón principal por pantalla.
- Colores solo por tokens de `DESIGN.md` (`bg-primary`, `text-destino`…), nunca hex en componentes. Mostaza y tomate nunca como color de texto. Una regla visual que falte se agrega a `DESIGN.md` antes de usarla.
- La app no muestra calorías, macros, precios, ofertas ni stock.
- SKU solo desde `web/data/catalog.json`. Carrito solo por `https://www.jumbo.cl/?sku=A,B&qty=1,2`. La app nunca lee páginas de Jumbo. Pruebas del carrito solo con carrito de invitado.
- Junto al enlace al carrito, siempre: la lista enviada y "Revisa tu carrito: Jumbo puede omitir productos no disponibles."
- Secretos solo en `web/.env.local` (ignorado) y en Vercel. `web/.env.example` lista solo nombres: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_GENERATIVE_AI_API_KEY`, `GEMINI_MODEL`. Nunca se piden ni se pegan secretos en el chat.
- Tiempos de cocina: rápido = 20 min, normal = 45 min, sin apuro = sin límite.
- Zona horaria de toda fecha: `America/Santiago`. El almuerzo pasa a las 16:00 y la cena a las 23:00.
- Una tarea con pantalla se da por terminada solo con la prueba en el navegador anotada en `docs/PRUEBAS.md` (caso, pasos, esperado, obtenido), en el formato de las entradas existentes.
- Git: una rama por fase desde `dev` (`feat/household-menu`, `feat/shopping-list-cart`, `feat/week-tracking`, `feat/share-links-body-data`, `chore/responsive-docs`), Pull Request hacia `dev` con squash. Commits con la skill `autocommitear`, en inglés y en conventional commits; antes de cada uno, `git branch --show-current` ≠ `main` y `git diff --cached` sin secretos. Push y despliegue solo con permiso del autor.

## Review Focus

1. **Hora del servidor en UTC.** Vercel corre en UTC; una comida "pasada" calculada sin `America/Santiago` deja fuera o dentro comidas equivocadas entre las 21:00 y las 00:00 de Chile. Prueba en Task 3 con instantes en `Z`.
2. **Coma decimal.** Quien ajusta la porción a mano escribe "1,3", no "1.3". Prueba de `parseDecimal` en Task 2.
3. **Respuesta de Gemini incompleta o con tipos raros.** Si omite una comida, repite una, usa un código inexistente o una cantidad 0/negativa, esa comida cuenta como fallida y se reintenta; nunca se guarda a medias sin aviso. Pruebas en Task 5.
4. **Doble clic en "Armar carrito en Jumbo".** Dos envíos seguidos con la misma lista no registran dos compras ni dejan el segundo carrito vacío. Prueba en Task 16.
5. **Comida solo con invitados.** Con 0 personas de la casa y 1 o más invitados la comida se planifica (alguien cocina); solo queda "sin nadie" con 0 personas y 0 invitados. Prueba en Task 10.

---

## Fase 0 · Cuentas del autor (manual, bloquea la Fase 1)

### Task 0: Neon y Gemini

Lo hace el autor; el agente solo guía y verifica sin ver valores.

- [ ] **Step 1:** el autor crea un proyecto en Neon (plan gratuito) con una rama `dev` y copia su cadena de conexión en `web/.env.local` como `DATABASE_URL`.
- [ ] **Step 2:** el autor crea una clave en Google AI Studio y la guarda como `GOOGLE_GENERATIVE_AI_API_KEY`. Agrega `GEMINI_MODEL` con el identificador del modelo Flash vigente del plan gratuito (el agente lo confirma en la documentación de Google y se lo indica).
- [ ] **Step 3:** el autor genera `BETTER_AUTH_SECRET` con `openssl rand -base64 32` y fija `BETTER_AUTH_URL=http://localhost:3000`.
- [ ] **Step 4: Verificar sin mostrar valores**

Run: `cd web && grep -c -E '^(DATABASE_URL|BETTER_AUTH_SECRET|BETTER_AUTH_URL|GOOGLE_GENERATIVE_AI_API_KEY|GEMINI_MODEL)=.+' .env.local && git check-ignore .env.local`
Expected: `5` y `.env.local`.

---

## Fase 1 · Hogar y menú con IA (APP-02, rama `feat/household-menu`)

### Task 1: Vitest, tipos de dominio y catálogo

**Files:**
- Modify: `web/package.json` (script `"test": "vitest run"`, devDependency `vitest`)
- Create: `web/vitest.config.ts`, `web/lib/types.ts`, `web/lib/catalog.ts`
- Test: `web/lib/catalog.test.ts`

**Interfaces:**
- Produces (`web/lib/types.ts`):
  ```ts
  export type Meal = "lunch" | "dinner"
  export type CookTime = "quick" | "normal" | "relaxed"
  export type AgeBand = "child" | "teen" | "adult" | "senior"
  export type Appetite = "low" | "normal" | "high"
  export type Unit = "g" | "ml" | "unit"
  export type Tag = "gluten" | "lactose" | "meat" | "pork" | "fish" | "shellfish" | "egg" | "soy" | "peanut" | "tree_nuts"
  export type Restriction = "vegetarian" | "vegan" | "gluten_free" | "lactose_free" | "no_pork"
    | "peanut" | "tree_nuts" | "shellfish" | "fish" | "egg" | "soy"
  export type CatalogEntry = { code: string; ingredient: string; productName: string; sku: string; url: string;
    packageSize: number; unit: Unit; tags: Tag[]; perishable: boolean; staple: boolean;
    alternatives: string[]; verifiedAt: string; category?: string } // category pasa a obligatorio en Task 12
  export type Ingredient = { code: string; qty: number } // qty por porción 1,0× en la unidad del catálogo
  export type Dish = { name: string; minutes: number; ingredients: Ingredient[] }
  export type Slot = { date: string /* YYYY-MM-DD */; meal: Meal }
  export type Attendee = { personId: string; alias: string; factor: number; restrictions: Restriction[];
    excludedCodes: string[]; ateOut: boolean }
  export type MealState = "planned" | "pending" | "moved"
  export type PlannedMeal = Slot & { id: string; cookTime: CookTime; guests: number; attendees: Attendee[];
    dish: Dish | null; recipeId: string | null; state: MealState; carriedFromMealId: string | null }
  ```
- Produces (`web/lib/catalog.ts`): `catalog: CatalogEntry[]`, `getEntry(code: string): CatalogEntry | undefined`, `entryBySku(sku: string): CatalogEntry | undefined`.

- [ ] **Step 1: Write the failing test** `catalog.test.ts`: `catalog.length === 81`; códigos únicos; SKU únicos y solo dígitos (`/^\d+$/`); `getEntry("arroz")?.sku === "1628"`; `getEntry("nope") === undefined`; toda `unit` ∈ `["g","ml","unit"]`.
- [ ] **Step 2:** `npm run test -- catalog` → FAIL (módulo no existe).
- [ ] **Step 3:** instalar `vitest`, crear `vitest.config.ts` (entorno `node`, alias `@` → raíz de `web/`), `types.ts` y `catalog.ts` (importa el JSON con `resolveJsonModule`, sin leer el disco en tiempo de ejecución).
- [ ] **Step 4:** `npm run test -- catalog` → PASS.
- [ ] **Step 5: Commit** `chore(web): add vitest and typed catalog`.

### Task 2: Porción

**Files:** Create `web/lib/portion.ts`; Test `web/lib/portion.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type BodyData = { weightKg: number; heightCm: number; age: number; sex: "male" | "female";
    activity: "sedentary" | "light" | "moderate" | "high" }
  export function quickFactor(age: AgeBand, appetite: Appetite): number
  export function bodyFactor(d: BodyData): number
  export function factorLabel(f: number): "pequeña" | "normal" | "grande"
  export function formatFactor(f: number): string // "1,3×"
  export function parseDecimal(input: string): number | null
  export function validateBodyData(d: Partial<BodyData>): string | null // mensaje de textos-interfaz o null
  ```
- Valores (§5.6): bases child 0,6 · teen 1,0 · adult 1,0 · senior 0,85; apetito low 0,8 · normal 1,0 · high 1,25; actividad 1,2 / 1,375 / 1,55 / 1,725; factor = kcal / 2000; redondeo a 0,05 y tope 0,4–1,6.

- [ ] **Step 1: Write the failing test**
  ```ts
  expect(quickFactor("adult", "normal")).toBe(1)
  expect(quickFactor("child", "low")).toBe(0.5)      // 0,48 → 0,5
  expect(quickFactor("senior", "normal")).toBe(0.85)
  expect(quickFactor("teen", "high")).toBe(1.25)
  expect(bodyFactor({ weightKg: 70, heightCm: 175, age: 30, sex: "male", activity: "moderate" })).toBe(1.3)
  expect(bodyFactor({ weightKg: 60, heightCm: 165, age: 40, sex: "female", activity: "sedentary" })).toBe(0.75)
  expect(bodyFactor({ weightKg: 150, heightCm: 200, age: 20, sex: "male", activity: "high" })).toBe(1.6)
  expect(factorLabel(0.85)).toBe("pequeña"); expect(factorLabel(0.9)).toBe("normal")
  expect(factorLabel(1.1)).toBe("normal"); expect(factorLabel(1.15)).toBe("grande")
  expect(formatFactor(1.3)).toBe("1,3×"); expect(formatFactor(1)).toBe("1,0×"); expect(formatFactor(0.85)).toBe("0,85×")
  expect(parseDecimal("1,3")).toBe(1.3); expect(parseDecimal("1.3")).toBe(1.3); expect(parseDecimal("abc")).toBeNull()
  expect(validateBodyData({ weightKg: 70 })).toBe("Completa peso, altura, edad, sexo y actividad para calcular la porción, o elige cuánto come.")
  expect(validateBodyData({ weightKg: 400, heightCm: 170, age: 30, sex: "male", activity: "light" })).toBe("Revisa el peso: escribe un número entre 2 y 300 kg.")
  ```
- [ ] **Step 2:** `npm run test -- portion` → FAIL.
- [ ] **Step 3:** implementar en `portion.ts`. Redondeo: `Math.round(x / 0.05) * 0.05` y luego `Number(toFixed(2))` para evitar flotantes; `formatFactor` usa una decimal salvo que el valor tenga dos (0,85). Agregar a `textos-interfaz.md` los rangos de altura (50–250 cm) y edad (1–120) con el mismo formato que el del peso, y validarlos.
- [ ] **Step 4:** `npm run test -- portion` → PASS.
- [ ] **Step 5: Commit** `feat(web): add portion factor calculations`.

### Task 3: Fechas de la semana

**Files:** Create `web/lib/dates.ts`; Test `web/lib/dates.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export function weekdayOf(date: string): number          // 0 = lunes … 6 = domingo
  export function addDays(date: string, n: number): string
  export function weekDates(start: string): string[]       // 7 fechas
  export function isMealPast(slot: Slot, now: Date): boolean // 16:00 / 23:00 America/Santiago
  export function formatDay(date: string): string          // "lun 30 nov"
  export function todayInChile(now: Date): string
  ```

- [ ] **Step 1: Write the failing test**
  ```ts
  expect(weekdayOf("2026-11-30")).toBe(0); expect(weekdayOf("2026-12-06")).toBe(6)
  expect(weekDates("2026-11-30").at(-1)).toBe("2026-12-06")
  expect(formatDay("2026-12-01")).toBe("mar 1 dic"); expect(formatDay("2026-11-30")).toBe("lun 30 nov")
  // Chile en verano es UTC-3: 16:00 local = 19:00Z
  expect(isMealPast({ date: "2026-11-30", meal: "lunch" }, new Date("2026-11-30T18:59:00Z"))).toBe(false)
  expect(isMealPast({ date: "2026-11-30", meal: "lunch" }, new Date("2026-11-30T19:00:00Z"))).toBe(true)
  expect(isMealPast({ date: "2026-11-30", meal: "dinner" }, new Date("2026-12-01T01:59:00Z"))).toBe(false)
  expect(todayInChile(new Date("2026-12-01T02:30:00Z"))).toBe("2026-11-30") // 23:30 en Chile
  ```
- [ ] **Step 2:** `npm run test -- dates` → FAIL.
- [ ] **Step 3:** implementar con `Intl.DateTimeFormat("es-CL", { timeZone: "America/Santiago" })`, sin librerías de fechas. Las fechas `YYYY-MM-DD` se tratan como días de calendario (sin hora).
- [ ] **Step 4:** `npm run test -- dates` → PASS.
- [ ] **Step 5: Commit** `feat(web): add week date helpers in Chile time`.

### Task 4: Restricciones y rangos por ingrediente

**Files:** Create `web/lib/restrictions.ts`, `web/lib/ranges.ts`; Test `web/lib/restrictions.test.ts`, `web/lib/ranges.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export const RESTRICTION_TAGS: Record<Restriction, Tag[]>
  export const COOK_TIME_MINUTES: Record<CookTime, number | null> // { quick: 20, normal: 45, relaxed: null }
  export function dishConflicts(dish: Dish, attendee: Pick<Attendee, "restrictions" | "excludedCodes">): string[] // códigos que chocan
  export function portionRange(entry: CatalogEntry): [number, number]
  ```
- Correspondencia: vegetarian → meat, pork, fish, shellfish · vegan → lo de vegetarian + egg, lactose · gluten_free → gluten · lactose_free → lactose · no_pork → pork · cada alérgeno → su misma etiqueta.
- Rangos (§5.8): g 5–300, ml 5–250, unit 0,1–3; excepciones: carnes y pescados (`meat`/`fish`/`shellfish` en g) 80–250; arroz, pastas, legumbres y quinoa secas 50–120; básicos (`staple`) en g 0,5–10 y en ml 2–30.

- [ ] **Step 1: Write the failing test**
  - `dishConflicts({ name: "x", minutes: 10, ingredients: [{ code: "salmon", qty: 150 }] }, { restrictions: ["vegetarian"], excludedCodes: [] })` → `["salmon"]`.
  - vegan con `huevos` → `["huevos"]`; gluten_free con `salsa-de-soya` → `["salsa-de-soya"]`; `excludedCodes: ["champinones"]` con `champinones` → `["champinones"]`; sin restricciones → `[]`.
  - `portionRange(getEntry("carne-molida")!)` → `[80, 250]`; `portionRange(getEntry("sal")!)` → `[0.5, 10]`; `portionRange(getEntry("huevos")!)` → `[0.1, 3]`.
  - Recorriendo `catalog`: para toda entrada `min > 0 && min < max`.
- [ ] **Step 2:** `npm run test -- restrictions ranges` → FAIL.
- [ ] **Step 3:** implementar ambos módulos; las excepciones de `ranges.ts` se declaran por código de catálogo en un `Record<string, [number, number]>`.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(web): add restriction tags and portion ranges`.

### Task 5: Esquema y validación del menú (reglas 1 a 5)

**Files:** Create `web/lib/menu-schema.ts`, `web/lib/menu-validate.ts`; Test `web/lib/menu-validate.test.ts`

**Interfaces:**
- Consumes: `RESTRICTION_TAGS`, `COOK_TIME_MINUTES`, `dishConflicts`, `portionRange`, `getEntry`.
- Produces:
  ```ts
  // menu-schema.ts (zod)
  export const dishSchema            // { name: string, minutes: int > 0, ingredients: { code: string, qty: number }[] (min 1) }
  export const menuResponseSchema    // { meals: { date: string, meal: "lunch" | "dinner", dish: dishSchema }[] }
  export type MenuResponse = z.infer<typeof menuResponseSchema>
  // menu-validate.ts
  export type MealRequest = Slot & { key: string /* `${date}:${meal}` */; cookTime: CookTime; attendees: Attendee[] }
  export type ValidationError = { rule: 1 | 2 | 3 | 4 | 5; detail: string } // detail en inglés, va al modelo
  export function normalizeDishName(name: string): string
  export function validateMenu(requests: MealRequest[], response: MenuResponse, opts: {
    maxRepeats: number; fixed: Dish[] /* platos ya aceptados o pendientes */ }): {
    accepted: Map<string, Dish>; errors: Map<string, ValidationError[]> }
  ```

- [ ] **Step 1: Write the failing test** con dos `MealRequest` (`2026-11-30:lunch` rápido, Cami vegetariana; `2026-11-30:dinner` normal, sin restricciones):
  - Un plato con `{ code: "inventado" }` → error `rule: 1` en esa llave.
  - Plato con `pechuga-pollo` en el almuerzo de Cami → `rule: 2`.
  - Plato de 30 min en el almuerzo rápido → `rule: 3`; plato de 200 min en una comida `relaxed` → sin error.
  - Tres veces "Arroz con Pollo" / "arroz con pollo " / "Arroz con pollo" con `maxRepeats: 2` → la tercera con `rule: 4`. `normalizeDishName("  Arróz  con POLLO ")` → `"arroz con pollo"`.
  - `{ code: "arroz", qty: 500 }` → `rule: 5`; `qty: 0` y `qty: -1` → `rule: 5`.
  - Respuesta sin la cena → esa llave en `errors` con `rule: 1` y detalle "missing meal"; comida repetida en la respuesta → solo cuenta la primera.
  - Comida válida → en `accepted` y no en `errors`.
- [ ] **Step 2:** `npm run test -- menu-validate` → FAIL.
- [ ] **Step 3:** implementar. `normalizeDishName`: minúsculas, sin tildes (`normalize("NFD")` y quitar marcas), espacios colapsados y recortados. El conteo de repeticiones incluye `opts.fixed`.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(web): validate AI menus against spec rules 1-5`.

### Task 6: Generación del menú con Gemini

**Files:** Modify `web/package.json` (`ai`, `@ai-sdk/google`, `zod`); Create `web/lib/ai/menu-prompt.ts`, `web/lib/ai/menu-generate.ts`; Test `web/lib/ai/menu-generate.test.ts`

**Interfaces:**
- Consumes: `validateMenu`, `menuResponseSchema`, `catalog`.
- Produces:
  ```ts
  export type PantryHint = { code: string; qty: number }
  export type GenerateInput = { requests: MealRequest[]; maxRepeats: number; fixed: Dish[]; pantry: PantryHint[] }
  export type CallModel = (prompt: string) => Promise<MenuResponse>
  export function buildMenuPrompt(input: GenerateInput, retry?: Map<string, ValidationError[]>): string
  export async function generateMenu(input: GenerateInput, callModel?: CallModel): Promise<{
    accepted: Map<string, Dish>; failed: Map<string, ValidationError[]> }>
  export const MAX_RETRIES = 2
  export class AiUnavailableError extends Error {}
  ```
- La implementación por defecto de `callModel` usa `generateObject({ model: google(process.env.GEMINI_MODEL!), schema: menuResponseSchema, prompt })`. Un error de red se relanza como `AiUnavailableError`.

- [ ] **Step 1: Write the failing test** con un `callModel` falso:
  - Primera respuesta válida para las 2 comidas → 1 llamada, `failed.size === 0`.
  - Primera respuesta con la cena inválida, segunda válida → 2 llamadas; el segundo prompt contiene solo `2026-11-30:dinner` y el texto del error; el almuerzo aceptado en la primera se conserva.
  - Siempre inválida → exactamente `1 + MAX_RETRIES` = 3 llamadas y la llave en `failed`.
  - `callModel` que lanza → `generateMenu` rechaza con `AiUnavailableError`.
  - `buildMenuPrompt` incluye cada código del catálogo con su tamaño y unidad, los minutos máximos (o "no limit" para `relaxed`), los `pantry` y la regla de no exceder `maxRepeats`.
- [ ] **Step 2:** `npm run test -- menu-generate` → FAIL.
- [ ] **Step 3:** implementar. El prompt va en inglés (instrucciones al modelo) y pide nombres de platos en español de Chile.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(web): generate weekly menus with Gemini and retries`.

### Task 7: Base de datos

**Files:** Modify `web/package.json` (`drizzle-orm`, `@neondatabase/serverless`, `drizzle-kit`, scripts `db:generate`, `db:migrate`); Create `web/drizzle.config.ts`, `web/lib/db/schema.ts`, `web/lib/db/index.ts`, `web/drizzle/` (migraciones generadas), `web/.env.example`

**Interfaces:**
- Produces: `db` (cliente Drizzle con `drizzle-orm/neon-http`) y las tablas de §5.2 del diseño con estos nombres de exportación: `household`, `person`, `personBodyData`, `routineSlot`, `routineAttendance`, `recipe`, `week`, `weekMeal`, `weekMealAttendee`, `alreadyHave`, `purchase`, `shareLink`. Columnas exactamente como §5.2 (en `snake_case` en SQL, `camelCase` en TS). `purchase` incluye además `meal_ids` (jsonb: ids de las comidas con plato al momento de comprar, para saber qué comidas cubre la compra). Restricciones: `household.owner_user_id` único; `recipe (household_id, normalized_name)` único; `week_meal (week_id, date, meal)` único; índice único parcial `week (household_id) where status = 'active'`; `share_link.token` único; borrado en cascada desde `household`.
- Las tablas de Better Auth se agregan en Task 8 con su CLI dentro del mismo `schema.ts`.

- [ ] **Step 1:** escribir `schema.ts`, `index.ts`, `drizzle.config.ts` y `.env.example` (solo nombres).
- [ ] **Step 2:** `npm run db:generate` → crea una migración SQL en `web/drizzle/`; revisarla.
- [ ] **Step 3:** `npm run db:migrate` contra la rama `dev` de Neon → termina sin errores.
- [ ] **Step 4:** `npx drizzle-kit check` → sin conflictos; `npm run typecheck` → PASS.
- [ ] **Step 5: Commit** `feat(web): add Drizzle schema and Neon client` (revisar que `.env.local` no esté en el diff).

### Task 8: Cuentas con Better Auth

**Files:** Modify `web/package.json` (`better-auth`); Create `web/lib/auth.ts`, `web/lib/auth-client.ts`, `web/lib/session.ts`, `web/app/api/auth/[...all]/route.ts`, `web/app/(auth)/sign-in/page.tsx`, `web/app/(auth)/sign-up/page.tsx`, `web/proxy.ts`; Modify `web/lib/db/schema.ts`, `web/app/page.tsx`

**Interfaces:**
- Produces:
  ```ts
  export const auth                              // betterAuth({ database: drizzleAdapter(db, { provider: "pg" }), emailAndPassword: { enabled: true, minPasswordLength: 8 }, plugins: [nextCookies()] })
  export async function requireOwner(): Promise<{ userId: string; householdId: string }> // crea el hogar si no existe; sin sesión → redirect("/sign-in")
  export async function nextOwnerRoute(householdId: string): Promise<"/onboarding/people" | "/onboarding/routine" | "/onboarding/start" | "/week">
  ```
- Errores (textos-interfaz): correo ya usado, contraseña corta, inicio fallido.

- [ ] **Step 1:** generar las tablas de Better Auth con su CLI hacia `schema.ts`, `npm run db:generate` y `npm run db:migrate`.
- [ ] **Step 2:** implementar `auth.ts`, la ruta `[...all]` con `toNextJsHandler`, `proxy.ts` (redirige rutas `/week`, `/onboarding`, `/settings` sin cookie de sesión a `/sign-in`; `/h/*` y `/api/auth/*` quedan públicas), las dos pantallas con los textos y `/` que redirige según `nextOwnerRoute`.
- [ ] **Step 3: Probar en el navegador** (`npm run dev`): crear cuenta → llega a `/onboarding/people`; repetir el correo → "Ese correo ya tiene una cuenta. Inicia sesión con él."; contraseña de 7 → "Usa una contraseña de al menos 8 caracteres."; salir e ingresar con contraseña mala → "El correo o la contraseña no coinciden. Revísalos y vuelve a intentarlo."; abrir `/week` sin sesión → `/sign-in`.
- [ ] **Step 4:** anotar los 5 casos en `docs/PRUEBAS.md`; lint, typecheck, test y build → PASS.
- [ ] **Step 5: Commit** `feat(web): add email and password accounts`.

### Task 9: Primer uso, paso 1 · Personas

**Files:** Create `web/lib/people.ts`, `web/components/steps-indicator.tsx`, `web/components/person-form.tsx`, `web/app/onboarding/layout.tsx`, `web/app/onboarding/people/page.tsx`, `web/app/onboarding/people/actions.ts`; Test `web/lib/people.test.ts`

**Interfaces:**
- Consumes: `quickFactor`, `formatFactor`, `factorLabel`, `parseDecimal`, `catalog`, `requireOwner`.
- Produces:
  ```ts
  export type PersonInput = { id?: string; alias: string; ageBand: AgeBand; appetite: Appetite;
    manualFactor?: number; restrictions: Restriction[]; excludedCodes: string[] }
  export function validatePeople(people: PersonInput[]): string | null
  export function resolveFactor(p: PersonInput): { factor: number; source: "quick" | "manual" }
  // actions.ts
  export async function savePeople(people: PersonInput[]): Promise<{ error: string } | void> // redirige a /onboarding/routine
  ```

- [ ] **Step 1: Write the failing test** `people.test.ts`: `[]` → "Agrega al menos una persona para continuar."; alias `"  "` → "Escribe un alias para cada persona para continuar."; `"Cami"` y `"cami"` → "Ya hay una persona llamada Cami. Usa otro alias para distinguirlas."; `excludedCodes: ["inventado"]` → error; válido → `null`; `resolveFactor` con `manualFactor: 1.3` → `{ factor: 1.3, source: "manual" }`, sin él → factor rápido y `"quick"`.
- [ ] **Step 2:** `npm run test -- people` → FAIL.
- [ ] **Step 3:** implementar `people.ts`; luego la pantalla según el wireframe 1 (paso 1) y `DESIGN.md` §6.7–6.8, con "Agregar persona" (confirmación "Agregaste a Flo a tu casa."), porción en palabras ("Su porción es **normal (1,0×)**. Puedes ajustarla a mano."), restricciones y alergias de la lista cerrada, y búsqueda de alimentos en el catálogo. El enlace "Calcular la porción con sus datos (opcional)" queda oculto hasta Task 25. `savePeople` vuelve a validar en el servidor y reemplaza las personas del hogar en una transacción.
- [ ] **Step 4:** `npm run test -- people` → PASS; probar en el navegador los 3 errores y un guardado con 3 personas; anotar en `PRUEBAS.md`.
- [ ] **Step 5: Commit** `feat(web): add household people onboarding step`.

### Task 10: Primer uso, pasos 2 y 3 · Rutina e inicio de la semana

**Files:** Create `web/lib/week-builder.ts`, `web/components/routine-grid.tsx`, `web/app/onboarding/routine/{page.tsx,actions.ts}`, `web/app/onboarding/start/{page.tsx,actions.ts}`, `web/lib/db/queries/week.ts`; Test `web/lib/week-builder.test.ts`

**Interfaces:**
- Consumes: `weekDates`, `weekdayOf`, `isMealPast`, `formatDay`, `catalog`.
- Produces:
  ```ts
  export type RoutineSlot = { weekday: number; meal: Meal; cookTime: CookTime; personIds: string[] }
  export type PersonSnapshot = Omit<Attendee, "ateOut">
  export function buildWeekMeals(input: { start: string; now: Date; routine: RoutineSlot[];
    people: PersonSnapshot[]; guests: Record<string, number> /* llave `${date}:${meal}` */ }): {
    meals: Omit<PlannedMeal, "id">[]; summary: { inHome: number; empty: Slot[] } }
  export function staplesToMark(): string[] // códigos con staple = true
  // queries/week.ts
  export async function createWeek(householdId: string, start: string, guests: Record<string, number>): Promise<string> // weekId
  export async function loadWeekState(weekId: string): Promise<{ week: { id: string; start: string; version: number }; meals: PlannedMeal[]; alreadyHave: Set<string> }>
  ```

- [ ] **Step 1: Write the failing test**
  - Rutina con todos en casa, inicio `2026-11-30`, `now` = `2026-11-30T12:00:00Z` → 14 comidas `planned`, `dish: null`.
  - `now` = `2026-11-30T20:00:00Z` → 13 comidas (el almuerzo del lunes ya pasó).
  - Almuerzo de lunes sin personas y `guests["2026-11-30:lunch"] = 2` → la comida existe con `attendees: []` y `guests: 2`.
  - Almuerzo de martes sin personas ni invitados → no está en `meals` y sí en `summary.empty`.
  - Sin nadie en ninguna comida → `meals.length === 0` (la pantalla muestra "Nadie come en casa esta semana…").
  - `staplesToMark()` contiene `"sal"` y `"aceite-vegetal"` y no `"arroz"`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** implementar `week-builder.ts`; la pantalla de rutina (wireframe 1, paso 2: grilla de 14 comidas con fecha, una fila por persona, tiempo por comida; en celular, un día a la vez) que guarda `routine_slot` y `routine_attendance`; la pantalla de inicio (fecha, máximo de repeticiones, invitados por comida y el resumen) cuyo botón "Armar menú de la semana" crea la semana con `createWeek` (copia asistentes, inserta básicos en `already_have`) y continúa a Task 11. "Repetir el menú de la semana pasada" no se muestra hasta Task 22.
- [ ] **Step 4:** → PASS; probar en el navegador la rutina y el resumen; anotar.
- [ ] **Step 5: Commit** `feat(web): add routine and week start onboarding`.

### Task 11: Armar el menú y pantalla del menú

**Files:** Create `web/lib/db/queries/recipes.ts`, `web/app/week/menu/{page.tsx,actions.ts}`, `web/components/week-grid.tsx`, `web/components/meal-card.tsx`, `web/app/week/layout.tsx` (navegación de `textos-interfaz.md`)

**Interfaces:**
- Consumes: `generateMenu`, `loadWeekState`, `requireOwner`.
- Produces:
  ```ts
  export async function saveRecipe(householdId: string, dish: Dish): Promise<string> // reutiliza por normalized_name
  export async function buildMenu(weekId: string): Promise<{ error: string } | void>   // Server Action
  ```
- Componentes: `WeekGrid` recibe `meals: PlannedMeal[]` y `actions: { canChangeDish: boolean }`; `MealCard` muestra fecha, comida, plato (Fraunces), minutos, quiénes comen, "mismo plato" si se repite, y la etiqueta de destino según `DESIGN.md` §6.2.

- [ ] **Step 1:** implementar `buildMenu`: arma `MealRequest[]` de las comidas sin plato, llama a `generateMenu`, guarda cada plato aceptado con `saveRecipe` y asigna `recipe_id`; las fallidas quedan sin plato con su razón. Mientras corre, la pantalla muestra "Armando tu menú con lo que hay en el catálogo…".
- [ ] **Step 2:** pantalla `/week/menu` (wireframe 3, paso 1 del indicador), con "Tu menú está listo. Revísalo y cambia lo que no te guste." y, para comidas fallidas o con la IA caída, los mensajes de error de `textos-interfaz.md` con "Volver a armar el menú". "Cambiar plato" se ve pero se habilita en Task 21. Las comidas de `summary.empty` se muestran como "sin nadie en casa".
- [ ] **Step 3: Probar en el navegador** con la clave real: hogar de 3 personas, una vegetariana → 14 platos, ninguno con carne en sus comidas, almuerzos rápidos ≤ 20 min; desconectar la red (o poner un modelo inválido en `.env.local`) → mensaje "No pudimos conectarnos…"; anotar en `PRUEBAS.md`.
- [ ] **Step 4:** lint, typecheck, test, build → PASS. Marcar APP-02 en `CHECKLIST.md` con evidencia.
- [ ] **Step 5: Commit** `feat(web): build weekly menu with AI and recipe book`. Abrir PR `feat(web): add household setup and AI weekly menu` hacia `dev` cuando el autor lo pida.

---

## Fase 2 · Lista y carrito (APP-03, rama `feat/shopping-list-cart`)

### Task 12: Categoría en el catálogo

**Files:** Modify `web/data/catalog.json`, `web/lib/types.ts` (`category: Category` obligatorio), `web/lib/catalog.ts`, `web/lib/catalog.test.ts`, `scripts/catalog/coverage.mjs` si valida campos

**Interfaces:**
- Produces: `export const CATEGORIES = ["Frutas y verduras", "Carnes y pescados", "Lácteos y huevos", "Abarrotes", "Panadería", "Congelados"] as const` y `type Category = typeof CATEGORIES[number]`, en el orden en que se muestran. Si una entrada no calza en ninguna, se agrega una categoría y se anota en `textos-interfaz.md`.

- [ ] **Step 1: Write the failing test:** toda entrada tiene `category` ∈ `CATEGORIES`; `getEntry("papa")?.category === "Frutas y verduras"`; `getEntry("salmon")?.category === "Carnes y pescados"`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** agregar `category` a las 81 entradas siguiendo la skill `catalogo-sku-jumbo` (sin tocar SKU ni fechas de verificación) y actualizar la lista de categorías de `textos-interfaz.md` §5.
- [ ] **Step 4:** → PASS; `node scripts/catalog/coverage.mjs` sin errores.
- [ ] **Step 5: Commit** `feat(catalog): add category to every entry`.

### Task 13: Cantidades y lista de compras (regla 6)

**Files:** Create `web/lib/quantities.ts`, `web/lib/shopping-list.ts`; Test `web/lib/quantities.test.ts`, `web/lib/shopping-list.test.ts`

**Interfaces:**
- Produces:
  ```ts
  // quantities.ts
  export function mealServings(meal: PlannedMeal, covered: boolean): number
  // covered = false: suma factores de asistentes con ateOut = false + guests; covered = true: todos los asistentes + guests
  export function mealNeeds(meal: PlannedMeal, covered: boolean): Map<string, number>
  // shopping-list.ts
  export type ListItem = { code: string; entry: CatalogEntry; needed: number; inHome: number; packages: number;
    leftover: number; destinations: Slot[]; alreadyHave: boolean }
  export type ShoppingList = { toBuy: { category: Category; items: ListItem[] }[]; staples: ListItem[];
    pending: ListItem[]; cart: { sku: string; qty: number; code: string }[] }
  export function buildShoppingList(input: { meals: PlannedMeal[]; now: Date; alreadyHave: Set<string>;
    pantry: Map<string, number>; covered: (mealId: string) => boolean }): ShoppingList
  ```
- Reglas: solo cuentan comidas no pasadas con plato y `state = "planned"` (las `carriedFromMealId` van a `pending`, cubiertas por lo que hay en casa). `packages = ceil(max(0, needed − inHome) / packageSize)`; `leftover = packages × packageSize − max(0, needed − inHome)`. Productos con `staple` van a `staples`. `cart` excluye `alreadyHave` y `packages = 0`.

- [ ] **Step 1: Write the failing test**
  - `mealServings` con factores 1,0 + 0,6 + 1,25 y 1 invitado, nadie afuera → `3.85`; con el de 1,25 `ateOut` y `covered=false` → `2.6`; igual con `covered=true` → `3.85`.
  - Dos comidas con `arroz` 80 g por porción y 3,85 porciones cada una → `needed = 616`, `packages = 1`, `leftover = 384`, `destinations` con las 2 comidas.
  - `pantry` con `arroz: 700` → `packages = 0` y `arroz` fuera de `cart`.
  - `alreadyHave` con `tomate` → `alreadyHave: true` y fuera de `cart`, con sus destinos intactos.
  - `sal` aparece en `staples`, no en `toBuy`.
  - Comida pasada (`now` después) → sus ingredientes no cuentan.
  - Regla 6: para todo ítem de la lista, `destinations.length >= 1`.
  - `toBuy` sigue el orden de `CATEGORIES`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** implementar ambos módulos.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(web): compute shopping list with destinations and leftovers`.

### Task 14: Enlace al carrito (regla 7)

**Files:** Create `web/lib/cart-link.ts`; Test `web/lib/cart-link.test.ts`

**Interfaces:**
- Produces: `export function buildCartUrl(items: { sku: string; qty: number }[]): string | null` (null si la lista está vacía; lanza `Error` si un SKU no está en el catálogo o `qty` no es entero > 0). Sigue la skill `enlace-carrito-jumbo`.

- [ ] **Step 1: Write the failing test**
  ```ts
  expect(buildCartUrl([{ sku: "1628", qty: 1 }, { sku: "6659", qty: 2 }]))
    .toBe("https://www.jumbo.cl/?sku=1628,6659&qty=1,2")
  expect(buildCartUrl([])).toBeNull()
  expect(() => buildCartUrl([{ sku: "999999999", qty: 1 }])).toThrow()
  expect(() => buildCartUrl([{ sku: "1628", qty: 0 }])).toThrow()
  expect(() => buildCartUrl([{ sku: "1628", qty: 1.5 }])).toThrow()
  ```
- [ ] **Step 2:** → FAIL. **Step 3:** implementar. **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(web): build Jumbo cart link from catalog SKUs`.

### Task 15: Pantalla de la lista, "Ya lo tengo" e imprimir

**Files:** Create `web/app/week/list/{page.tsx,actions.ts}`, `web/app/week/list/print/page.tsx`, `web/components/shopping-list.tsx`, `web/components/list-item.tsx`

**Interfaces:**
- Consumes: `buildShoppingList`, `loadWeekState`.
- Produces: `toggleAlreadyHave(weekId: string, code: string, value: boolean): Promise<void>` (insertar o borrar en `already_have`, idempotente). `ShoppingList` (componente) recibe `list: ShoppingList` y `permissions: { canMarkHave: boolean; canBuildCart: boolean }`.

- [ ] **Step 1:** implementar la pantalla según el wireframe 5 y `DESIGN.md` §6.3–6.4: secciones "Para comprar" (por categoría), "Básicos de la despensa", "Ya en casa por un plato pendiente"; cada producto con envase, ×N, destinos, "Te sobrarán ~…" y la casilla "Ya lo tengo"; el resumen y "Armar carrito en Jumbo" (desactivado con el mensaje "Marcaste todo como…" si `cart` está vacío); "Abre tu carrito en jumbo.cl. Precio y stock los ves allá."; enlace "Imprimir lista".
- [ ] **Step 2:** `/week/list/print`: lista por categoría con cantidad de envases, sin SKU ni enlaces, con estilos `@media print`.
- [ ] **Step 3: Probar en el navegador:** marcar y desmarcar "Ya lo tengo" en dos pestañas y recargar (estado consistente), desmarcar un básico (pasa al carrito), marcar todo (mensaje y botón desactivado), imprimir (vista previa sin SKU); anotar.
- [ ] **Step 4:** lint, typecheck, test, build → PASS.
- [ ] **Step 5: Commit** `feat(web): add shopping list with already-have marks and print view`.

### Task 16: Carrito listo y registro de compra

**Files:** Create `web/lib/purchases.ts`, `web/lib/db/queries/purchases.ts`, `web/app/week/cart/{page.tsx,actions.ts}`, `web/components/cart-summary.tsx`; Test `web/lib/purchases.test.ts`

**Interfaces:**
- Consumes: `buildCartUrl`, `buildShoppingList`.
- Produces:
  ```ts
  export type PurchaseItem = { code: string; sku: string; qty: number }
  export function samePurchase(a: PurchaseItem[], b: PurchaseItem[]): boolean // ignora el orden
  export async function buildCart(weekId: string): Promise<{ url: string; items: PurchaseItem[] } | { error: string }>
  // Si samePurchase(items, última compra de la semana) → devuelve la última url sin insertar.
  ```

- [ ] **Step 1: Write the failing test:** `samePurchase` igual con otro orden → `true`; distinta `qty` → `false`; lista vacía vs. vacía → `true`.
- [ ] **Step 2:** → FAIL. **Step 3:** implementar `purchases.ts` y `buildCart` (dentro de una transacción que lee la última compra y decide; guarda `url`, `items` y `meal_ids`). **Step 4:** → PASS.
- [ ] **Step 5:** pantalla `/week/cart` (wireframe 6): "Tu carrito está listo", "Abrir carrito en Jumbo" (enlace, botón principal), "Copiar enlace" con su confirmación, el aviso fijo, "Si el carrito llega vacío o falta algo, agrégalo desde su ficha.", la lista enviada con destinos y "Ver ficha" (URL del catálogo), "Guardamos tu compra…" e "Ir a Mi semana".
- [ ] **Step 6: Probar en el navegador con carrito de invitado:** abrir el enlace en una ventana de incógnito y comprobar que Jumbo carga los productos y cantidades enviados; hacer doble clic en "Armar carrito en Jumbo" y comprobar en la base que hay una sola fila en `purchase`; anotar en `PRUEBAS.md`.
- [ ] **Step 7:** lint, typecheck, test, build → PASS. Marcar APP-03 en `CHECKLIST.md`.
- [ ] **Step 8: Commit** `feat(web): add cart page and purchase record`. PR `feat(web): add shopping list and Jumbo cart`. **Punto de despliegue** (diseño §6.1): cuando el autor lo pida, crear el proyecto en Vercel (Root Directory `web`), cargar las variables con la rama principal de Neon, correr `db:migrate` contra ella y hacer el PR `dev → main` con merge commit.

---

## Fase 3 · La semana en marcha (APP-07, rama `feat/week-tracking`)

### Task 17: Lo que hay en casa

**Files:** Create `web/lib/pantry.ts`; Test `web/lib/pantry.test.ts`; Modify `web/lib/db/queries/week.ts` (`loadPantryInput(householdId)`), `web/app/week/list/page.tsx` y `web/app/week/cart/actions.ts` (pasar `pantry` real y `covered` real)

**Interfaces:**
- Produces:
  ```ts
  export type PantryWeek = { start: string; purchases: PurchaseItem[][]; meals: PlannedMeal[] }
  export function computePantry(weeks: PantryWeek[], now: Date): Map<string, number> // en la unidad del catálogo
  export function isCovered(meal: PlannedMeal, week: PantryWeek): boolean // alguna compra de la semana se hizo con este plato asignado
  ```
- Algoritmo (no lo determinan las pruebas solas):
  ```text
  stock[code] = 0
  para cada semana en orden de start:
    si code es perecible: stock[code] = min(stock[code], arrastre_perecible[code])   // solo lo de la semana anterior
    stock[code] += Σ qty × packageSize de las compras de la semana
    stock[code] -= Σ necesidades (covered = true) de las comidas cocinadas (pasadas, state = planned) de la semana
    stock[code] = max(0, stock[code])
    arrastre_perecible[code] = stock[code]   // lo que pasa a la semana siguiente
  ```
  `isCovered` usa `purchase.meal_ids` (Task 7), que `buildCart` llena en Task 16.

- [ ] **Step 1: Write the failing test**
  - Semana 1: compra 1 × arroz (1000 g), una comida cocinada usa 616 g → `arroz = 384`.
  - Semana 2 sin compras ni comidas cocinadas → `arroz = 384` (no perecible pasa).
  - `tomate` (perecible): compra 1000 g en la semana 1, usa 300 → 700 en la semana 2; en la semana 3 → 0.
  - Comida no pasada → no descuenta.
  - Nunca negativo.
- [ ] **Step 2:** → FAIL. **Step 3:** implementar y conectar `pantry` y `covered` en lista y carrito. **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(web): track household pantry across weeks`.

### Task 18: Mi semana

**Files:** Create `web/app/week/page.tsx`, `web/components/today-card.tsx`; Modify `web/lib/auth.ts`/`nextOwnerRoute` (con semana activa y compra → `/week`)

- [ ] **Step 1:** Server Action `setGuests(mealId: string, guests: number)` (entero de 0 a 20; `SPEC.md` §5.3: los invitados se cambian durante la semana) y pantalla según el wireframe 2 y los textos de "2. Mi semana", con el número de invitados editable en cada comida que queda: la comida de hoy con "Comí afuera" y "Cambiar plato", "qué hacer hoy", aviso de plato pendiente, comidas que quedan, la compra de la semana, "En casa" con los sobrantes de `computePantry` y enlace a "Armar semana siguiente".
- [ ] **Step 2: Probar en el navegador** con una semana con compra: aparecen hoy, lo que queda y los sobrantes; anotar.
- [ ] **Step 3:** lint, typecheck, test, build → PASS.
- [ ] **Step 4: Commit** `feat(web): add my week screen`.

### Task 19: Comí afuera

**Files:** Create `web/lib/ate-out.ts`, `web/app/week/meals/[mealId]/ate-out/{page.tsx,actions.ts}`, `web/components/ate-out-form.tsx`; Test `web/lib/ate-out.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export function validateAteOut(personIds: string[]): string | null // [] → "Marca al menos a una persona para continuar."
  export function applyAteOut(meal: PlannedMeal, personIds: string[], covered: boolean): {
    attendees: Attendee[]; state: MealState; clearDish: boolean }
  export async function markAteOut(mealId: string, personIds: string[]): Promise<{ error: string } | void>
  ```

- [ ] **Step 1: Write the failing test:** `[]` → la acción devuelve "Marca al menos a una persona para continuar." (`validateAteOut`); todos y `covered=true` → `state: "pending"`; todos y `covered=false` → `clearDish: true`, `state: "planned"`; algunos → `state: "planned"`, `clearDish: false` y esos con `ateOut: true`.
- [ ] **Step 2:** → FAIL. **Step 3:** implementar y la pantalla (wireframe 7). **Step 4:** → PASS.
- [ ] **Step 5: Probar en el navegador:** antes de comprar, marcar a uno → la lista baja; después de comprar, marcar a todos → plato pendiente y oferta de correrlo; anotar.
- [ ] **Step 6: Commit** `feat(web): add ate-out marks and pending dishes`.

### Task 20: Correr un plato pendiente

**Files:** Create `web/lib/reschedule.ts`, `web/app/week/meals/[mealId]/move/{page.tsx,actions.ts}`; Test `web/lib/reschedule.test.ts`

**Interfaces:**
- Consumes: `COOK_TIME_MINUTES`, `dishConflicts`, `isMealPast`.
- Produces:
  ```ts
  export function canHost(target: PlannedMeal, dish: Dish): boolean // tiempo y regla 2 con los asistentes no ateOut
  export function moveOptions(pending: PlannedMeal, meals: PlannedMeal[], now: Date): PlannedMeal[] // posteriores, no pasadas, canHost
  export function applyMove(meals: PlannedMeal[], pendingId: string, targetId: string, now: Date): {
    meals: PlannedMeal[]; toNextWeek: Dish[] }
  export class StaleWeekError extends Error {}
  export async function moveDish(weekId: string, version: number, pendingId: string, targetId: string): Promise<{ error: string } | void>
  ```
- Cascada: el plato desplazado del destino busca, en orden cronológico después del destino, la primera comida no pasada que `canHost` y la desplaza a su vez; si no hay, va a `toNextWeek`. El original queda `state: "moved"`, sin plato. Las opciones se ordenan con los platos con perecibles primero. Al guardar, `UPDATE week SET version = version + 1 WHERE id = ? AND version = ?`; 0 filas → `StaleWeekError` → texto de conflicto (agregarlo a `textos-interfaz.md`: "Alguien cambió la semana mientras la editabas. Revisa cómo quedó y vuelve a intentarlo.").

- [ ] **Step 1: Write the failing test:** opciones excluyen comidas pasadas, rápidas para un plato de 40 min y las de alguien vegetariano para un plato con carne; mover a una comida vacía no desplaza nada; mover a una ocupada desplaza en cascada; sin lugar → el desplazado sale en `toNextWeek`.
- [ ] **Step 2:** → FAIL. **Step 3:** implementar y la pantalla (wireframe 7, parte "¿A qué comida lo corres?") con el mensaje "… no cabe en ninguna comida que queda…" cuando no hay opciones. **Step 4:** → PASS.
- [ ] **Step 5:** probar en el navegador una cascada y el conflicto de versión (dos pestañas); anotar.
- [ ] **Step 6: Commit** `feat(web): move pending dishes with cascade`.

### Task 21: Cambiar plato

**Files:** Create `web/lib/recipe-options.ts`, `web/app/week/meals/[mealId]/change/{page.tsx,actions.ts}`; Test `web/lib/recipe-options.test.ts`

**Interfaces:**
- Consumes: `validateMenu` (una comida), `generateMenu` (una comida), `computePantry`, `StaleWeekError`.
- Produces:
  ```ts
  export function recipeOptions(meal: PlannedMeal, recipes: (Dish & { id: string })[], others: PlannedMeal[],
    pantry: Map<string, number>, maxRepeats: number): { recipe: Dish & { id: string }; inHome: number; toBuy: number }[]
  export async function changeDish(weekId: string, version: number, mealId: string, choice: { recipeId: string } | { generate: true }): Promise<{ error: string } | void>
  ```
- Orden: más ingredientes en casa primero; solo recetas que pasan las reglas 1–5 en esa comida.

- [ ] **Step 1: Write the failing test:** excluye una receta con carne si alguien es vegetariano, una de 40 min en comida rápida y una que ya llega a `maxRepeats`; ordena por `inHome` descendente.
- [ ] **Step 2:** → FAIL. **Step 3:** implementar; pantalla según el wireframe 4 (reglas de la comida, cantidad de platos del recetario, "Generar plato nuevo con IA", aviso de que el carrito nuevo trae solo lo que falta); habilitar "Cambiar plato" en `MealCard`. **Step 4:** → PASS.
- [ ] **Step 5:** probar en el navegador ambos caminos y que la lista se recalcula; anotar.
- [ ] **Step 6: Commit** `feat(web): change a dish from the recipe book or AI`.

### Task 22: Semana siguiente, repetir el menú y ajustes del hogar

**Files:** Create `web/lib/next-week.ts`, `web/app/week/new/{page.tsx,actions.ts}`, `web/app/settings/{page.tsx,layout.tsx}`, `web/app/settings/people/page.tsx`, `web/app/settings/routine/page.tsx`; Test `web/lib/next-week.test.ts`

**Interfaces:**
- Consumes: `buildWeekMeals`, `validateMenu`, `computePantry`, `generateMenu`, `PersonForm`, `RoutineGrid`.
- Produces:
  ```ts
  export function carryPending(previous: PlannedMeal[], next: Omit<PlannedMeal, "id">[], now: Date): Omit<PlannedMeal, "id">[]
  // pendientes de la semana anterior van a las primeras comidas que canHost; carriedFromMealId = id original
  export function repeatLastWeek(previous: PlannedMeal[], next: Omit<PlannedMeal, "id">[], maxRepeats: number): Omit<PlannedMeal, "id">[]
  // mismo plato a la misma (weekday, meal); si no pasa reglas 2–4, dish = null
  ```

- [ ] **Step 1: Write the failing test:** un pendiente entra en la primera comida que lo admite y queda con `carriedFromMealId`; repetir copia el plato del lunes almuerzo al lunes almuerzo; un plato con carne no se copia a una comida donde ahora come alguien vegetariano.
- [ ] **Step 2:** → FAIL. **Step 3:** implementar; `/week/new` (fecha, invitados, "Armar menú de la semana" que envía a Gemini lo que hay en casa como `pantry`, y "Repetir el menú de la semana pasada"); al crear la nueva, la anterior pasa a `closed`. Ajustes del hogar reutiliza `PersonForm` y `RoutineGrid` y permite cambiar el máximo de repeticiones. **Step 4:** → PASS.
- [ ] **Step 5:** probar en el navegador: semana con un pendiente → la siguiente lo trae primero y la lista lo pone en "Ya en casa por un plato pendiente"; repetir semana; editar rutina; anotar.
- [ ] **Step 6:** lint, typecheck, test, build → PASS. Marcar APP-07.
- [ ] **Step 7: Commit** `feat(web): add next week, repeat menu and household settings`. PR `feat(web): track the week, pending dishes and pantry`.

---

## Fase 4 · Enlaces compartidos y datos del cuerpo (APP-08, rama `feat/share-links-body-data`)

### Task 23: Permisos y enlaces compartidos (regla 8)

**Files:** Create `web/lib/permissions.ts`, `web/lib/share-token.ts`, `web/lib/db/queries/links.ts`, `web/app/settings/links/{page.tsx,actions.ts}`, `web/components/share-link-form.tsx`; Test `web/lib/permissions.test.ts`, `web/lib/share-token.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type LinkPermissions = { canMarkAteOut: boolean; canMarkHave: boolean; canChangeDish: boolean; canBuildCart: boolean }
  export type Viewer = { kind: "owner"; userId: string; householdId: string }
    | { kind: "link"; linkId: string; householdId: string; ownerAlias: string; permissions: LinkPermissions }
  export type Action = "view" | "mark_ate_out" | "mark_have" | "change_dish" | "build_cart" | "manage_household" | "view_body_data"
  export function can(viewer: Viewer, action: Action): boolean
  export class ForbiddenError extends Error {}
  export function assertCan(viewer: Viewer, action: Action): void
  export async function getViewer(token?: string): Promise<Viewer | { kind: "inactive" }> // vencido o revocado → inactive
  export function generateShareToken(): string // crypto.randomBytes(16).toString("base64url")
  export function validateLinkInput(i: { label: string; days: number }): string | null
  ```

- [ ] **Step 1: Write the failing test:** dueño puede todo; enlace nunca puede `manage_household` ni `view_body_data`; enlace con permisos por defecto (`canMarkAteOut`, `canMarkHave` en `true`) no puede `change_dish` ni `build_cart`; `view` siempre; token de 22 caracteres que cumple `/^[A-Za-z0-9_-]{22}$/` y 1.000 tokens distintos; `validateLinkInput({ label: "", days: 7 })` → "Escribe para quién es el enlace, así lo reconoces después."; `days: 31` → "Elige cuántos días dura el enlace, entre 1 y 30.".
- [ ] **Step 2:** → FAIL. **Step 3:** implementar; refactorizar **todas** las Server Actions existentes para que empiecen con `const viewer = await getViewer(token); assertCan(viewer, …)` (el dueño entra sin token). Pantalla de enlaces (wireframe 8) con permisos por defecto, duración (7), copiar y revocar, y el texto fijo de la regla 8. **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(web): add share links with permissions`.

### Task 24: Vista por enlace compartido

**Files:** Create `web/app/h/[token]/{layout.tsx,page.tsx}`, `web/app/h/[token]/list/page.tsx`, `web/app/h/[token]/cart/page.tsx`, `web/app/h/[token]/meals/[mealId]/{ate-out,change,move}/page.tsx`, `web/lib/shared-view.ts`; Test `web/lib/shared-view.test.ts`

**Interfaces:**
- Produces: `export function toSharedMeals(meals: PlannedMeal[]): SharedMeal[]` donde `SharedMeal` tiene asistentes solo con `{ personId, alias, ateOut }` (sin `factor`, restricciones ni nada del cuerpo). Las consultas de `/h/*` no hacen `join` con `person_body_data` ni con tablas de Better Auth.

- [ ] **Step 1: Write the failing test:** las llaves de cada asistente en `toSharedMeals` son exactamente `["alias", "ateOut", "personId"]`.
- [ ] **Step 2:** → FAIL. **Step 3:** implementar las pantallas reutilizando `WeekGrid`, `ShoppingList`, `AteOutForm` con los permisos del visitante; los permisos no habilitados muestran "… no está habilitado en este enlace. Si lo necesitas, pídeselo a {alias del dueño}."; enlace inactivo → "Este enlace ya no está activo" sin datos. **Step 4:** → PASS.
- [ ] **Step 5: Probar en el navegador** en una ventana de incógnito: enlace con permisos por defecto (marca "comí afuera" y "ya lo tengo", no ve "Cambiar plato" ni "Armar carrito"); llamar a la acción de cambiar plato con el token (desde la consola o un formulario modificado) → rechazada; revocar → "Este enlace ya no está activo"; anotar.
- [ ] **Step 6: Commit** `feat(web): add shared week view by link`.

### Task 25: Porción con datos del cuerpo y consentimiento

**Files:** Create `web/app/settings/people/[personId]/{page.tsx,actions.ts}`, `web/components/body-data-form.tsx`; Modify `web/components/person-form.tsx` (mostrar el enlace opcional), `web/lib/db/queries/household.ts`

**Interfaces:**
- Consumes: `bodyFactor`, `validateBodyData`, `assertCan(viewer, "view_body_data")`.
- Produces:
  ```ts
  export async function saveBodyFactor(personId: string, input: { factor: number; body?: BodyData; consent: boolean }): Promise<{ error: string } | void>
  // consent = false → solo guarda factor y factor_source = "body"; body nunca llega al servidor
  export async function deleteBodyData(personId: string): Promise<void>
  export async function withdrawConsent(householdId: string): Promise<void> // borra todos los person_body_data y body_data_consent_at
  ```

- [ ] **Step 1:** `BodyDataForm` es un componente de cliente que calcula con `bodyFactor` en el navegador. Con la casilla de consentimiento marcada envía `body`; sin ella, solo `factor`. Muestra "según tus datos, tu porción es grande (1,3×)" y permite ajustar.
- [ ] **Step 2:** borrar desde la ficha y retirar el consentimiento ("Borramos los datos del cuerpo de Flo. Su porción queda en 0,6×.").
- [ ] **Step 3: Probar en el navegador:** sin consentimiento, comprobar en la pestaña de red que la petición no lleva peso ni altura y que `person_body_data` no tiene fila; con consentimiento, hay fila; borrar → no hay fila y el factor queda; anotar.
- [ ] **Step 4:** lint, typecheck, test, build → PASS. Marcar APP-08.
- [ ] **Step 5: Commit** `feat(web): add body-data portion with consent`. PR `feat(web): add share links and body-data portions`.

---

## Fase 5 · Cierre (APP-04, APP-05, DB-01, rama `chore/responsive-docs`)

### Task 26: Responsive, prueba con una persona e instrucciones

**Files:** Modify pantallas que lo necesiten, `docs/PRUEBAS.md`, `README.md` (raíz) o `web/README.md`, `web/.env.example`

- [ ] **Step 1:** recorrer todas las pantallas a 375 px y 1280 px en el navegador de vista previa y corregir lo que se salga del wireframe de celular (una tarjeta por día, un día a la vez en la rutina); sin desplazamiento horizontal.
- [ ] **Step 2:** prueba con al menos 1 persona real (APP-04): primer uso → menú → lista → carrito de invitado → comí afuera; medir el tiempo hasta el carrito (criterio de éxito de `SPEC.md` §2) y anotar observaciones en `PRUEBAS.md`.
- [ ] **Step 3:** instrucciones de instalación y ejecución local (APP-05): requisitos, `npm install`, crear `.env.local` desde `.env.example`, `npm run db:migrate`, `npm run dev`, `npm run test`.
- [ ] **Step 4:** DB-01: comprobar en la app desplegada que el flujo completo guarda y lee de la rama principal de Neon; anotar.
- [ ] **Step 5:** lint, typecheck, test, build → PASS. Marcar APP-04, APP-05 y DB-01.
- [ ] **Step 6: Commit** `docs: add local setup and real-user test`. PR `chore(web): responsive pass and setup docs`. El despliegue final (VC-01) se hace solo cuando el autor lo pida.
