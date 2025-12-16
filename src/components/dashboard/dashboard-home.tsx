"use client"

import { useEffect, useState } from "react"
import { Card } from "../ui/card"
import {
  TrendingUp,
  Users,
  Zap,
  IndianRupee,
  Building2,
  Wallet,
  Activity,
  Network,
} from "lucide-react"
import type { DashboardStats, Transaction } from "../../types/backend"

interface DashboardHomeProps {
  currentPage?: string
}

export default function DashboardHome({ currentPage = "dashboard" }: DashboardHomeProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true)
      setError(null)

      try {
        const token = localStorage.getItem("auth_token")
        if (!token) throw new Error("No auth token found. Please login.")

        const res = await fetch("https:// https://api.kuberagroup.in/api/api/dashboard", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,

          },
        })

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        

        const data = await res.json()

        setStats({
          total_deposits: Number(data.stats.total_deposits),
          total_roi_earned: Number(data.stats.total_roi_earned),
          total_direct_income: Number(data.stats.total_direct_income),
          wallet_balance: Number(data.stats.wallet_balance),
          active_deposits_count: data.stats.active_deposits_count,
          referral_count: data.stats.referral_count,
          pending_payouts: Number(data.stats.pending_payouts),
          total_network_income: Number(data.stats.total_network_income),
        })

        // 🔹 USE NEW recent_transactions (fallback to old)
        setTransactions(data.recent_transactions ?? data.transactions ?? [])
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard data")
        setStats(null)
        setTransactions([])
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="text-2xl font-light text-blue-700 animate-pulse">
          Loading your premium dashboard…
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="text-xl text-red-600 font-medium">{error}</div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="text-xl text-red-600 font-medium">
          No dashboard data available.
        </div>
      </div>
    )
  }

  const statCards = [
    {
      title: "Total Deposit",
      value: `₹${stats.total_deposits.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      icon: IndianRupee,
      gradient: "from-blue-600 to-blue-800",
    },
    {
      title: "ROI Earned",
      value: `₹${stats.total_roi_earned.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      icon: TrendingUp,
      gradient: "from-emerald-500 to-teal-700",
    },
    {
      title: "Direct Income",
      value: `₹${stats.total_direct_income.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      icon: Users,
      gradient: "from-indigo-500 to-purple-700",
    },
    {
      title: "Wallet Balance",
      value: `₹${stats.wallet_balance.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      icon: Wallet,
      gradient: "from-amber-500 to-orange-600",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* HEADER */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 to-blue-900 py-20">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-[url('https://wallpapers.com/images/hd/real-estate-background-mvz77u10om8fzefy.jpg')] bg-cover bg-center opacity-30" />
        <div className="relative container mx-auto px-6 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Welcome Back to Kubera
          </h1>
          <p className="text-xl md:text-2xl font-light opacity-90">
            Your Gateway to Premium Real Estate Investments
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-10 relative z-10">
        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <Card
                key={stat.title}
                className="relative overflow-hidden rounded-3xl border-0 shadow-2xl backdrop-blur-xl bg-white/80 hover:-translate-y-2 transition"
              >
                <div
  className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-80`}
/>

                <div className="relative p-8 text-white">
                  <div className="flex justify-between mb-6">
                    <p className="text-lg">{stat.title}</p>
                    <div className="p-4 bg-white/20 rounded-2xl">
                      <Icon size={32} />
                    </div>
                  </div>
                  <p className="text-4xl font-extrabold">{stat.value}</p>
                </div>
              </Card>
            )
          })}
        </div>

        {/* BOTTOM */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* RECENT TRANSACTIONS */}
          <Card className="lg:col-span-2 p-8 rounded-3xl shadow-xl bg-white/90">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Activity className="text-blue-600" /> Recent Transactions
            </h3>

            {transactions.length === 0 ? (
              <p className="text-center text-gray-500 py-10">
                No transactions yet.
              </p>
            ) : (
              <div className="space-y-4">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex justify-between rounded-2xl bg-gradient-to-r from-blue-50 to-white p-5 border"
                  >
                    <div>
                      <p className="font-semibold capitalize">
                        {tx.description ?? tx.type.replace("_", " ")}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(tx.date ?? tx.created_at).toLocaleDateString(
                          "en-IN"
                        )}
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-blue-700">
                      ₹{Number(tx.amount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* QUICK OVERVIEW */}
          <Card className="p-8 rounded-3xl shadow-xl bg-white">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Network className="text-blue-600" /> Quick Overview
            </h3>

            <div className="space-y-6">
              <div className="flex justify-between">
                <span><Building2 /> Active Deposits</span>
                <span className="font-bold">{stats.active_deposits_count}</span>
              </div>
              <div className="flex justify-between">
                <span><Users /> Total Referrals</span>
                <span className="font-bold">{stats.referral_count}</span>
              </div>
              <div className="flex justify-between">
                <span><Zap /> Pending Payouts</span>
                <span className="font-bold">
                  ₹{stats.pending_payouts.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="bg-blue-600 text-white rounded-2xl p-6">
                <p>Total Network Income</p>
                <p className="text-3xl font-extrabold">
                  ₹{stats.total_network_income.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}