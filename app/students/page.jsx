import { Button } from "@/components/ui/button"
import Link from "next/link"

const AllStudents = async () => {
  const res = await fetch("http://localhost:5000/students")
  const students = await res.json()

  return (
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
          <div className="flex w-full gap-2">
            <Link href={`/students/${student._id}`}>
              <Button variant="outline" className="w-fit cursor-pointer">
                View Student Details
              </Button>
            </Link>

            <Link href={`/students/edit`}>
              <Button variant="outline" className="w-fit cursor-pointer">
                Edit Student
              </Button>
            </Link>

            <Button variant="destructive" className="w-fit cursor-pointer">
              Delete Student
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AllStudents
