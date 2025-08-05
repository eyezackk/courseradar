// Reshape Karakterweb's data into the format the extension consumes.
export function toExtensionShape(gradeData, questions) {
  const entries = gradeData.semesters.map((semester) => ({
    Semester: semester.season,
    "Årstall": semester.year,
    Karakterskala: semester.scale,
    Antall_kandidater_totalt: semester.candidates?.all ?? 0,
    Karakterfordeling: Object.fromEntries(
      Object.entries(semester.distribution || {}).map(([grade, count]) => [
        grade,
        { Alle: count.all ?? 0 },
      ]),
    ),
  }));

  return { grades: { data: entries }, evaluations: questions };
}
