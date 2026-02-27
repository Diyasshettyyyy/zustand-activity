import { create } from "zustand"

interface Student {
  id: number
  name: string
  classroomId: number
}

interface Classroom {
  id: number
  name: string
}

interface ClassroomState {
  students: Student[]
  classrooms: Classroom[]
  selectedClassroomId: number | null

  addStudent: (name: string) => void
  removeStudent: (id: number) => void
  moveStudent: (studentId: number, classroomId: number) => void
  setSelectedClassroom: (id: number) => void

  getTotalStudents: () => number
  getStudentsByClassroom: (id: number) => Student[]
}

export const useClassroomStore = create<ClassroomState>((set, get) => ({
  students: [],
  classrooms: [
    { id: 1, name: "Class A" },
    { id: 2, name: "Class B" },
  ],
  selectedClassroomId: 1,

  addStudent: (name) =>
    set((state) => ({
      students: [
        ...state.students,
        {
          id: Date.now(),
          name,
          classroomId: state.selectedClassroomId!,
        },
      ],
    })),

  removeStudent: (id) =>
    set((state) => ({
      students: state.students.filter((s) => s.id !== id),
    })),

  moveStudent: (studentId, classroomId) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === studentId ? { ...s, classroomId } : s
      ),
    })),

  setSelectedClassroom: (id) =>
    set({ selectedClassroomId: id }),

  getTotalStudents: () => get().students.length,

  getStudentsByClassroom: (id) =>
    get().students.filter((s) => s.classroomId === id),
}))