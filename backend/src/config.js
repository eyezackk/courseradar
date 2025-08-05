// All environment-driven settings live here so the rest of the code never reads process.env.

export const config = {
  port: Number(process.env.PORT) || 3100,
  host: "127.0.0.1",

  llm: {
    // Which provider to try first. The other one (if configured) is the fallback.
    preferred: process.env.LLM_PROVIDER || null,
    maxTokens: 2048,
    timeoutMs: 60_000,
    anthropic: {
      apiKey: process.env.ANTHROPIC_API_KEY,
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-4-5",
    },
    openrouter: {
      apiKey: process.env.OPENROUTER_API_KEY,
      model: process.env.OPENROUTER_MODEL || "anthropic/claude-haiku-4.5",
    },
  },

  grades: {
    baseUrl: "https://karakterweb.no",
    cacheTtlMs: 60 * 60 * 1000,
    timeoutMs: 15_000,
  },

  prereqs: {
    maxDepth: 4,
    pageTimeoutMs: 8_000,
  },
};
