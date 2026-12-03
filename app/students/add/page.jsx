"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  UserRound,
  Users,
  MapPin,
  GraduationCap,
  ArrowLeft,
  Save,
} from "lucide-react"
import Link from "next/link"

const AddNewStudent = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    fatherName: "",
    motherName: "",
    guardianPhone: "",
    village: "",
    upazila: "",
    district: "",
    division: "",
    class: "",
    group: "",
    roll: "",
    registration: "",
    previousGPA: "",
    admissionDate: "",
    status: "Active",
  })

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const studentData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      bloodGroup: formData.bloodGroup,
      fatherName: formData.fatherName,
      motherName: formData.motherName,
      guardianPhone: formData.guardianPhone,
      address: {
        village: formData.village,
        upazila: formData.upazila,
        district: formData.district,
        division: formData.division,
      },
      education: {
        class: formData.class,
        group: formData.group,
        roll: formData.roll,
        registration: formData.registration,
        previousGPA: Number(formData.previousGPA),
        admissionDate: formData.admissionDate,
        status: formData.status,
      },
    }

    try {
      const res = await fetch("http://localhost:5000/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(studentData),
      })

      const data = await res.json()

      if (res.ok) {
        alert("Student added successfully!")
        console.log(data)
      } else {
        alert(data.message)
      }
    } catch (error) {
      console.log("Error:", error)
    }

    console.log(studentData)
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="outline" size="icon" type="button">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Add New Student
              </h1>
              <p className="text-sm text-muted-foreground">
                Enter student information to create a new record.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <UserRound className="h-5 w-5 text-primary" />
                <CardTitle>Personal Information</CardTitle>
              </div>
              <CardDescription>
                Basic information about the student.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label>Full Name *</Label>
                <Input
                  placeholder="Enter student name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input
                  type="email"
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Phone Number *</Label>
                <Input
                  placeholder="01712345678"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Date of Birth</Label>
                <Input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleChange("dateOfBirth", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Gender</Label>
                <Select onValueChange={(v) => handleChange("gender", v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select onValueChange={(v) => handleChange("bloodGroup", v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>
                  <SelectContent>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                      (group) => (
                        <SelectItem key={group} value={group}>
                          {group}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Guardian Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <CardTitle>Guardian Information</CardTitle>
              </div>
              <CardDescription>
                Parent and guardian contact details.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Father&apos;s Name</Label>
                <Input
                  placeholder="Enter father's name"
                  value={formData.fatherName}
                  onChange={(e) => handleChange("fatherName", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Mother&apos;s Name</Label>
                <Input
                  placeholder="Enter mother's name"
                  value={formData.motherName}
                  onChange={(e) => handleChange("motherName", e.target.value)}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>Guardian Phone</Label>
                <Input
                  placeholder="01812345678"
                  value={formData.guardianPhone}
                  onChange={(e) =>
                    handleChange("guardianPhone", e.target.value)
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <CardTitle>Address Information</CardTitle>
              </div>
              <CardDescription>
                Student&apos;s residential address.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-5 sm:grid-cols-2">
              {[
                ["village", "Village", "Enter village"],
                ["upazila", "Upazila", "Enter upazila"],
                ["district", "District", "Enter district"],
                ["division", "Division", "Enter division"],
              ].map(([key, label, placeholder]) => (
                <div key={key} className="space-y-2">
                  <Label>{label}</Label>
                  <Input
                    placeholder={placeholder}
                    value={formData[key]}
                    onChange={(e) => handleChange(key, e.target.value)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Academic Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <CardTitle>Academic Information</CardTitle>
              </div>
              <CardDescription>
                Class, roll, registration and admission details.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Class *</Label>
                <Input
                  placeholder="e.g. 10"
                  value={formData.class}
                  onChange={(e) => handleChange("class", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Group</Label>
                <Select onValueChange={(v) => handleChange("group", v)}>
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
              </div>

              <div className="space-y-2">
                <Label>Roll Number *</Label>
                <Input
                  placeholder="Enter roll number"
                  value={formData.roll}
                  onChange={(e) => handleChange("roll", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Registration Number</Label>
                <Input
                  placeholder="Enter registration number"
                  value={formData.registration}
                  onChange={(e) => handleChange("registration", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Previous GPA</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  max="5"
                  placeholder="e.g. 4.85"
                  value={formData.previousGPA}
                  onChange={(e) => handleChange("previousGPA", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Admission Date</Label>
                <Input
                  type="date"
                  value={formData.admissionDate}
                  onChange={(e) =>
                    handleChange("admissionDate", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>Student Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(v) => handleChange("status", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Graduated">Graduated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Submit Buttons */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Button type="button" variant="outline">
              Cancel
            </Button>

            <Button type="submit" className="gap-2">
              <Save className="h-4 w-4" />
              Save Student
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddNewStudent
