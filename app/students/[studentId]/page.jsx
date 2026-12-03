import Link from "next/link"
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Users,
  CalendarDays,
  Hash,
  Pencil,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import DeleteStudent from "@/components/students/DeleteStudent"

// Reusable Information Component
const InfoItem = ({ label, value, icon: Icon }) => {
  return (
    <div className="flex items-start gap-3">
      {Icon && (
        <div className="rounded-lg bg-muted p-2">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      )}

      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium break-words">{value ?? "Not provided"}</p>
      </div>
    </div>
  )
}

// Main Component
const StudentDetailsPage = async ({ params }) => {
  const { studentId } = await params

  let student = null

  try {
    const res = await fetch(`http://localhost:5000/students/${studentId}`, {
      cache: "no-store",
    })

    if (!res.ok) {
      throw new Error("Student not found")
    }

    student = await res.json()
  } catch (error) {
    console.error("Student Fetch Error:", error)
  }

  // Student Not Found
  if (!student || student.error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold">Student Not Found!</h2>
        <p className="text-muted-foreground">
          Unable to find student information.
        </p>

        <Button asChild>
          <Link href="/students">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>
    )
  }

  const education = student.education || {}
  const address = student.address || {}

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Button variant="ghost" asChild className="mb-3 -ml-3">
              <Link href="/students">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Students
              </Link>
            </Button>

            <h1 className="text-2xl font-bold tracking-tight">
              Student Details
            </h1>

            <p className="text-sm text-muted-foreground">
              Complete student profile and academic information.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <Link href={`/students/${studentId}/edit`} className="flex-1 sm:flex-none">
              <Button variant="outline" className="w-full sm:w-fit">
                <Pencil className="mr-2 h-4 w-4" />
                Edit Student
              </Button>
            </Link>

            <DeleteStudent
              studentId={studentId}
              studentName={student.name}
              className="w-full sm:w-fit"
            />
          </div>
        </div>

        {/* Profile Card */}
        <Card>
          <CardContent className="flex flex-col items-center gap-5 p-6 sm:flex-row">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary/10 text-3xl font-bold text-primary">
                {student.name?.charAt(0)?.toUpperCase() || "S"}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold">{student.name}</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {student.email}
              </p>

              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                <Badge>Class {education.class || "N/A"}</Badge>

                <Badge variant="outline">Roll: {education.roll || "N/A"}</Badge>

                <Badge
                  variant={
                    student.status === "Active" ? "default" : "secondary"
                  }
                >
                  {student.status || "Unknown"}
                </Badge>
              </div>
            </div>

            <div className="rounded-xl bg-muted p-4 text-center">
              <GraduationCap className="mx-auto mb-2 h-7 w-7 text-primary" />
              <p className="text-xs text-muted-foreground">Previous GPA</p>
              <p className="text-2xl font-bold">
                {education.previousGPA ?? "N/A"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Personal Information
            </CardTitle>
            <CardDescription>
              Basic personal and contact information.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem label="Full Name" value={student.name} />
            <InfoItem
              label="Date of Birth"
              value={student.dateOfBirth}
              icon={CalendarDays}
            />
            <InfoItem label="Gender" value={student.gender} icon={User} />
            <InfoItem label="Blood Group" value={student.bloodGroup} />
            <InfoItem label="Phone Number" value={student.phone} icon={Phone} />
            <InfoItem label="Email Address" value={student.email} icon={Mail} />
          </CardContent>
        </Card>

        {/* Guardian Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Guardian Information
            </CardTitle>
            <CardDescription>
              Parent and emergency contact information.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem label="Father's Name" value={student.fatherName} />
            <InfoItem label="Mother's Name" value={student.motherName} />
            <InfoItem
              label="Guardian Phone"
              value={student.guardianPhone}
              icon={Phone}
            />
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Address Information
            </CardTitle>
            <CardDescription>
              Student&apos;s residential address.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <InfoItem label="Village" value={address.village} />
            <InfoItem label="Upazila" value={address.upazila} />
            <InfoItem label="District" value={address.district} />
            <InfoItem label="Division" value={address.division} />
          </CardContent>
        </Card>

        {/* Education Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Education Information
            </CardTitle>
            <CardDescription>Academic and examination details.</CardDescription>
          </CardHeader>

          <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem label="Class" value={education.class} />
            <InfoItem label="Group" value={education.group} />
            <InfoItem label="Roll Number" value={education.roll} icon={Hash} />
            <InfoItem
              label="Registration Number"
              value={education.registration}
              icon={Hash}
            />
            <InfoItem label="Previous GPA" value={education.previousGPA} />
          </CardContent>
        </Card>

        {/* Admission Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5" />
              Admission Information
            </CardTitle>
          </CardHeader>

          <CardContent className="grid gap-6 sm:grid-cols-2">
            <InfoItem label="Admission Date" value={student.admissionDate} />
            <InfoItem label="Current Status" value={student.status} />
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="border-t py-5 text-center text-xs text-muted-foreground">
          Student Management System © 2026
        </footer>
      </div>
    </div>
  )
}

export default StudentDetailsPage
