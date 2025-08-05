import { config } from "../../config.js";
import { anthropic } from "./anthropic.js";
import { openrouter } from "./openrouter.js";

// Configured providers in priority order. Anthropic goes first unless LLM_PROVIDER says otherwise.
export const providers = [anthropic, openrouter]
  .filter((provider) => provider.isConfigured)
  .sort(
    (a, b) =>
      (b.name === config.llm.preferred) - (a.name === config.llm.preferred),
  );

// Ask the first provider; if it fails, fall through to the next one.
export async function complete(prompt) {
  let lastError;
  for (const provider of providers) {
    try {
      return await provider.complete(prompt);
    } catch (err) {
      console.error(`${provider.name} failed:`, err.message);
      lastError = err;
    }
  }
  throw lastError;
}

export { parseJsonLoose } from "./parseJson.js";
