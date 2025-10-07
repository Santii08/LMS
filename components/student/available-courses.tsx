"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Clock } from "lucide-react"
import Link from "next/link"
import type { Course } from "@/lib/types"

interface AvailableCoursesProps {
  courses: Course[]
  enrolledCourseIds: string[]
}

export function AvailableCourses({ courses, enrolledCourseIds }: AvailableCoursesProps) {
  const availableCourses = courses.filter((course) => !enrolledCourseIds.includes(course.id) && course.published)

  if (availableCourses.length === 0) {
    return null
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
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Cursos Disponibles</h2>
        <p className="text-muted-foreground">Explora nuevos cursos para expandir tus conocimientos</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {availableCourses.slice(0, 6).map((course) => (
          <Card key={course.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between gap-2 mb-2">
                <Badge className={getLevelColor(course.level)}>{getLevelText(course.level)}</Badge>
                <Badge variant="outline">{course.category}</Badge>
              </div>
              <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
              <CardDescription>{course.teacherName}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <p className="text-sm text-muted-foreground line-clamp-3">{course.description}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{course.studentsEnrolled}</span>
                </div>
              </div>
              <Button asChild className="w-full mt-auto">
                <Link href={`/courses/${course.id}`}>Ver Detalles</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      {availableCourses.length > 6 && (
        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link href="/courses">Ver Todos los Cursos</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
