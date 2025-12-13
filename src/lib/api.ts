const API_BASE_URL = "http://localhost:8000/api"

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  body?: any
  headers?: Record<string, string>
}

export const api = async <T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> => {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...options.headers,
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`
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

  return data.data || data
}

// Auth Services
export const authApi = {
  register: (payload: {
    name: string
    email: string
    phone: string
    password: string
    password_confirmation: string
    referred_by?: string
  }) => api("/register", { method: "POST", body: payload }),

  login: (payload: { email: string; password: string }) => api("/login", { method: "POST", body: payload }),

  logout: () => api("/logout", { method: "POST" }),

  getProfile: () => api("/user/profile"),

  updateProfile: (payload: any) => api("/user/profile", { method: "PUT", body: payload }),
}

// User Services
export const userApi = {
  getDashboard: () => api("/user/dashboard"),

  getWalletBalance: () => api("/user/wallet-balance"),

  getReferrals: () => api("/user/referrals"),

  getDirects: () => api("/user/directs"),

  getRankRewards: () => api("/user/rank-rewards"),

  getEcosystemIncome: () => api("/user/ecosystem-income"),
}

// Deposit Services
export const depositApi = {
  create: (payload: { amount: number }) => api("/deposits", { method: "POST", body: payload }),

  list: () => api("/deposits"),

  getById: (id: string) => api(`/deposits/${id}`),

  approve: (id: string) => api(`/deposits/${id}/approve`, { method: "POST" }),
}

// ROI Services
export const roiApi = {
  getPayouts: () => api("/roi/payouts"),

  getPayoutHistory: () => api("/roi/payout-history"),

  getRoiStats: () => api("/roi/stats"),
}

// Referral Services
export const referralApi = {
  getIncome: () => api("/referral/income"),

  getIncomeHistory: () => api("/referral/income-history"),

  getWeeklyPayouts: () => api("/referral/weekly-payouts"),

  getPendingPayouts: () => api("/referral/pending-payouts"),
}

// Transaction Services
export const transactionApi = {
  list: () => api("/transactions"),

  getById: (id: string) => api(`/transactions/${id}`),

  getByType: (type: string) => api(`/transactions?type=${type}`),
}

// Income Services
export const incomeApi = {
  getProfitSharing: () => api("/income/profit-sharing"),

  getEcosystem: () => api("/income/ecosystem"),

  getTotalIncome: () => api("/income/total"),

  getIncomeBreakdown: () => api("/income/breakdown"),
}
