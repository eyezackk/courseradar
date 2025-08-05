export function buildAnalyzePrompt({ url, university, pageContent }) {
  return `You are a university course analyzer. Analyze this ${university || "Norwegian university"} course page and return ONLY a JSON object (no markdown, no explanation, no code fences) with these fields:
- "courseName": Full course name with code (e.g., "IN1010 - Objektorientert programmering")
- "summary": 2-3 sentence English summary
- "prerequisites": An object with two fields:
  - "required": Array of objects with "code" (course code like "IN1000") and "name" (course name in English). These are MANDATORY prerequisites that students MUST have completed. Only include courses explicitly listed as required/mandatory ("forkunnskaper", "obligatoriske forkunnskaper"). If none, use empty array [].
  - "recommended": A string describing any recommended (but not required) prior knowledge in English. If the page says "anbefalt" or "recommended", put it here. If none, use empty string "".
- "keyTopics": Array of 4-6 key topics in English
- "recommendation": 1-2 sentence recommendation about who this course is for

IMPORTANT: Be precise about required vs recommended prerequisites. Only put courses in "required" if the page explicitly states they are mandatory/required ("forkunnskaper", "obligatoriske forkunnskaper", "emnet forutsetter"). Anything described as "anbefalt"/"recommended"/"useful" goes in "recommended" as text.

The page may be in Norwegian. Always respond in English. Return ONLY valid JSON.

URL: ${url}

Page content:
${pageContent.substring(0, 6000)}`;
}
