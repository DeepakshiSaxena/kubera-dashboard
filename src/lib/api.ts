// src/lib/api.ts

const API_BASE_URL = "https://kubera-group.test/api"

/* ===================== GENERIC TYPES ===================== */

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  body?: any
  headers?: Record<string, string>
}

/* ===================== CORE API HANDLER ===================== */

export const api = async <T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> => {
  const token = typeof window !== "undefined"
    ? localStorage.getItem("auth_token")
    : null

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const config: RequestInit = {
    method: options.method || "GET",
    headers,
  }

  if (options.body) {
    config.body = JSON.stringify(options.body)
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || data.error || "API request failed")
  }

  return data.data ?? data
}

/* ===================== AUTH SERVICES ===================== */

export const authApi = {
  register: (payload: {
    name: string
    email: string
    phone: string
    password: string
    password_confirmation: string
    referred_by?: string
  }) => api("/register", { method: "POST", body: payload }),

  login: (payload: { email: string; password: string }) =>
    api("/login", { method: "POST", body: payload }),

  logout: () => api("/logout", { method: "POST" }),

  getProfile: () => api("/profile"),

  updateProfile: (payload: any) =>
    api("/profile/update", { method: "POST", body: payload }),
}

/* ===================== USER SERVICES ===================== */

export const userApi = {
  getDashboard: () => api("/dashboard"),

  getReferrals: () => api("/referral/dashboard"),

  getDirects: () => api("/direct-income"),

  getRankRewards: () => api("/my/ranks"),

  getEcosystemIncome: () => api("/ecosystem-income"),
}

/* ===================== DEPOSIT SERVICES ===================== */

export const depositApi = {
  create: (payload: { amount: number }) =>
    api("/deposit/create", { method: "POST", body: payload }),

  list: () => api("/deposit/my"),
}

/* ===================== ROI SERVICES ===================== */

export const roiApi = {
  getMonthlyChart: () => api("/roi-monthly-chart"),
}

/* ===================== REFERRAL SERVICES ===================== */

export const referralApi = {
  getIncome: () => api("/referral/incomes"),
}

/* ===================== TRANSACTION SERVICES ===================== */

export const transactionApi = {
  list: () => api("/transactions"),

  getById: (id: string) => api(`/transactions/${id}`),

  getByType: (type: string) => api(`/transactions?type=${type}`),
}

/* ===================== INCOME SERVICES ===================== */

export const incomeApi = {
  getProfitSharing: () => api("/profit-sharing"),

  getHarmonyIncome: () => api("/harmony-income"),

  getEcosystem: () => api("/ecosystem-income"),
}

/* ===================== SALARY SERVICES ===================== */

export const salaryApi = {
  getSubscriptions: () => api("/salary/subscriptions"),
}
