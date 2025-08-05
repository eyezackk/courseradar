// Pure grade maths. No DOM, no chrome APIs, so it runs anywhere.

export const GRADE_POINTS = { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 };
export const GRADE_LETTERS = ["F", "E", "D", "C", "B", "A"];
const FAIL_KEYS = ["F", "Ikke bestått"];

export function percent(count, total) {
  return total > 0 ? (count / total) * 100 : 0;
}

export function failedCount(distribution) {
  return FAIL_KEYS.reduce((sum, key) => sum + (distribution[key]?.Alle ?? 0), 0);
}

export function passRate(entry) {
  const total = entry.Antall_kandidater_totalt;
  return percent(total - failedCount(entry.Karakterfordeling), total);
}

// Newest first; autumn before spring within a year.
export function sortGradeEntries(entries) {
  return entries.slice().sort((a, b) => {
    const yearDiff = parseInt(b["Årstall"]) - parseInt(a["Årstall"]);
    if (yearDiff !== 0) return yearDiff;
    return a.Semester === "Høst" ? -1 : 1;
  });
}

const DIFFICULTY_LEVELS = [
  { below: 15, level: 1, label: "Easy" },
  { below: 30, level: 2, label: "Moderate" },
  { below: 45, level: 3, label: "Intermediate" },
  { below: 65, level: 4, label: "Challenging" },
  { below: Infinity, level: 5, label: "Very Hard" },
];

const NO_DIFFICULTY = { level: 0, label: "", avgGrade: "N/A", passRate: 0 };

// Difficulty from the last three semesters: fail rate plus how far the average is from an A.
export function computeDifficulty(entries) {
  if (!entries || entries.length === 0) return NO_DIFFICULTY;

  const recent = sortGradeEntries(entries).slice(0, 3);
  let students = 0;
  let failed = 0;
  let points = 0;
  let graded = 0;

  for (const entry of recent) {
    const distribution = entry.Karakterfordeling;
    students += entry.Antall_kandidater_totalt;
    failed += failedCount(distribution);
    for (const [grade, value] of Object.entries(GRADE_POINTS)) {
      if (distribution[grade]) {
        points += value * distribution[grade].Alle;
        graded += distribution[grade].Alle;
      }
    }
  }

  const avgGradeNum = graded > 0 ? points / graded : 3;
  const score = Math.min(percent(failed, students), 50) + (5 - avgGradeNum) * 10;
  const { level, label } = DIFFICULTY_LEVELS.find((band) => score < band.below);

  return {
    level,
    label,
    avgGrade: GRADE_LETTERS[Math.min(Math.round(avgGradeNum), 5)],
    passRate: Math.round(percent(students - failed, students)),
  };
}

// Text summary of recent semesters, used as context for the grade-prediction chat.
export function summariseGrades(entries) {
  if (!entries || entries.length === 0) return "No grade distribution data available.";

  const lines = sortGradeEntries(entries)
    .slice(0, 3)
    .map((entry) => {
      const season = entry.Semester === "Høst" ? "Autumn" : "Spring";
      const total = entry.Antall_kandidater_totalt;
      const grades = Object.entries(entry.Karakterfordeling)
        .map(([grade, value]) => `${grade}: ${value.Alle} (${percent(value.Alle, total).toFixed(0)}%)`)
        .join(", ");
      return `${season} ${entry["Årstall"]} (${total} students): ${grades}`;
    });

  const diff = computeDifficulty(entries);
  return [
    ...lines.map((line) => line + "\n"),
    `\nOverall difficulty: ${diff.label} (${diff.level}/5)`,
    `\nAverage grade: ${diff.avgGrade}, Pass rate: ${diff.passRate}%`,
  ].join("");
}
