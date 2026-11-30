import { loadEnvConfig } from "@next/env"
import { defineConfig } from "drizzle-kit"

// Same .env.local that Next.js reads.
loadEnvConfig(process.cwd())

export default defineConfig({
  dialect: "postgresql",
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL! },
  strict: true,
})
