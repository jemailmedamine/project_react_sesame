import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { UserRole } from "../lib/utils"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (name: string, email: string, password: string) => Promise<void>
  updateUser: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demonstration
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  "admin@example.com": {
    password: "admin123",
    user: {
      id: "1",
      email: "admin@example.com",
      name: "Super Admin",
      role: "SUPER_ADMIN",
    },
  },
  "manager@example.com": {
    password: "manager123",
    user: {
      id: "2",
      email: "manager@example.com",
      name: "Admin Manager",
      role: "ADMIN",
    },
  },
  "user@example.com": {
    password: "user123",
    user: {
      id: "3",
      email: "user@example.com",
      name: "Regular User",
      role: "USER",
    },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // Initialisation depuis le localStorage pour persister la session après refresh
  const [state, setState] = useState<AuthState>(() => {
    try {
      const stored = localStorage.getItem("user")
      if (stored) {
        const user = JSON.parse(stored) as User
        return { user, isAuthenticated: true, isLoading: false }
      }
    } catch {
      localStorage.removeItem("user")
    }
    return { user: null, isAuthenticated: false, isLoading: false }
  })

  const login = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      const mockUser = MOCK_USERS[email.toLowerCase()]
      
      if (!mockUser || mockUser.password !== password) {
        throw new Error("Email ou mot de passe incorrect")
      }
      
      setState({
        user: mockUser.user,
        isAuthenticated: true,
        isLoading: false,
      })
      
      // Store in localStorage for persistence
      localStorage.setItem("user", JSON.stringify(mockUser.user))
    } catch (error) {
      setState((prev) => ({ ...prev, isLoading: false }))
      throw error
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem("user")
    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    })
  }, [])

  const register = useCallback(
    async (name: string, email: string, _password: string) => {
      setState((prev) => ({ ...prev, isLoading: true }))
      
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        
        const newUser: User = {
          id: Math.random().toString(36).substring(7),
          email,
          name,
          role: "USER",
        }
        
        setState({
          user: newUser,
          isAuthenticated: true,
          isLoading: false,
        })
        
        localStorage.setItem("user", JSON.stringify(newUser))
      } catch (error) {
        setState((prev) => ({ ...prev, isLoading: false }))
        throw error
      }
    },
    []
  )

  const updateUser = useCallback((updates: Partial<User>) => {
    setState((prev) => {
      if (!prev.user) return prev
      const updatedUser = { ...prev.user, ...updates }
      localStorage.setItem("user", JSON.stringify(updatedUser))
      return { ...prev, user: updatedUser }
    })
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}