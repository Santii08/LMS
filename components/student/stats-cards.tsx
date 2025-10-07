import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Award, Clock, TrendingUp } from "lucide-react"

interface StatsCardsProps {
  enrolledCount: number
  completedCount: number
  totalHours: number
  averageProgress: number
}

export function StatsCards({ enrolledCount, completedCount, totalHours, averageProgress }: StatsCardsProps) {
  const stats = [
    {
      title: "Cursos Inscritos",
      value: enrolledCount,
      icon: BookOpen,
      description: "Cursos activos",
    },
    {
      title: "Cursos Completados",
      value: completedCount,
      icon: Award,
      description: "Certificaciones obtenidas",
    },
    {
      title: "Horas de Estudio",
      value: totalHours,
      icon: Clock,
      description: "Tiempo invertido",
    },
    {
      title: "Progreso Promedio",
      value: `${averageProgress}%`,
      icon: TrendingUp,
      description: "En todos los cursos",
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
