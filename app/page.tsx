import Link from "next/link"

export default async function Page() {
  return (
    <div className="min-h-screen bg-muted/30">
      <p className="mb-3">Home Page</p>
      <Link href="/students" className="p mt-2 border border-white p-1">
        View All Students
      </Link>
      <Link href="/students/add" className="p ml-2 border border-white p-1">
        Add New Student
      </Link>
    </div>
  )
}
