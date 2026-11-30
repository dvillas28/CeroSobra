import { sql } from "drizzle-orm"
import {
  type AnyPgColumn,
  boolean,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  primaryKey,
  smallint,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core"

import type { Ingredient } from "@/lib/types"

const AGE_BANDS = ["child", "teen", "adult", "senior"] as const
const APPETITES = ["low", "normal", "high"] as const
const FACTOR_SOURCES = ["quick", "body", "manual"] as const
const MEALS = ["lunch", "dinner"] as const
const COOK_TIMES = ["quick", "normal", "relaxed"] as const
const WEEK_STATUSES = ["active", "closed"] as const
const MEAL_STATES = ["planned", "pending", "moved"] as const
/** Why a meal has no dish after building the menu. */
const BUILD_ERRORS = ["invalid", "unavailable"] as const

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())

// Better Auth tables (user, session, account, verification), written from the
// core schema of the installed better-auth version.

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
})

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
)

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
)

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
)

/** One account owns one household (SPEC.md §5.1). */
export const household = pgTable("household", {
  id: uuid("id").primaryKey().defaultRandom(),
  ownerUserId: text("owner_user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  maxRepeats: integer("max_repeats").notNull().default(2),
  bodyDataConsentAt: timestamp("body_data_consent_at", { withTimezone: true }),
  createdAt: createdAt(),
})

export const person = pgTable("person", {
  id: uuid("id").primaryKey().defaultRandom(),
  householdId: uuid("household_id")
    .notNull()
    .references(() => household.id, { onDelete: "cascade" }),
  alias: text("alias").notNull(),
  ageBand: text("age_band", { enum: AGE_BANDS }).notNull(),
  appetite: text("appetite", { enum: APPETITES }).notNull(),
  portionFactor: numeric("portion_factor", { precision: 3, scale: 2, mode: "number" }).notNull(),
  factorSource: text("factor_source", { enum: FACTOR_SOURCES }).notNull(),
  restrictions: text("restrictions").array().notNull().default(sql`'{}'::text[]`),
  excludedCodes: text("excluded_codes").array().notNull().default(sql`'{}'::text[]`),
  position: integer("position").notNull(),
})

/** Exists only with consent; never read by a shared link (rule 8). */
export const personBodyData = pgTable("person_body_data", {
  personId: uuid("person_id")
    .primaryKey()
    .references(() => person.id, { onDelete: "cascade" }),
  weightKg: numeric("weight_kg", { precision: 5, scale: 1, mode: "number" }).notNull(),
  heightCm: numeric("height_cm", { precision: 5, scale: 1, mode: "number" }).notNull(),
  age: integer("age").notNull(),
  sex: text("sex", { enum: ["male", "female"] }).notNull(),
  activity: text("activity", { enum: ["sedentary", "light", "moderate", "high"] }).notNull(),
})

/** 14 rows per household; weekday 0 = Monday. */
export const routineSlot = pgTable(
  "routine_slot",
  {
    householdId: uuid("household_id")
      .notNull()
      .references(() => household.id, { onDelete: "cascade" }),
    weekday: smallint("weekday").notNull(),
    meal: text("meal", { enum: MEALS }).notNull(),
    cookTime: text("cook_time", { enum: COOK_TIMES }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.householdId, t.weekday, t.meal] })],
)

/** The row exists = that person eats at home in that slot. */
export const routineAttendance = pgTable(
  "routine_attendance",
  {
    personId: uuid("person_id")
      .notNull()
      .references(() => person.id, { onDelete: "cascade" }),
    weekday: smallint("weekday").notNull(),
    meal: text("meal", { enum: MEALS }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.personId, t.weekday, t.meal] })],
)

/** Household recipe book. ingredients qty is per 1.0× portion, in the catalog unit. */
export const recipe = pgTable(
  "recipe",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    householdId: uuid("household_id")
      .notNull()
      .references(() => household.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    normalizedName: text("normalized_name").notNull(),
    minutes: integer("minutes").notNull(),
    ingredients: jsonb("ingredients").$type<Ingredient[]>().notNull(),
    createdAt: createdAt(),
  },
  (t) => [unique("recipe_household_name_unique").on(t.householdId, t.normalizedName)],
)

export const week = pgTable(
  "week",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    householdId: uuid("household_id")
      .notNull()
      .references(() => household.id, { onDelete: "cascade" }),
    startDate: date("start_date", { mode: "string" }).notNull(),
    status: text("status", { enum: WEEK_STATUSES }).notNull().default("active"),
    version: integer("version").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("week_one_active_per_household")
      .on(t.householdId)
      .where(sql`${t.status} = 'active'`),
  ],
)

export const weekMeal = pgTable(
  "week_meal",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    weekId: uuid("week_id")
      .notNull()
      .references(() => week.id, { onDelete: "cascade" }),
    date: date("date", { mode: "string" }).notNull(),
    meal: text("meal", { enum: MEALS }).notNull(),
    cookTime: text("cook_time", { enum: COOK_TIMES }).notNull(),
    guests: integer("guests").notNull().default(0),
    recipeId: uuid("recipe_id").references(() => recipe.id, { onDelete: "set null" }),
    state: text("state", { enum: MEAL_STATES }).notNull().default("planned"),
    carriedFromMealId: uuid("carried_from_meal_id").references((): AnyPgColumn => weekMeal.id, {
      onDelete: "set null",
    }),
    buildError: text("build_error", { enum: BUILD_ERRORS }),
  },
  (t) => [unique("week_meal_slot_unique").on(t.weekId, t.date, t.meal)],
)

/** Copied from the routine when the week is built. */
export const weekMealAttendee = pgTable(
  "week_meal_attendee",
  {
    weekMealId: uuid("week_meal_id")
      .notNull()
      .references(() => weekMeal.id, { onDelete: "cascade" }),
    personId: uuid("person_id")
      .notNull()
      .references(() => person.id, { onDelete: "cascade" }),
    ateOut: boolean("ate_out").notNull().default(false),
  },
  (t) => [primaryKey({ columns: [t.weekMealId, t.personId] })],
)

/** The row exists = "ya lo tengo" for that product this week. */
export const alreadyHave = pgTable(
  "already_have",
  {
    weekId: uuid("week_id")
      .notNull()
      .references(() => week.id, { onDelete: "cascade" }),
    productCode: text("product_code").notNull(),
  },
  (t) => [primaryKey({ columns: [t.weekId, t.productCode] })],
)

export type PurchaseItem = { code: string; sku: string; qty: number }

export const purchase = pgTable("purchase", {
  id: uuid("id").primaryKey().defaultRandom(),
  weekId: uuid("week_id")
    .notNull()
    .references(() => week.id, { onDelete: "cascade" }),
  createdAt: createdAt(),
  items: jsonb("items").$type<PurchaseItem[]>().notNull(),
  url: text("url").notNull(),
  /** Meals with a dish when the cart was built: the meals this purchase covers. */
  mealIds: jsonb("meal_ids").$type<string[]>().notNull(),
})

export const shareLink = pgTable("share_link", {
  id: uuid("id").primaryKey().defaultRandom(),
  householdId: uuid("household_id")
    .notNull()
    .references(() => household.id, { onDelete: "cascade" }),
  token: text("token").notNull().unique(),
  label: text("label").notNull(),
  canMarkAteOut: boolean("can_mark_ate_out").notNull().default(false),
  canMarkHave: boolean("can_mark_have").notNull().default(false),
  canChangeDish: boolean("can_change_dish").notNull().default(false),
  canBuildCart: boolean("can_build_cart").notNull().default(false),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  createdAt: createdAt(),
})
