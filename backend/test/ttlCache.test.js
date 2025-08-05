import assert from "node:assert/strict";
import { test } from "node:test";
import { createTtlCache } from "../src/utils/ttlCache.js";

test("returns what was stored until the entry expires", async () => {
  const cache = createTtlCache(20);
  cache.set("k", "v");
  assert.equal(cache.get("k"), "v");
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.equal(cache.get("k"), undefined);
});

test("unknown keys are undefined", () => {
  assert.equal(createTtlCache(1000).get("nope"), undefined);
});
