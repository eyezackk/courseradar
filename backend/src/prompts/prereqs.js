export function buildPrereqPrompt({ pageContent, university, courseCode }) {
  return `Extract ONLY the mandatory/required prerequisites from this ${university} course page for course ${courseCode}.

Return ONLY a JSON object (no markdown, no code fences, no explanation):
{
  "required": [{"code": "COURSE_CODE", "name": "Course name in English"}]
}

Rules:
- Only include courses explicitly listed as mandatory/required prerequisites ("forkunnskaper", "obligatoriske forkunnskaper", "emnet forutsetter")
- Do NOT include recommended/anbefalt prerequisites
- If no mandatory prerequisites, return {"required": []}
- Return ONLY valid JSON

Page content:
${pageContent.substring(0, 4000)}`;
}
