import { create } from "zustand"
import { persist } from "zustand/middleware"

interface Student {
  id: number
  name: string
  classroomId: number
  attendance: "present" | "absent"
}

interface Classroom {
  id: number
  name: string
  capacity: number
}

interface ClassroomState {
  students: Student[]
  classrooms: Classroom[]
  selectedClassroomId: number | null

  addStudent: (name: string) => void
  removeStudent: (id: number) => void
  moveStudent: (studentId: number, classroomId: number) => void
  toggleAttendance: (id: number) => void
  setSelectedClassroom: (id: number) => void

  getTotalStudents: () => number
  getStudentsByClassroom: (id: number) => Student[]
}

export const useClassroomStore = create<ClassroomState>()(
  persist(
    (set, get) => ({
      students: [],
      classrooms: [
        { id: 1, name: "Class A", capacity: 5 },
        { id: 2, name: "Class B", capacity: 3 },
      ],
      selectedClassroomId: 1,

      addStudent: (name) =>
        set((state) => {
          const classId = state.selectedClassroomId!
          const count = state.students.filter(
            (s) => s.classroomId === classId
          ).length

          const classroom = state.classrooms.find(
            (c) => c.id === classId
          )!

          if (count >= classroom.capacity) {
            alert("Classroom is full")
            return state
          }

          return {
            students: [
              ...state.students,
              {
                id: Date.now(),
                name,
                classroomId: classId,
                attendance: "present",
              },
            ],
          }
        }),

      removeStudent: (id) =>
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        })),

      moveStudent: (studentId, classroomId) =>
        set((state) => {
          const count = state.students.filter(
            (s) => s.classroomId === classroomId
          ).length

          const classroom = state.classrooms.find(
            (c) => c.id === classroomId
          )!

          if (count >= classroom.capacity) {
            alert("Target classroom is full")
            return state
          }

          return {
            students: state.students.map((s) =>
              s.id === studentId ? { ...s, classroomId } : s
            ),
          }
        }),

      toggleAttendance: (id) =>
        set((state) => ({
          students: state.students.map((s) =>
            s.id === id
              ? {
                  ...s,
                  attendance:
                    s.attendance === "present"
                      ? "absent"
                      : "present",
                }
              : s
          ),
        })),

      setSelectedClassroom: (id) =>
        set({ selectedClassroomId: id }),

      getTotalStudents: () => get().students.length,

      getStudentsByClassroom: (id) =>
        get().students.filter((s) => s.classroomId === id),
    }),
    {
      name: "classroom-storage",
    }
  )
)