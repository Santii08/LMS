import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Circle } from "lucide-react"
import Link from "next/link"
import type { Lesson } from "@/lib/types"
import { cn } from "@/lib/utils"

interface LessonSidebarProps {
  courseId: string
  lessons: Lesson[]
  currentLessonId: string
  progress: number
}

export function LessonSidebar({ courseId, lessons, currentLessonId, progress }: LessonSidebarProps) {
  return (
    <Card className="sticky top-8">
      <CardHeader>
        <CardTitle>Contenido del Curso</CardTitle>
        <div className="space-y-2 mt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progreso</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {lessons.map((lesson) => {
            const isActive = lesson.id === currentLessonId
            const isCompleted = lesson.completed

            return (
              <Link
                key={lesson.id}
                href={`/student/courses/${courseId}/lessons/${lesson.id}`}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg transition-colors",
                  isActive ? "bg-primary/10 border border-primary" : "hover:bg-muted/50",
                )}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn("text-sm font-medium", isActive && "text-primary")}>{lesson.title}</p>
                  <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
