import { api } from "./api"

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  confirmPassword?: string
}

export interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    role: string
  }
  token: string
}

export interface PasswordResetRequest {
  email: string
}

export interface PasswordReset {
  token: string
  newPassword: string
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>("/auth/login", credentials)
      if (response.token) {
        localStorage.setItem("token", response.token)
        localStorage.setItem("user", JSON.stringify(response.user))
      }
      return response
    } catch (error) {
      console.error("Login error:", error)
      throw error
    }
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>("/auth/register", data)
      if (response.token) {
        localStorage.setItem("token", response.token)
        localStorage.setItem("user", JSON.stringify(response.user))
      }
      return response
    } catch (error) {
      console.error("Registration error:", error)
      throw error
    }
  }

  async logout(): Promise<void> {
    try {
      await api.post("/auth/logout")
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
    }
  }

  async requestPasswordReset(
    data: PasswordResetRequest
  ): Promise<{ message: string }> {
    try {
      return await api.post<{ message: string }>("/auth/password-reset", data)
    } catch (error) {
      console.error("Password reset request error:", error)
      throw error
    }
  }

  async resetPassword(data: PasswordReset): Promise<{ message: string }> {
    try {
      return await api.post<{ message: string }>("/auth/password-reset/confirm", data)
    } catch (error) {
      console.error("Password reset error:", error)
      throw error
    }
  }

  async verifyEmail(token: string): Promise<{ message: string }> {
    try {
      return await api.post<{ message: string }>("/auth/verify-email", { token })
    } catch (error) {
      console.error("Email verification error:", error)
      throw error
    }
  }

  async resendVerificationEmail(
    email: string
  ): Promise<{ message: string }> {
    try {
      return await api.post<{ message: string }>("/auth/resend-verification", {
        email,
      })
    } catch (error) {
      console.error("Resend verification error:", error)
      throw error
    }
  }

  async getCurrentUser(): Promise<AuthResponse["user"] | null> {
    try {
      const user = await api.get<AuthResponse["user"]>("/auth/me")
      return user
    } catch (error) {
      console.error("Get current user error:", error)
      return null
    }
  }

  async updateProfile(data: Partial<AuthResponse["user"]>): Promise<AuthResponse["user"]> {
    try {
      return await api.patch<AuthResponse["user"]>("/auth/profile", data)
    } catch (error) {
      console.error("Update profile error:", error)
      throw error
    }
  }

  async changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<{ message: string }> {
    try {
      return await api.post<{ message: string }>("/auth/change-password", {
        currentPassword,
        newPassword,
      })
    } catch (error) {
      console.error("Change password error:", error)
      throw error
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem("token")
  }

  getToken(): string | null {
    return localStorage.getItem("token")
  }

  getStoredUser(): AuthResponse["user"] | null {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      try {
        return JSON.parse(userStr)
      } catch {
        return null
      }
    }
    return null
  }
}

export const authService = new AuthService()