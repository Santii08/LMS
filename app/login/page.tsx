import { LoginForm } from "@/components/login-form"
import { BookOpen } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-10 w-10 text-primary" />
            <h1 className="text-3xl font-bold">LMS Platform</h1>
          </div>
          <p className="text-muted-foreground text-center">Sistema de Gestión de Aprendizaje</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
