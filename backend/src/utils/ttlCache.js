// Tiny in-memory cache whose entries expire after `ttlMs`.
export function createTtlCache(ttlMs) {
  const entries = new Map();

  return {
    get(key) {
      const hit = entries.get(key);
      if (!hit) return undefined;
      if (Date.now() - hit.at > ttlMs) {
        entries.delete(key);
        return undefined;
      }
      return hit.value;
    },
    set(key, value) {
      entries.set(key, { at: Date.now(), value });
    },
  };
}
