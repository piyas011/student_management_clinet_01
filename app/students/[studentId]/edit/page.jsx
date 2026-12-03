"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  ArrowLeft,
  User,
  Users,
  MapPin,
  GraduationCap,
  CalendarDays,
  Save,
  Loader2,
} from "lucide-react"

const StudentEditPage = () => {
  const { studentId } = useParams()
  const router = useRouter()

  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  // Get Student Data
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await fetch(`http://localhost:5000/students/${studentId}`)

        if (!res.ok) {
          throw new Error("Student information not found")
        }

        const data = await res.json()
        setStudent(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStudent()
  }, [studentId])

  // Update Form Data
  const handleChange = (e) => {
    const { name, value } = e.target

    if (name.includes(".")) {
      const [parent, child] = name.split(".")

      setStudent((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }))
    } else {
      setStudent((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  // Update Select Data
  const handleSelectChange = (name, value) => {
    if (name.includes(".")) {
      const [parent, child] = name.split(".")

      setStudent((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }))
    } else {
      setStudent((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  // Submit Updated Data
  const handleSubmit = async (e) => {
    e.preventDefault()

    setSaving(true)
    setError("")

    try {
      const res = await fetch(`http://localhost:5000/students/${studentId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || "Failed to update student")
      }

      alert("Student updated successfully!")

      router.push(`/students/${studentId}`)
      router.refresh()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
        Loading student information...
      </div>
    )
  }

  // Error State
  if (error && !student) {
    return (
      <div className="p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button asChild className="mt-4">
          <Link href="/students">Back to Students</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" asChild>
              <Link href={`/students/${studentId}`}>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Edit Student
              </h1>

              <p className="text-sm text-muted-foreground">
                Update student information and details
              </p>
            </div>
          </div>

          <div className="rounded-lg border bg-background px-4 py-2">
            <p className="text-xs text-muted-foreground">Student ID</p>
            <p className="font-mono text-sm font-medium">{studentId}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <User className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Edit basic student information
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="grid gap-5 pt-6 md:grid-cols-2">
              <FormField label="Full Name">
                <Input
                  name="name"
                  value={student.name || ""}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  required
                />
              </FormField>

              <FormField label="Email Address">
                <Input
                  name="email"
                  type="email"
                  value={student.email || ""}
                  onChange={handleChange}
                  placeholder="Enter email"
                />
              </FormField>

              <FormField label="Phone Number">
                <Input
                  name="phone"
                  value={student.phone || ""}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </FormField>

              <FormField label="Date of Birth">
                <Input
                  name="dateOfBirth"
                  type="date"
                  value={student.dateOfBirth || ""}
                  onChange={handleChange}
                />
              </FormField>

              <FormField label="Gender">
                <Select
                  value={student.gender || ""}
                  onValueChange={(value) => handleSelectChange("gender", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Blood Group">
                <Select
                  value={student.bloodGroup || ""}
                  onValueChange={(value) =>
                    handleSelectChange("bloodGroup", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>

                  <SelectContent>
                    {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(
                      (group) => (
                        <SelectItem key={group} value={group}>
                          {group}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </FormField>
            </CardContent>
          </Card>

          {/* Guardian Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Users className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <CardTitle>Guardian Information</CardTitle>
                  <CardDescription>
                    Edit parents and guardian details
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="grid gap-5 pt-6 md:grid-cols-2">
              <FormField label="Father's Name">
                <Input
                  name="fatherName"
                  value={student.fatherName || ""}
                  onChange={handleChange}
                  placeholder="Father's name"
                />
              </FormField>

              <FormField label="Mother's Name">
                <Input
                  name="motherName"
                  value={student.motherName || ""}
                  onChange={handleChange}
                  placeholder="Mother's name"
                />
              </FormField>

              <FormField label="Guardian Phone">
                <Input
                  name="guardianPhone"
                  value={student.guardianPhone || ""}
                  onChange={handleChange}
                  placeholder="Guardian phone number"
                />
              </FormField>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <CardTitle>Address Information</CardTitle>
                  <CardDescription>
                    Edit student&apos;s current address
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="grid gap-5 pt-6 md:grid-cols-2">
              <FormField label="Village">
                <Input
                  name="address.village"
                  value={student.address?.village || ""}
                  onChange={handleChange}
                  placeholder="Village"
                />
              </FormField>

              <FormField label="Upazila">
                <Input
                  name="address.upazila"
                  value={student.address?.upazila || ""}
                  onChange={handleChange}
                  placeholder="Upazila"
                />
              </FormField>

              <FormField label="District">
                <Input
                  name="address.district"
                  value={student.address?.district || ""}
                  onChange={handleChange}
                  placeholder="District"
                />
              </FormField>

              <FormField label="Division">
                <Input
                  name="address.division"
                  value={student.address?.division || ""}
                  onChange={handleChange}
                  placeholder="Division"
                />
              </FormField>
            </CardContent>
          </Card>

          {/* Education Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <CardTitle>Education Information</CardTitle>
                  <CardDescription>
                    Edit academic and examination details
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="grid gap-5 pt-6 md:grid-cols-2">
              <FormField label="Class">
                <Input
                  name="education.class"
                  value={student.education?.class || ""}
                  onChange={handleChange}
                  placeholder="Class"
                />
              </FormField>

              <FormField label="Group">
                <Select
                  value={student.education?.group || ""}
                  onValueChange={(value) =>
                    handleSelectChange("education.group", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select group" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Science">Science</SelectItem>
                    <SelectItem value="Humanities">Humanities</SelectItem>
                    <SelectItem value="Business Studies">
                      Business Studies
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <FormField label="Roll Number">
                <Input
                  name="education.roll"
                  value={student.education?.roll || ""}
                  onChange={handleChange}
                  placeholder="Roll number"
                />
              </FormField>

              <FormField label="Registration Number">
                <Input
                  name="education.registration"
                  value={student.education?.registration || ""}
                  onChange={handleChange}
                  placeholder="Registration number"
                />
              </FormField>

              <FormField label="Previous GPA">
                <Input
                  name="education.previousGPA"
                  type="number"
                  step="0.01"
                  min="0"
                  max="5"
                  value={student.education?.previousGPA ?? ""}
                  onChange={handleChange}
                  placeholder="Previous GPA"
                />
              </FormField>
            </CardContent>
          </Card>

          {/* Admission Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <CalendarDays className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <CardTitle>Admission Information</CardTitle>
                  <CardDescription>
                    Edit admission date and student status
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="grid gap-5 pt-6 md:grid-cols-2">
              <FormField label="Admission Date">
                <Input
                  name="admissionDate"
                  type="date"
                  value={student.admissionDate || ""}
                  onChange={handleChange}
                />
              </FormField>

              <FormField label="Student Status">
                <Select
                  value={student.status || ""}
                  onValueChange={(value) => handleSelectChange("status", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && <p className="text-sm text-destructive">{error}</p>}

          {/* Form Actions */}
          <div className="sticky bottom-0 flex flex-col-reverse justify-end gap-3 border-t bg-background/95 py-4 backdrop-blur sm:flex-row">
            <Button type="button" variant="outline" asChild>
              <Link href={`/students/${studentId}`}>Cancel</Link>
            </Button>

            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Update Student
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Reusable Form Field
const FormField = ({ label, children }) => {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  )
}

export default StudentEditPage
