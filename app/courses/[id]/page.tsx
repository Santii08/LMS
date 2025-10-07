"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { NavBar } from "@/components/nav-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Clock, Users, BookOpen, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { db } from "@/lib/db"

export default function CourseDetailPage() {
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string
  const [isEnrolling, setIsEnrolling] = useState(false)

  const course = db.getCourseById(courseId)
  const lessons = db.getLessonsByCourse(courseId)
  const enrollment = user ? db.getEnrollmentsByUser(user.id).find((e) => e.courseId === courseId) : null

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

  const handleEnroll = () => {
    if (!user) {
      router.push("/login")
      return
    }

    setIsEnrolling(true)
    db.enrollUser(user.id, courseId)
    setTimeout(() => {
      setIsEnrolling(false)
      router.push(`/student/courses/${courseId}`)
    }, 500)
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20"
      case "intermediate":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
      case "advanced":
        return "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getLevelText = (level: string) => {
    switch (level) {
      case "beginner":
        return "Principiante"
      case "intermediate":
        return "Intermedio"
      case "advanced":
        return "Avanzado"
      default:
        return level
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <Button asChild variant="ghost">
            <Link href="/courses">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Catálogo
            </Link>
          </Button>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={getLevelColor(course.level)}>{getLevelText(course.level)}</Badge>
                  <Badge variant="outline">{course.category}</Badge>
                </div>
                <h1 className="text-4xl font-bold text-balance">{course.title}</h1>
                <p className="text-muted-foreground mt-2">Por {course.teacherName}</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Descripción del Curso</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{course.description}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contenido del Curso</CardTitle>
                  <CardDescription>{lessons.length} lecciones</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lessons.map((lesson, index) => (
                      <div key={lesson.id} className="flex items-start gap-3 p-3 rounded-lg border border-border">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium">{lesson.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">{lesson.description}</p>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground flex-shrink-0">
                          <Clock className="h-4 w-4" />
                          <span>{lesson.duration}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Información del Curso</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Duración</p>
                        <p className="text-sm text-muted-foreground">{course.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Lecciones</p>
                        <p className="text-sm text-muted-foreground">{lessons.length} lecciones</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Estudiantes</p>
                        <p className="text-sm text-muted-foreground">{course.studentsEnrolled} inscritos</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {enrollment ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-green-500">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="font-medium">Ya estás inscrito</span>
                      </div>
                      <Button asChild className="w-full">
                        <Link href={`/student/courses/${courseId}`}>Ir al Curso</Link>
                      </Button>
                    </div>
                  ) : (
                    <Button onClick={handleEnroll} disabled={isEnrolling} className="w-full" size="lg">
                      {isEnrolling ? "Inscribiendo..." : "Inscribirse Ahora"}
                    </Button>
                  )}

                  {!user && (
                    <p className="text-xs text-muted-foreground text-center">
                      Necesitas iniciar sesión para inscribirte
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
