"use client"

import { useClassroomStore } from "@/store/classroomStore"

export default function Navbar() {
  const totalStudents = useClassroomStore(
    (state) => state.students.length
  )

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white p-6 rounded-xl shadow mb-6">
      <h1 className="text-2xl font-bold">Classroom Management</h1>
      <p className="mt-2 text-lg">
        Total Students: <span className="font-semibold">{totalStudents}</span>
      </p>
    </div>
  )
}