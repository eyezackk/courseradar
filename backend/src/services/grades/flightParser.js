// Karakterweb is a Next.js app, and its server response embeds the page data as JSON.
// These helpers pull specific JSON values out of that text.

// Returns the balanced {...} or [...] literal that starts at text[start].
export function extractBalanced(text, start) {
  const open = text[start];
  const close = open === "{" ? "}" : "]";
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < text.length; i++) {
    const char = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
    } else if (char === '"') {
      inString = true;
    } else if (char === open) {
      depth++;
    } else if (char === close && --depth === 0) {
      return text.slice(start, i + 1);
    }
  }
  return null;
}

// Finds `marker` (e.g. '"gradeData":') and parses the JSON value right after it.
export function extractJsonAfter(text, marker) {
  const index = text.indexOf(marker);
  if (index === -1) return null;
  const literal = extractBalanced(text, index + marker.length);
  return literal ? JSON.parse(literal) : null;
}
