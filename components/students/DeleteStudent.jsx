"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

const DeleteStudent = ({ studentId, studentName, className }) => {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!studentId) {
      alert("Student ID not found.")
      return
    }

    const name = studentName ? ` "${studentName}"` : ""
    if (!window.confirm(`Are you sure you want to delete${name}?`)) {
      return
    }

    setDeleting(true)

    try {
      const res = await fetch(`http://localhost:5000/students/${studentId}`, {
        method: "DELETE",
      })

      if (!res.ok) {
        let message = "Failed to delete student"

        try {
          const result = await res.json()
          message = result.error || result.message || message
        } catch {}

        throw new Error(message)
      }

      alert("Student deleted successfully!")
      router.push("/students")
      router.refresh()
    } catch (error) {
      alert(error.message)
      setDeleting(false)
    }
  }

  return (
    <Button
      type="button"
      variant="destructive"
      className={cn("w-fit cursor-pointer", className)}
      onClick={handleDelete}
      disabled={deleting}
    >
      {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {deleting ? "Deleting..." : "Delete Student"}
    </Button>
  )
}

export default DeleteStudent
