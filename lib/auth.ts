import type { User } from "./types"
import { db } from "./db"

// Simulated authentication context
let currentUser: User | null = null

export const auth = {
  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null
    if (currentUser) return currentUser

    const stored = localStorage.getItem("lms_current_user")
    if (stored) {
      currentUser = JSON.parse(stored)
    }
    return currentUser
  },

  login(email: string, password: string): User | null {
    // Mock authentication - in production, this would validate against a real backend
    const user = db.getUserByEmail(email)
    if (user) {
      currentUser = user
      localStorage.setItem("lms_current_user", JSON.stringify(user))
      return user
    }
    return null
  },

  logout(): void {
    currentUser = null
    localStorage.removeItem("lms_current_user")
  },

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  },

  hasRole(role: string): boolean {
    const user = this.getCurrentUser()
    return user?.role === role
  },
}
