"use client"

import { useEffect, useState } from "react"

interface User {
  id: number
  name: string
  email: string
  phone: string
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
  login: (loginCode: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => void
}

const API_BASE = "https://api.kuberagroup.in/api"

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
  const login = async (loginCode: string, password: string) => {
    const response = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ login: loginCode, password }),
    })

    const data = await response.json()
    if (!response.ok) throw new Error(data.message || "Login failed")

    localStorage.setItem("user", JSON.stringify(data.user))
    localStorage.setItem("auth_token", data.token)
    setUser(data.user)
  }

  // ✅ REGISTER
  const register = async (formData: any) => {
    // 1️⃣ Check if username/email already exists
    const checkRes = await fetch(`${API_BASE}/check-user`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: formData.email, phone: formData.phone }),
    })
    const checkData = await checkRes.json()
    if (!checkRes.ok) {
      throw new Error(checkData.message || "User already exists")
    }

    // 2️⃣ Register new user
    const payload = {
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      password_confirmation: formData.confirmPassword,
      referral_code: formData.sponsorUsername, // sponsor code
    }

    const registerRes = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    })

    const registerData = await registerRes.json()
    if (!registerRes.ok) {
      if (registerData.errors) {
        const firstError = Object.values(registerData.errors)[0] as string[]
        throw new Error(firstError[0])
      } else {
        throw new Error(registerData.message || "Registration failed")
      }
    }

    // 3️⃣ Auto-login using **sponsor code** + **user password**
    await login(formData.sponsorUsername, formData.password)
  }

  // ✅ LOGOUT
  const logout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("auth_token")
    setUser(null)
  }

  return { user, loading, login, register, logout }
}
