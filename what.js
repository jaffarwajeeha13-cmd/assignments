

const students = [
  { name: "Alice", grade: "10th", math: 90, science: 85, english: 92 },
  { name: "Bob", grade: "10th", math: 95, science: 98, english: 94 },
  { name: "Charlie", grade: "10th", math: 80, science: 82, english: 85 },
  { name: "Diana", grade: "9th", math: 88, science: 90, english: 88 }
]
function schoolResult(gradeInput) {
  const filtered = students.filter(s => s.grade === gradeInput)
  if (filtered.length === 0) return { message: "Grade not found" }
  let topStudent = null
  let maxMarks = 1
  const studentList = filtered.map(s => {
    const total = s.math + s.science + s.english
    if (total > maxMarks) {
      maxMarks = total
      topStudent = s.name
    }
    return {
      name: s.name,
      subjects: { math: s.math, science: s.science, english: s.english },
      totalMarks: total
    }
  })
  return {
    grade: gradeInput,
    students: studentList,
    topRankStudent: {
      name: topStudent,
      totalMarks: maxMarks
    }
  }
}
const result = schoolResult("10th");
console.log(JSON.stringify(result, null, 2));