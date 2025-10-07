"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { NavBar } from "@/components/nav-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, PlayCircle, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { db } from "@/lib/db"

export default function StudentCoursePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string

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

  const course = db.getCourseById(courseId)
  const lessons = db.getLessonsByCourse(courseId)
  const enrollment = db.getEnrollmentsByUser(user.id).find((e) => e.courseId === courseId)

  let completedLessons = new Set<string>()
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(`completed_lessons_${courseId}`)
    if (stored) {
      completedLessons = new Set(JSON.parse(stored))
    }
  }

  const progress = lessons.length > 0 ? Math.round((completedLessons.size / lessons.length) * 100) : 0

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <NavBar />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <p>Curso no encontrado</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <Button asChild variant="ghost">
            <Link href="/student">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Dashboard
            </Link>
          </Button>

          <div className="space-y-4">
            <div>
              <h1 className="text-4xl font-bold text-balance">{course.title}</h1>
              <p className="text-muted-foreground mt-2">Por {course.teacherName}</p>
            </div>

            {enrollment && (
              <Card>
                <CardHeader>
                  <CardTitle>Tu Progreso</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {completedLessons.size} de {lessons.length} lecciones completadas
                      </span>
                      <span className="font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Descripción del Curso</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{course.description}</p>
                <div className="flex items-center gap-4 mt-4">
                  <Badge variant="outline">{course.category}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lecciones</CardTitle>
                <CardDescription>{lessons.length} lecciones en este curso</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {lessons.map((lesson, index) => {
                    const isCompleted = completedLessons.has(lesson.id)
                    return (
                      <Link
                        key={lesson.id}
                        href={`/student/courses/${courseId}/lessons/${lesson.id}`}
                        className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">{lesson.title}</h3>
                          <p className="text-sm text-muted-foreground">{lesson.description}</p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{lesson.duration}</span>
                        </div>
                        <div>
                          {isCompleted ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          ) : (
                            <PlayCircle className="h-5 w-5" />
                          )}
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
