import Navbar from "@/components/Navbar"
import ClassroomList from "@/components/ClassroomList"
import AddStudentForm from "@/components/AddStudentForm"
import StudentList from "@/components/StudentList"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto">
        <Navbar />
        <ClassroomList />
        <AddStudentForm />
        <StudentList />
      </div>
    </main>
  )
}