export interface User {
  id: number
  name: string
  email: string
  phone?: string
}
// src/types/backend.ts

export interface DashboardStats {
  total_deposits: number
  total_roi_earned: number
  total_direct_income: number
  wallet_balance: number
  active_deposits_count: number
  referral_count: number
  pending_payouts: number
  total_network_income: number
}

export interface Transaction {
  id: number
  type: string
  amount: number
  created_at: string
}
