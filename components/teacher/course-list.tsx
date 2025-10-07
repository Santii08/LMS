"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Edit, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import type { Course } from "@/lib/types"

interface CourseListProps {
  courses: Course[]
  enrollmentCounts: Record<string, number>
}

export function CourseList({ courses, enrollmentCounts }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Mis Cursos</CardTitle>
          <CardDescription>No has creado ningún curso todavía</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/teacher/courses/new">Crear Primer Curso</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Mis Cursos</h2>
          <p className="text-muted-foreground">Gestiona y edita tus cursos</p>
        </div>
        <Button asChild>
          <Link href="/teacher/courses/new">Crear Nuevo Curso</Link>
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between gap-2 mb-2">
                <Badge variant={course.published ? "default" : "secondary"}>
                  {course.published ? (
                    <>
                      <Eye className="mr-1 h-3 w-3" />
                      Publicado
                    </>
                  ) : (
                    <>
                      <EyeOff className="mr-1 h-3 w-3" />
                      Borrador
                    </>
                  )}
                </Badge>
                <Badge variant="outline">{course.category}</Badge>
              </div>
              <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
              <CardDescription>{course.level}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{enrollmentCounts[course.id] || 0} estudiantes inscritos</span>
              </div>
              <div className="flex gap-2 mt-auto">
                <Button asChild variant="outline" className="flex-1 bg-transparent">
                  <Link href={`/teacher/courses/${course.id}`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </Link>
                </Button>
                <Button asChild variant="outline" className="flex-1 bg-transparent">
                  <Link href={`/teacher/courses/${course.id}/students`}>Ver Estudiantes</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
