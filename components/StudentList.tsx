"use client"

import { useClassroomStore } from "@/store/classroomStore"

export default function StudentList() {
  const students = useClassroomStore((s) => s.students)
  const classrooms = useClassroomStore((s) => s.classrooms)
  const selectedId = useClassroomStore((s) => s.selectedClassroomId)
  const moveStudent = useClassroomStore((s) => s.moveStudent)
  const removeStudent = useClassroomStore((s) => s.removeStudent)
  const toggleAttendance = useClassroomStore((s) => s.toggleAttendance)
//   const toggleAttendance = useClassroomStore(
//     (s) => s.toggleAttendance
//     )
  const filtered = students.filter(
    (s) => s.classroomId === selectedId
  )

  if (filtered.length === 0) {
    return (
      <p className="text-gray-500 italic">
        No students in this classroom
      </p>
    )
  }
  
  return (
    <div className="space-y-4">
      {filtered.map((s) => (
        <div
          key={s.id}
          className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
        >
          <span className="font-medium text-gray-800">
            {s.name}
          </span> <button
  onClick={() => toggleAttendance(s.id)}
  className={`px-3 py-1 rounded text-white ${
    s.attendance === "present"
      ? "bg-green-500"
      : "bg-gray-500"
  }`}
>
  {s.attendance}
</button> 
          <div className="flex text-gray-900 items-center gap-3">
            <select
              value={s.classroomId}
              onChange={(e) =>
                moveStudent(s.id, Number(e.target.value))
              }
              className="border rounded px-2 py-1"
            >
              {classrooms.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
     
            <button
              onClick={() => removeStudent(s.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}