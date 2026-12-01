# P3-Herramientas-y-Agentes-IA
Diseño una aplicación web, desde la idea hasta un plan listo para construir, trabajando con agentes de inteligencia artificial

## CeroSobra

CeroSobra arma un menú semanal para tu hogar, te dice para qué comida es cada producto y arma el carrito en Jumbo con un enlace, para que compres solo lo que el menú necesita. La especificación está en [`SPEC.md`](SPEC.md) y el sistema de diseño en [`DESIGN.md`](DESIGN.md).

- **Producción:** [cerosobra.vercel.app](https://cerosobra.vercel.app)
- **Stack:** Next.js 16 (App Router), shadcn con Base UI, Tailwind v4, Neon (Postgres) con Drizzle, Better Auth y Gemini con el AI SDK.

## Instalación y ejecución local

### Requisitos

- **Node.js 20.9 o superior** (Next.js 16 no corre en versiones anteriores) y npm.
- **Una base de datos Postgres en [Neon](https://neon.tech).** El plan gratuito alcanza. Conviene crear una rama propia para desarrollo y no usar la de producción.
- **Una clave de la API de Gemini** desde [Google AI Studio](https://aistudio.google.com/apikey). El plan gratuito alcanza.

### 1. Clonar e instalar

Todo el código de la app vive en `web/`, y los comandos se ejecutan desde ahí.

```bash
git clone https://github.com/dvillas28/CeroSobra.git
cd CeroSobra/web
npm install
```

### 2. Variables de entorno

Copia la plantilla y completa los valores en `web/.env.local`. Ese archivo está en `.gitignore` y nunca se sube al repositorio.

```bash
cp .env.example .env.local
```

| Variable | Qué es | De dónde sale |
|---|---|---|
| `DATABASE_URL` | Cadena de conexión a Postgres | Neon › tu proyecto › *Connect* (cadena con `sslmode=require`) |
| `BETTER_AUTH_SECRET` | Secreto con que Better Auth firma las sesiones | Genéralo con `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | URL base de la app | `http://localhost:3000` en local |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Clave de la API de Gemini | Google AI Studio › *Get API key* |
| `GEMINI_MODEL` | Modelo que arma el menú | `gemini-3.5-flash-lite` (el que usa la app desplegada) |

Sin `DATABASE_URL` la app no arranca. Sin `GEMINI_MODEL` o sin la clave, la app abre, pero no puede armar menús con IA y lo avisa en pantalla.

### 3. Crear las tablas

Aplica las migraciones de `web/drizzle/` a la base de `DATABASE_URL`:

```bash
npm run db:migrate
```

### 4. Ejecutar

```bash
npm run dev
```

Abre http://localhost:3000, crea una cuenta con correo y contraseña (no se verifica el correo) y sigue el primer uso: personas del hogar, rutina de la semana y menú.

### Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en http://localhost:3000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sin generar archivos |
| `npm run test` | Pruebas de `web/lib/` con Vitest (no necesitan base de datos ni clave de Gemini) |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run db:generate` | Genera una migración nueva después de cambiar `web/lib/db/schema.ts` |
| `npm run db:migrate` | Aplica las migraciones pendientes |

### Carrito de Jumbo

La app no lee páginas de Jumbo ni usa su API: arma el enlace `https://www.jumbo.cl/?sku=A,B&qty=1,2` con los SKU del catálogo curado en `web/data/catalog.json`. Para probarlo, ábrelo sin iniciar sesión en Jumbo (carrito de invitado). Los scripts de `scripts/catalog/` sirven solo para curar y volver a verificar ese catálogo y no son parte de la app.

## Estructura

- `web/`: la aplicación Next.js (en Vercel es el *Root Directory*).
- `scripts/catalog/`: scripts para curar y verificar el catálogo.
- `docs/`: diseño, focus group, investigación, pruebas (`docs/PRUEBAS.md`) y evidencia de IA.
- `PLANIFICACION.md` y `CHECKLIST.md`: planificación y avance.
