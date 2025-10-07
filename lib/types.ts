export type UserRole = "student" | "teacher" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
}

export interface Course {
  id: string
  title: string
  description: string
  teacherId: string
  teacherName: string
  thumbnail?: string
  category: string
  level: "beginner" | "intermediate" | "advanced"
  duration: string
  studentsEnrolled: number
  createdAt: Date
  published: boolean
}

export interface Lesson {
  id: string
  courseId: string
  title: string
  description: string
  content: string
  order: number
  duration: string
  videoUrl?: string
  completed?: boolean
}

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  progress: number
  enrolledAt: Date
  lastAccessedAt: Date
}

export interface Assignment {
  id: string
  lessonId: string
  title: string
  description: string
  dueDate: Date
  maxScore: number
}

export interface Submission {
  id: string
  assignmentId: string
  userId: string
  content: string
  score?: number
  submittedAt: Date
  gradedAt?: Date
}
