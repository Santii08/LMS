import type { User, Course, Lesson, Enrollment } from "./types"
import { mockUsers, mockCourses, mockLessons, mockEnrollments } from "./mock-data"

// Simulated database with localStorage persistence
class MockDatabase {
  private getFromStorage<T>(key: string, defaultValue: T): T {
    if (typeof window === "undefined") return defaultValue
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : defaultValue
  }

  private saveToStorage<T>(key: string, value: T): void {
    if (typeof window === "undefined") return
    localStorage.setItem(key, JSON.stringify(value))
  }

  // Users
  getUsers(): User[] {
    return this.getFromStorage("lms_users", mockUsers)
  }

  getUserById(id: string): User | undefined {
    return this.getUsers().find((u) => u.id === id)
  }

  getUserByEmail(email: string): User | undefined {
    return this.getUsers().find((u) => u.email === email)
  }

  // Courses
  getCourses(): Course[] {
    return this.getFromStorage("lms_courses", mockCourses)
  }

  getCourseById(id: string): Course | undefined {
    return this.getCourses().find((c) => c.id === id)
  }

  getCoursesByTeacher(teacherId: string): Course[] {
    return this.getCourses().filter((c) => c.teacherId === teacherId)
  }

  createCourse(course: Course): Course {
    const courses = this.getCourses()
    courses.push(course)
    this.saveToStorage("lms_courses", courses)
    return course
  }

  updateCourse(id: string, updates: Partial<Course>): Course | undefined {
    const courses = this.getCourses()
    const index = courses.findIndex((c) => c.id === id)
    if (index === -1) return undefined
    courses[index] = { ...courses[index], ...updates }
    this.saveToStorage("lms_courses", courses)
    return courses[index]
  }

  // Lessons
  getLessons(): Lesson[] {
    return this.getFromStorage("lms_lessons", mockLessons)
  }

  getLessonsByCourse(courseId: string): Lesson[] {
    return this.getLessons()
      .filter((l) => l.courseId === courseId)
      .sort((a, b) => a.order - b.order)
  }

  createLesson(lesson: Lesson): Lesson {
    const lessons = this.getLessons()
    lessons.push(lesson)
    this.saveToStorage("lms_lessons", lessons)
    return lesson
  }

  // Enrollments
  getEnrollments(): Enrollment[] {
    return this.getFromStorage("lms_enrollments", mockEnrollments)
  }

  getEnrollmentsByUser(userId: string): Enrollment[] {
    return this.getEnrollments().filter((e) => e.userId === userId)
  }

  getEnrollmentsByCourse(courseId: string): Enrollment[] {
    return this.getEnrollments().filter((e) => e.courseId === courseId)
  }

  enrollUser(userId: string, courseId: string): Enrollment {
    const enrollments = this.getEnrollments()
    const enrollment: Enrollment = {
      id: Date.now().toString(),
      userId,
      courseId,
      progress: 0,
      enrolledAt: new Date(),
      lastAccessedAt: new Date(),
    }
    enrollments.push(enrollment)
    this.saveToStorage("lms_enrollments", enrollments)
    return enrollment
  }

  updateEnrollmentProgress(userId: string, courseId: string, progress: number): Enrollment | undefined {
    const enrollments = this.getEnrollments()
    const index = enrollments.findIndex((e) => e.userId === userId && e.courseId === courseId)
    if (index === -1) return undefined
    enrollments[index] = { ...enrollments[index], progress, lastAccessedAt: new Date() }
    this.saveToStorage("lms_enrollments", enrollments)
    return enrollments[index]
  }
}

export const db = new MockDatabase()
