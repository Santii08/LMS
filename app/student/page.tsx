"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { NavBar } from "@/components/nav-bar"
import { StatsCards } from "@/components/student/stats-cards"
import { EnrolledCourses } from "@/components/student/enrolled-courses"
import { AvailableCourses } from "@/components/student/available-courses"
import { db } from "@/lib/db"

export default function StudentDashboard() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "student")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const enrollments = db.getEnrollmentsByUser(user.id)
  const courses = db.getCourses()
  const enrolledCourseIds = enrollments.map((e) => e.courseId)

  const completedCount = enrollments.filter((e) => e.progress === 100).length
  const averageProgress =
    enrollments.length > 0 ? Math.round(enrollments.reduce((acc, e) => acc + e.progress, 0) / enrollments.length) : 0
  const totalHours = enrollments.length * 8

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Bienvenido, {user.name}</h1>
            <p className="text-muted-foreground mt-1">Aquí está tu resumen de aprendizaje</p>
          </div>

          <StatsCards
            enrolledCount={enrollments.length}
            completedCount={completedCount}
            totalHours={totalHours}
            averageProgress={averageProgress}
          />

          <EnrolledCourses enrollments={enrollments} courses={courses} />

          <AvailableCourses courses={courses} enrolledCourseIds={enrolledCourseIds} />
        </div>
      </main>
    </div>
  )
}
