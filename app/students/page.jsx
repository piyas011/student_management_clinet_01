import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import DeleteStudent from "../../components/students/DeleteStudent"

const AllStudents = async () => {
  const res = await fetch("http://localhost:5000/students")
  const students = await res.json()

  return (
    <div>
      <Link href="/" className="">
        <ArrowLeft className="mt-4 ml-4 h-8 w-8 border border-white" />
      </Link>

      <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => (
          <div
            key={student._id}
            className="space-y-3 rounded-xl border bg-card p-5 shadow-sm"
          >
            {/* Student Name */}
            <div>
              <h2 className="text-lg font-semibold">{student.name}</h2>
              <p className="text-sm text-muted-foreground">{student.email}</p>
            </div>

            {/* Basic Information */}
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Phone:</span> {student.phone}
              </p>
            </div>

            {/* View Details */}
            <div className="flex w-full flex-wrap gap-2">
              <Link href={`/students/${student._id}`} className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full cursor-pointer sm:w-fit">
                  View Student Details
                </Button>
              </Link>

              <Link href={`/students/${student._id}/edit`} className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full cursor-pointer sm:w-fit">
                  Edit Student
                </Button>
              </Link>
              <DeleteStudent
                studentId={student._id}
                studentName={student.name}
                className="w-full sm:w-fit"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllStudents
