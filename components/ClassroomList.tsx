"use client"

import { useClassroomStore } from "@/store/classroomStore"

export default function ClassroomList() {
  const classrooms = useClassroomStore((s) => s.classrooms)
  const selectedId = useClassroomStore((s) => s.selectedClassroomId)
  const setSelected = useClassroomStore((s) => s.setSelectedClassroom)

  return (
    <div className="flex gap-4 mb-6">
      {classrooms.map((c) => (
        <button
          key={c.id}
          onClick={() => setSelected(c.id)}
          className={`px-6 py-2 rounded-lg font-medium transition
            ${
              selectedId === c.id
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  )
}