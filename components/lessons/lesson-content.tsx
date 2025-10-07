"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, PlayCircle } from "lucide-react"
import type { Lesson } from "@/lib/types"

interface LessonContentProps {
  lesson: Lesson
  onMarkComplete: () => void
  isCompleted: boolean
}

export function LessonContent({ lesson, onMarkComplete, isCompleted }: LessonContentProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-balance">{lesson.title}</h1>
        <p className="text-muted-foreground mt-2">{lesson.description}</p>
      </div>

      {lesson.videoUrl && (
        <Card>
          <CardContent className="p-0">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <PlayCircle className="h-16 w-16 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground">Video de la lección</p>
                <p className="text-sm text-muted-foreground">URL: {lesson.videoUrl}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Contenido de la Lección</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none dark:prose-invert">
            <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{lesson.content}</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Progreso de la Lección</CardTitle>
        </CardHeader>
        <CardContent>
          {isCompleted ? (
            <div className="flex items-center gap-2 text-green-500">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-medium">Lección completada</span>
            </div>
          ) : (
            <Button onClick={onMarkComplete} className="w-full">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Marcar como Completada
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
