"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { Course, Enrollment } from "@/lib/types"

interface EnrolledCoursesProps {
  enrollments: Enrollment[]
  courses: Course[]
}

export function EnrolledCourses({ enrollments, courses }: EnrolledCoursesProps) {
  const enrolledCourses = enrollments.map((enrollment) => {
    const course = courses.find((c) => c.id === enrollment.courseId)
    return { ...enrollment, course }
  })

  if (enrolledCourses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Mis Cursos</CardTitle>
          <CardDescription>No estás inscrito en ningún curso todavía</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/courses">Explorar Cursos</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Mis Cursos</h2>
        <p className="text-muted-foreground">Continúa donde lo dejaste</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {enrolledCourses.map(({ course, progress, id }) => {
          if (!course) return null
          return (
            <Card key={id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                    <CardDescription className="mt-1">{course.teacherName}</CardDescription>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                <div className="mt-auto space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progreso</span>
                    <span className="font-medium">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <Button asChild className="w-full mt-2">
                    <Link href={`/student/courses/${course.id}`}>
                      Continuar
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
