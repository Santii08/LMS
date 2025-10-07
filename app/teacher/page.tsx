"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { NavBar } from "@/components/nav-bar"
import { TeacherStats } from "@/components/teacher/teacher-stats"
import { CourseList } from "@/components/teacher/course-list"
import { db } from "@/lib/db"

export default function TeacherDashboard() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "teacher")) {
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

  const courses = db.getCoursesByTeacher(user.id)
  const allEnrollments = db.getEnrollments()

  const enrollmentCounts: Record<string, number> = {}
  let totalStudents = 0
  let totalProgress = 0
  let enrollmentCount = 0

  courses.forEach((course) => {
    const courseEnrollments = allEnrollments.filter((e) => e.courseId === course.id)
    enrollmentCounts[course.id] = courseEnrollments.length
    totalStudents += courseEnrollments.length
    courseEnrollments.forEach((e) => {
      totalProgress += e.progress
      enrollmentCount++
    })
  })

  const averageProgress = enrollmentCount > 0 ? Math.round(totalProgress / enrollmentCount) : 0
  const publishedCourses = courses.filter((c) => c.published).length

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Panel de Profesor</h1>
            <p className="text-muted-foreground mt-1">Bienvenido, {user.name}</p>
          </div>

          <TeacherStats
            totalCourses={courses.length}
            totalStudents={totalStudents}
            averageProgress={averageProgress}
            publishedCourses={publishedCourses}
          />

          <CourseList courses={courses} enrollmentCounts={enrollmentCounts} />
        </div>
      </main>
    </div>
  )
}
