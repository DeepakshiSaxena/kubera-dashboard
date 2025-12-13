// src/lib/api-client.ts

// ------------------ Base URL ------------------ //
const API_BASE = "http://localhost:8000/api" // hardcoded to avoid 'process is not defined'

// ------------------ Auth API ------------------ //
export const authApi = {
  login: async (data: { email: string; password: string }) => {
    const res = await fetch(`${API_BASE}/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    if (!res.ok) {
      const errorText = await res.text()
      throw new Error(errorText || "Login failed")
    }

    return res.json()
  },

  register: async (data: any) => {
    const res = await fetch(`${API_BASE}/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    if (!res.ok) {
      const errorText = await res.text()
      throw new Error(errorText || "Registration failed")
    }

    return res.json()
  },

  getProfile: async () => {
    const token = localStorage.getItem("auth_token")

    const res = await fetch(`${API_BASE}/profile/`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })

    if (!res.ok) {
      const errorText = await res.text()
      throw new Error(errorText || "Failed to fetch profile")
    }

    return res.json()
  },

  logout: async () => {
    const token = localStorage.getItem("auth_token")

    const res = await fetch(`${API_BASE}/logout/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })

    if (!res.ok) {
      const errorText = await res.text()
      throw new Error(errorText || "Logout failed")
    }

    return true
  },
}

// ------------------ User API ------------------ //
export const userApi = {
  getDashboard: async () => {
    const token = localStorage.getItem("auth_token")
    const res = await fetch(`${API_BASE}/dashboard/`, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!res.ok) {
      const errorText = await res.text()
      throw new Error(errorText || "Failed to fetch dashboard")
    }

    return res.json() // expected shape: DashboardStats
  },
}

// ------------------ Transaction API ------------------ //
export const transactionApi = {
  list: async () => {
    const token = localStorage.getItem("auth_token")
    const res = await fetch(`${API_BASE}/transactions/`, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!res.ok) {
      const errorText = await res.text()
      throw new Error(errorText || "Failed to fetch transactions")
    }

    return res.json() // expected shape: Transaction[]
  },
}
