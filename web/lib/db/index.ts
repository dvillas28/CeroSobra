import { neon } from "@neondatabase/serverless"
import { drizzle } from "drizzle-orm/neon-http"

import * as schema from "@/lib/db/schema"

const url = process.env.DATABASE_URL
if (!url) throw new Error("DATABASE_URL is not set. Add it to web/.env.local.")

/**
 * HTTP driver: one request per query. It has no interactive transactions, so
 * multi-row writes that must succeed together use db.batch([...]).
 */
export const db = drizzle({ client: neon(url), schema })
