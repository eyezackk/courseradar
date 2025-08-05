import { config } from "../../config.js";

const { apiKey, model } = config.llm.anthropic;

export const anthropic = {
  name: "anthropic",
  isConfigured: Boolean(apiKey),

  async complete(prompt) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: config.llm.maxTokens,
        messages: [{ role: "user", content: prompt }],
      }),
      signal: AbortSignal.timeout(config.llm.timeoutMs),
    });
    if (!res.ok) throw new Error(`Anthropic API ${res.status}: ${await res.text()}`);

    const data = await res.json();
    return data.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();
  },
};
