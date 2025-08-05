import { createApp } from "./src/app.js";
import { config } from "./src/config.js";
import { providers } from "./src/services/llm/index.js";

if (providers.length === 0) {
  console.error("Set ANTHROPIC_API_KEY and/or OPENROUTER_API_KEY in backend/.env, then run: npm start");
  process.exit(1);
}
console.log("LLM providers (in order):", providers.map((p) => p.name).join(", "));

createApp().listen(config.port, config.host, () => {
  console.log(`CourseRadar backend running on http://localhost:${config.port}`);
});
