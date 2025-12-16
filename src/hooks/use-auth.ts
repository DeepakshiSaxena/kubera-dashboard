"use client"

import { useEffect, useState } from "react"

interface User {
  id: number
  name: string
  email: string
  phone: string
  is_admin: number
  referral_code: string
  referred_by: number | null
  status: string
  user_code: string
  wallet_balance: string
  created_at: string
  updated_at: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => Promise<void>
}

const API_BASE = "https:// https://api.kuberagroup.in/api/api"

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem("user")
      }
    }
    setLoading(false)
  }, [])

  // ✅ LOGIN
  const login = async (email: string, password: string) => {
    const response = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        login: email, 
        password,
      }),
    })
  
    const text = await response.text()
    const data = JSON.parse(text)
  
    if (!response.ok) {
      throw new Error(data.message || "Login failed")
    }
  
    localStorage.setItem("user", JSON.stringify(data.user))
    localStorage.setItem("auth_token", data.token)
    setUser(data.user)
  }
  

  // ✅ REGISTER
  const register = async (data: any) => {
    const response = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(data),
    })

    const text = await response.text()
    const responseData = JSON.parse(text)

    if (!response.ok) {
      throw new Error(responseData.message || "Registration failed")
    }

    localStorage.setItem("user", JSON.stringify(responseData.user))
    localStorage.setItem("auth_token", responseData.token)
    setUser(responseData.user)
  }

  // ✅ LOGOUT
  const logout = async () => {
    localStorage.removeItem("user")
    localStorage.removeItem("auth_token")
    setUser(null)
  }

  return { user, loading, login, register, logout }
}
