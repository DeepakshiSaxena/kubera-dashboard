"use client"

import { useEffect, useState } from "react"

interface User {
  id: string
  username: string
  email: string
  fullName: string
  sponsorUsername: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => Promise<void>
}

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error("Failed to parse stored user:", e)
      }
    }
    setLoading(false)
  }, [])

  const login = async (username: string, password: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || "Login failed")
      }

      const data = await response.json()
      localStorage.setItem("user", JSON.stringify(data.user))
      localStorage.setItem("auth_token", data.token)
      setUser(data.user)
    } catch (error) {
      throw error
    }
  }

  const register = async (data: any) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || "Registration failed")
      }

      const responseData = await response.json()
      localStorage.setItem("user", JSON.stringify(responseData.user))
      localStorage.setItem("auth_token", responseData.token)
      setUser(responseData.user)
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    localStorage.removeItem("user")
    localStorage.removeItem("auth_token")
    setUser(null)
  }

  return { user, loading, login, register, logout }
}
