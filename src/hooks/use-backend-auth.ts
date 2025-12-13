"use client"

import { useNavigate } from "react-router-dom"
import { useCallback, useEffect, useState } from "react"
import { authApi } from "../lib/api-client"
import type { User } from "@/types/backend"

export const useBackendAuth = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("auth_token")
        if (token) {
          const profile = await authApi.getProfile()
          setUser(profile)
        }
      } catch (err) {
        localStorage.removeItem("auth_token")
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  // Register function
  const register = useCallback(
    async (payload: {
      name: string
      email: string
      phone: string
      password: string
      password_confirmation: string
      referred_by?: string
    }) => {
      try {
        setError(null)
        const response = await authApi.register(payload)

        if (response.token) {
          localStorage.setItem("auth_token", response.token)
          setUser(response.user)
          navigate("/dashboard")
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Registration failed"
        setError(message)
        throw err
      }
    },
    [navigate],
  )

  // Login function
  const login = useCallback(
    async (email: string, password: string) => {
      try {
        setError(null)
        const response = await authApi.login({ email, password })

        if (response.token) {
          localStorage.setItem("auth_token", response.token)
          setUser(response.user)
          navigate("/dashboard")
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Login failed"
        setError(message)
        throw err
      }
    },
    [navigate],
  )

  // Logout function
  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch (err) {
      console.error("Logout error:", err)
    } finally {
      localStorage.removeItem("auth_token")
      setUser(null)
      navigate("/login")
    }
  }, [navigate])

  const isAuthenticated = !!user && !!localStorage.getItem("auth_token")

  return {
    user,
    loading,
    error,
    isAuthenticated,
    register,
    login,
    logout,
  }
}
