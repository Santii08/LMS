import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

interface LessonNavigationProps {
  courseId: string
  currentLessonId: string
  previousLessonId?: string
  nextLessonId?: string
}

export function LessonNavigation({ courseId, currentLessonId, previousLessonId, nextLessonId }: LessonNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {previousLessonId ? (
        <Button asChild variant="outline">
          <Link href={`/student/courses/${courseId}/lessons/${previousLessonId}`}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Lección Anterior
          </Link>
        </Button>
      ) : (
        <div />
      )}

      {nextLessonId ? (
        <Button asChild>
          <Link href={`/student/courses/${courseId}/lessons/${nextLessonId}`}>
            Siguiente Lección
            <ChevronRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      ) : (
        <Button asChild>
          <Link href={`/student/courses/${courseId}`}>Volver al Curso</Link>
        </Button>
      )}
    </div>
  )
}
