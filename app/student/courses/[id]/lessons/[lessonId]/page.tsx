"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { NavBar } from "@/components/nav-bar"
import { Button } from "@/components/ui/button"
import { LessonContent } from "@/components/lessons/lesson-content"
import { LessonSidebar } from "@/components/lessons/lesson-sidebar"
import { LessonNavigation } from "@/components/lessons/lesson-navigation"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { db } from "@/lib/db"

export default function LessonPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string
  const lessonId = params.lessonId as string

  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "student")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(`completed_lessons_${courseId}`)
      if (stored) {
        setCompletedLessons(new Set(JSON.parse(stored)))
      }
    }
  }, [courseId])

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const course = db.getCourseById(courseId)
  const lessons = db.getLessonsByCourse(courseId)
  const lesson = lessons.find((l) => l.id === lessonId)
  const enrollment = db.getEnrollmentsByUser(user.id).find((e) => e.courseId === courseId)

  if (!course || !lesson) {
    return (
      <div className="min-h-screen bg-background">
        <NavBar />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <p>Lección no encontrada</p>
        </main>
      </div>
    )
  }

  const currentIndex = lessons.findIndex((l) => l.id === lessonId)
  const previousLesson = currentIndex > 0 ? lessons[currentIndex - 1] : undefined
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : undefined

  const lessonsWithCompletion = lessons.map((l) => ({
    ...l,
    completed: completedLessons.has(l.id),
  }))

  const progress = Math.round((completedLessons.size / lessons.length) * 100)

  const handleMarkComplete = () => {
    const newCompleted = new Set(completedLessons)
    newCompleted.add(lessonId)
    setCompletedLessons(newCompleted)
    localStorage.setItem(`completed_lessons_${courseId}`, JSON.stringify(Array.from(newCompleted)))

    // Update enrollment progress
    const newProgress = Math.round((newCompleted.size / lessons.length) * 100)
    if (enrollment) {
      db.updateCourse(courseId, { studentsEnrolled: course.studentsEnrolled })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <Button asChild variant="ghost">
            <Link href={`/student/courses/${courseId}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Curso
            </Link>
          </Button>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <LessonContent
                lesson={lesson}
                onMarkComplete={handleMarkComplete}
                isCompleted={completedLessons.has(lessonId)}
              />

              <LessonNavigation
                courseId={courseId}
                currentLessonId={lessonId}
                previousLessonId={previousLesson?.id}
                nextLessonId={nextLesson?.id}
              />
            </div>

            <div className="lg:col-span-1">
              <LessonSidebar
                courseId={courseId}
                lessons={lessonsWithCompletion}
                currentLessonId={lessonId}
                progress={progress}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
