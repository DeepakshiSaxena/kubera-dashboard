"use client"

import { useEffect, useState } from "react"

/* -------------------- TYPES -------------------- */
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

interface ResetPasswordPayload {
  email: string
  token: string
  password: string
  password_confirmation: string
}

interface AuthContextType {
  user: User | null
  loading: boolean

  // 🔐 rememberMe added
  login: (loginCode: string, password: string, rememberMe?: boolean) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => void

  forgotPassword: (email: string) => Promise<void>
  resetPassword: (data: ResetPasswordPayload) => Promise<void>
}

const API_BASE = "https://kubera-group.test/api"

/* ========================================================= */

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  /* -------------------- AUTO LOGIN (REMEMBER ME) -------------------- */
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    const token = localStorage.getItem("auth_token")

    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem("user")
        localStorage.removeItem("auth_token")
      }
    }

    setLoading(false)
  }, [])

  /* -------------------- LOGIN -------------------- */
  const login = async (
    loginCode: string,
    password: string,
    rememberMe: boolean = true
  ) => {
    const response = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        login: loginCode,
        password,
      }),
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || "Login failed")
    }

    /**
     * 🔐 REMEMBER ME LOGIC
     * If rememberMe is false → session only
     */
    if (rememberMe) {
      localStorage.setItem("auth_token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
    } else {
      sessionStorage.setItem("auth_token", data.token)
      sessionStorage.setItem("user", JSON.stringify(data.user))
    }

    setUser(data.user)
  }

  /* -------------------- REGISTER -------------------- */
  const register = async (formData: any) => {
    const checkRes = await fetch(`${API_BASE}/check-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        phone: formData.phone,
      }),
    })

    const checkData = await checkRes.json()
    if (!checkRes.ok) {
      throw new Error(checkData.message || "User already exists")
    }

    const payload = {
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      password_confirmation: formData.confirmPassword,
      referral_code: formData.sponsorUsername,
    }

    const registerRes = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    })

    const registerData = await registerRes.json()
    if (!registerRes.ok) {
      if (registerData.errors) {
        const firstError = Object.values(registerData.errors)[0] as string[]
        throw new Error(firstError[0])
      }
      throw new Error(registerData.message || "Registration failed")
    }

    // ✅ Auto login after register (remember by default)
    await login(formData.sponsorUsername, formData.password, true)
  }

  /* -------------------- FORGOT PASSWORD -------------------- */
  const forgotPassword = async (email: string) => {
    const response = await fetch(`${API_BASE}/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email }),
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || "Unable to send reset link")
    }
  }

  /* -------------------- RESET PASSWORD -------------------- */
  const resetPassword = async (payload: ResetPasswordPayload) => {
    const response = await fetch(`${API_BASE}/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || "Password reset failed")
    }
  }

  /* -------------------- LOGOUT -------------------- */
  const logout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("auth_token")
    sessionStorage.removeItem("user")
    sessionStorage.removeItem("auth_token")
    setUser(null)
  }

  return {
    user,
    loading,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
  }
}
