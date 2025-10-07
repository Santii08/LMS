import type { User, Course, Lesson, Enrollment } from "./types"

export const mockUsers: User[] = [
  {
    id: "1",
    email: "estudiante@example.com",
    name: "María García",
    role: "student",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    email: "profesor@example.com",
    name: "Dr. Carlos Rodríguez",
    role: "teacher",
    createdAt: new Date("2023-09-01"),
  },
  {
    id: "3",
    email: "admin@example.com",
    name: "Ana Martínez",
    role: "admin",
    createdAt: new Date("2023-06-01"),
  },
]

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Fundamentos de Infraestructura Cloud",
    description:
      "Aprende los conceptos básicos de infraestructura en la nube, incluyendo servidores, redes y almacenamiento.",
    teacherId: "2",
    teacherName: "Dr. Carlos Rodríguez",
    category: "Infraestructura",
    level: "beginner",
    duration: "8 semanas",
    studentsEnrolled: 45,
    createdAt: new Date("2024-01-10"),
    published: true,
  },
  {
    id: "2",
    title: "Kubernetes Avanzado",
    description: "Domina la orquestación de contenedores con Kubernetes en entornos de producción.",
    teacherId: "2",
    teacherName: "Dr. Carlos Rodríguez",
    category: "DevOps",
    level: "advanced",
    duration: "12 semanas",
    studentsEnrolled: 28,
    createdAt: new Date("2024-02-01"),
    published: true,
  },
  {
    id: "3",
    title: "Redes y Seguridad",
    description: "Conceptos esenciales de redes y seguridad para infraestructura moderna.",
    teacherId: "2",
    teacherName: "Dr. Carlos Rodríguez",
    category: "Seguridad",
    level: "intermediate",
    duration: "10 semanas",
    studentsEnrolled: 32,
    createdAt: new Date("2024-01-20"),
    published: true,
  },
]

export const mockLessons: Lesson[] = [
  {
    id: "1",
    courseId: "1",
    title: "Introducción a la Nube",
    description: "Conceptos básicos de computación en la nube",
    content: "En esta lección aprenderás los fundamentos de la computación en la nube...",
    order: 1,
    duration: "45 min",
  },
  {
    id: "2",
    courseId: "1",
    title: "Modelos de Servicio: IaaS, PaaS, SaaS",
    description: "Diferencias entre los modelos de servicio en la nube",
    content: "Exploraremos los diferentes modelos de servicio...",
    order: 2,
    duration: "60 min",
  },
  {
    id: "3",
    courseId: "1",
    title: "Proveedores de Nube",
    description: "Comparación de AWS, Azure y Google Cloud",
    content: "Analizaremos los principales proveedores...",
    order: 3,
    duration: "50 min",
  },
]

export const mockEnrollments: Enrollment[] = [
  {
    id: "1",
    userId: "1",
    courseId: "1",
    progress: 35,
    enrolledAt: new Date("2024-01-20"),
    lastAccessedAt: new Date("2024-03-15"),
  },
  {
    id: "2",
    userId: "1",
    courseId: "3",
    progress: 60,
    enrolledAt: new Date("2024-02-01"),
    lastAccessedAt: new Date("2024-03-16"),
  },
]
