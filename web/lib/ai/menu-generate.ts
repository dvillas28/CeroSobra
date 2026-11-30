import { google, type GoogleLanguageModelOptions } from "@ai-sdk/google"
import { NoObjectGeneratedError, NoOutputGeneratedError, Output, generateText } from "ai"

import { buildMenuPrompt, type GenerateInput } from "@/lib/ai/menu-prompt"
import { menuResponseSchema, type MenuResponse } from "@/lib/menu-schema"
import { validateMenu, type ValidationError } from "@/lib/menu-validate"
import type { Dish } from "@/lib/types"

export { buildMenuPrompt, type GenerateInput, type PantryHint } from "@/lib/ai/menu-prompt"

export type CallModel = (prompt: string) => Promise<MenuResponse>

/** Retries after the first call: 3 calls in total. */
export const MAX_RETRIES = 2

/** The model could not be reached (network, quota, missing key or model). */
export class AiUnavailableError extends Error {
  constructor(cause?: unknown) {
    super("AI provider unavailable", { cause })
    this.name = "AiUnavailableError"
  }
}

/**
 * Calls Gemini with the menu schema. An answer that does not fit the schema
 * counts as an empty menu, so every meal fails validation and is retried.
 */
export const callGemini: CallModel = async (prompt) => {
  const modelId = process.env.GEMINI_MODEL
  if (!modelId) throw new AiUnavailableError(new Error("GEMINI_MODEL is not set"))
  try {
    const { output } = await generateText({
      model: google(modelId),
      output: Output.object({ schema: menuResponseSchema }),
      prompt,
      // The code validates every rule, so deep reasoning only adds minutes of latency.
      providerOptions: {
        google: { thinkingConfig: { thinkingLevel: "low" } } satisfies GoogleLanguageModelOptions,
      },
    })
    return output
  } catch (error) {
    if (NoObjectGeneratedError.isInstance(error) || NoOutputGeneratedError.isInstance(error)) {
      return { meals: [] }
    }
    throw error
  }
}

/**
 * Asks for the whole menu, then retries only the meals that failed, with their
 * errors. Valid meals are kept between calls.
 */
export async function generateMenu(
  input: GenerateInput,
  callModel: CallModel = callGemini,
): Promise<{ accepted: Map<string, Dish>; failed: Map<string, ValidationError[]> }> {
  const accepted = new Map<string, Dish>()
  let pending = input.requests
  let errors = new Map<string, ValidationError[]>()

  for (let attempt = 0; attempt <= MAX_RETRIES && pending.length > 0; attempt++) {
    const round: GenerateInput = { ...input, requests: pending, fixed: [...input.fixed, ...accepted.values()] }
    const prompt = buildMenuPrompt(round, attempt === 0 ? undefined : errors)

    let response: MenuResponse
    try {
      response = await callModel(prompt)
    } catch (error) {
      throw error instanceof AiUnavailableError ? error : new AiUnavailableError(error)
    }

    const result = validateMenu(pending, response, { maxRepeats: input.maxRepeats, fixed: round.fixed })
    for (const [key, dish] of result.accepted) accepted.set(key, dish)
    errors = result.errors
    pending = pending.filter((r) => errors.has(r.key))
  }

  return { accepted, failed: errors }
}
