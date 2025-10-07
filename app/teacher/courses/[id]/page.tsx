"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { NavBar } from "@/components/nav-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Save } from "lucide-react"
import Link from "next/link"
import { db } from "@/lib/db"
import type { Course } from "@/lib/types"

export default function EditCoursePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string

  const [course, setCourse] = useState<Course | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "teacher")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (courseId && courseId !== "new") {
      const foundCourse = db.getCourseById(courseId)
      if (foundCourse) {
        setCourse(foundCourse)
      }
    } else if (courseId === "new" && user) {
      setCourse({
        id: Date.now().toString(),
        title: "",
        description: "",
        teacherId: user.id,
        teacherName: user.name,
        category: "",
        level: "beginner",
        duration: "",
        studentsEnrolled: 0,
        createdAt: new Date(),
        published: false,
      })
    }
  }, [courseId, user])

  if (isLoading || !user || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const handleSave = () => {
    setIsSaving(true)
    if (courseId === "new") {
      db.createCourse(course)
    } else {
      db.updateCourse(courseId, course)
    }
    setTimeout(() => {
      setIsSaving(false)
      router.push("/teacher")
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <Button asChild variant="ghost">
            <Link href="/teacher">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Dashboard
            </Link>
          </Button>

          <div>
            <h1 className="text-3xl font-bold">{courseId === "new" ? "Crear Nuevo Curso" : "Editar Curso"}</h1>
            <p className="text-muted-foreground mt-1">Completa la información del curso</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Información del Curso</CardTitle>
              <CardDescription>Detalles básicos del curso</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Título del Curso</Label>
                <Input
                  id="title"
                  value={course.title}
                  onChange={(e) => setCourse({ ...course, title: e.target.value })}
                  placeholder="Ej: Fundamentos de Infraestructura Cloud"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  value={course.description}
                  onChange={(e) => setCourse({ ...course, description: e.target.value })}
                  placeholder="Describe de qué trata el curso..."
                  rows={4}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría</Label>
                  <Input
                    id="category"
                    value={course.category}
                    onChange={(e) => setCourse({ ...course, category: e.target.value })}
                    placeholder="Ej: Infraestructura"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="level">Nivel</Label>
                  <Select value={course.level} onValueChange={(value: any) => setCourse({ ...course, level: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Principiante</SelectItem>
                      <SelectItem value="intermediate">Intermedio</SelectItem>
                      <SelectItem value="advanced">Avanzado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duración</Label>
                <Input
                  id="duration"
                  value={course.duration}
                  onChange={(e) => setCourse({ ...course, duration: e.target.value })}
                  placeholder="Ej: 8 semanas"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="published">Publicar Curso</Label>
                  <p className="text-sm text-muted-foreground">
                    Los estudiantes podrán ver e inscribirse en este curso
                  </p>
                </div>
                <Switch
                  id="published"
                  checked={course.published}
                  onCheckedChange={(checked) => setCourse({ ...course, published: checked })}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button onClick={handleSave} disabled={isSaving} className="flex-1">
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? "Guardando..." : "Guardar Curso"}
            </Button>
            <Button asChild variant="outline">
              <Link href="/teacher">Cancelar</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
