import { config } from "../../config.js";

const { apiKey, model } = config.llm.openrouter;

export const openrouter = {
  name: "openrouter",
  isConfigured: Boolean(apiKey),

  async complete(prompt) {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: config.llm.maxTokens,
        messages: [{ role: "user", content: prompt }],
      }),
      signal: AbortSignal.timeout(config.llm.timeoutMs),
    });
    if (!res.ok) throw new Error(`OpenRouter API ${res.status}: ${await res.text()}`);

    const data = await res.json();
    return (data.choices?.[0]?.message?.content || "").trim();
  },
};
