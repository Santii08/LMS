"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { NavBar } from "@/components/nav-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Mail } from "lucide-react"
import Link from "next/link"
import { db } from "@/lib/db"

export default function CourseStudentsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string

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

  const course = db.getCourseById(courseId)
  const enrollments = db.getEnrollmentsByCourse(courseId)
  const students = enrollments.map((enrollment) => {
    const student = db.getUserById(enrollment.userId)
    return { ...enrollment, student }
  })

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

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <Button asChild variant="ghost">
            <Link href="/teacher">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Dashboard
            </Link>
          </Button>

          <div>
            <h1 className="text-3xl font-bold">{course.title}</h1>
            <p className="text-muted-foreground mt-1">Estudiantes inscritos</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Estudiantes ({students.length})</CardTitle>
              <CardDescription>Monitorea el progreso de tus estudiantes</CardDescription>
            </CardHeader>
            <CardContent>
              {students.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No hay estudiantes inscritos en este curso todavía
                </p>
              ) : (
                <div className="space-y-4">
                  {students.map(({ student, progress, enrolledAt }) => {
                    if (!student) return null
                    return (
                      <div key={student.id} className="flex items-center gap-4 p-4 rounded-lg border border-border">
                        <Avatar>
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {getInitials(student.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Mail className="h-3 w-3" />
                                <span>{student.email}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{progress}% completado</p>
                              <p className="text-xs text-muted-foreground">
                                Inscrito: {new Date(enrolledAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
