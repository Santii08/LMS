"use client"

import { useState } from "react"
import { NavBar } from "@/components/nav-bar"
import { CourseFilters } from "@/components/courses/course-filters"
import { CourseCard } from "@/components/courses/course-card"
import { useAuth } from "@/contexts/auth-context"
import { db } from "@/lib/db"

export default function CoursesPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [levelFilter, setLevelFilter] = useState("all")

  const allCourses = db.getCourses().filter((c) => c.published)
  const enrollments = user ? db.getEnrollmentsByUser(user.id) : []
  const enrolledCourseIds = enrollments.map((e) => e.courseId)

  const categories = Array.from(new Set(allCourses.map((c) => c.category)))

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch =
      searchQuery === "" ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = categoryFilter === "all" || course.category === categoryFilter

    const matchesLevel = levelFilter === "all" || course.level === levelFilter

    return matchesSearch && matchesCategory && matchesLevel
  })

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold">Catálogo de Cursos</h1>
            <p className="text-muted-foreground mt-2">
              Explora nuestra colección de cursos de infraestructura y tecnología
            </p>
          </div>

          <CourseFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            levelFilter={levelFilter}
            setLevelFilter={setLevelFilter}
            categories={categories}
          />

          <div>
            <p className="text-sm text-muted-foreground mb-4">
              Mostrando {filteredCourses.length} de {allCourses.length} cursos
            </p>
            {filteredCourses.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No se encontraron cursos con los filtros seleccionados</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} isEnrolled={enrolledCourseIds.includes(course.id)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
