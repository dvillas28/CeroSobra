import { z } from "zod"

/**
 * Shape of the AI's answer. Numbers are kept loose on purpose: a 0 qty or 0
 * minutes in one meal must fail only that meal (menu-validate.ts, rules 3 and
 * 5), not the whole response.
 */
export const dishSchema = z.object({
  name: z.string().min(1).describe("Dish name in Chilean Spanish"),
  minutes: z.number().describe("Total cooking time in minutes"),
  ingredients: z
    .array(
      z.object({
        code: z.string().describe("Catalog code"),
        qty: z.number().describe("Quantity per 1.0x portion, in the catalog unit"),
      }),
    )
    .min(1),
})

export const menuResponseSchema = z.object({
  meals: z.array(
    z.object({
      date: z.string().describe("YYYY-MM-DD"),
      meal: z.enum(["lunch", "dinner"]),
      dish: dishSchema,
    }),
  ),
})

export type MenuResponse = z.infer<typeof menuResponseSchema>
