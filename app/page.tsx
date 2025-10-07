"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { BookOpen, GraduationCap, Users, BarChart } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      if (user.role === "student") {
        router.push("/student")
      } else if (user.role === "teacher") {
        router.push("/teacher")
      } else {
        router.push("/admin")
      }
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <BookOpen className="h-20 w-20 text-primary" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-balance">LMS Platform</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Sistema completo de gestión de aprendizaje para infraestructura y tecnología
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/courses">Ver Cursos</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
              <GraduationCap className="h-10 w-10 text-primary" />
              <h3 className="font-semibold text-lg">Aprende</h3>
              <p className="text-sm text-muted-foreground text-center text-pretty">
                Accede a cursos de infraestructura cloud, DevOps y seguridad
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
              <Users className="h-10 w-10 text-primary" />
              <h3 className="font-semibold text-lg">Enseña</h3>
              <p className="text-sm text-muted-foreground text-center text-pretty">
                Crea y gestiona cursos para compartir tu conocimiento
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
              <BarChart className="h-10 w-10 text-primary" />
              <h3 className="font-semibold text-lg">Progresa</h3>
              <p className="text-sm text-muted-foreground text-center text-pretty">
                Monitorea tu avance y obtén certificaciones
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
