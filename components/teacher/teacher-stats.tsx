import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, TrendingUp, Award } from "lucide-react"

interface TeacherStatsProps {
  totalCourses: number
  totalStudents: number
  averageProgress: number
  publishedCourses: number
}

export function TeacherStats({ totalCourses, totalStudents, averageProgress, publishedCourses }: TeacherStatsProps) {
  const stats = [
    {
      title: "Cursos Creados",
      value: totalCourses,
      icon: BookOpen,
      description: `${publishedCourses} publicados`,
    },
    {
      title: "Estudiantes Totales",
      value: totalStudents,
      icon: Users,
      description: "En todos los cursos",
    },
    {
      title: "Progreso Promedio",
      value: `${averageProgress}%`,
      icon: TrendingUp,
      description: "De tus estudiantes",
    },
    {
      title: "Cursos Activos",
      value: publishedCourses,
      icon: Award,
      description: "Disponibles para estudiantes",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
