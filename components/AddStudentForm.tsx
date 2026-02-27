"use client"

import { useState } from "react"
import { useClassroomStore } from "@/store/classroomStore"

export default function AddStudentForm() {
  const [name, setName] = useState("")
  const addStudent = useClassroomStore((s) => s.addStudent)

  const handleAdd = () => {
    if (!name.trim()) return
    addStudent(name)
    setName("")
  }

  return (
    <div className="bg-white p-4 text-gray-900 rounded-xl shadow mb-6 flex gap-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter student name"
        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={handleAdd}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded font-medium"
      >
        Add Student
      </button>
    </div>
  )
}