"use client"
import { useEffect, useState } from "react"
import { Card } from "../ui/card"
import { TrendingUp, Users, Zap, IndianRupee, ArrowUpRight, Calendar } from "lucide-react"
import type { DashboardStats, Transaction } from "../../types/backend"

interface DashboardHomeProps {
  currentPage?: string
}

export default function DashboardHome({ currentPage = "dashboard" }: DashboardHomeProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true)
      setError(null)
      try {
        const token = localStorage.getItem("auth_token")
        if (!token) {
          throw new Error("No auth token found. Please login.")
        }
        const res = await fetch("https://kubera-group.test/api/dashboard", {
          headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${token}`,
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
        setTransactions(data.transactions || [])
      } catch (err: any) {
        console.error("Failed to load dashboard data", err)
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
    return <p className="text-center text-muted-foreground py-12">Loading dashboard...</p>
  }
  if (error) {
    return <p className="text-center text-red-500 py-12">{error}</p>
  }
  if (!stats) {
    return <p className="text-center text-red-500 py-12">No dashboard data available.</p>
  }

  const statCards = [
    {
      title: "Total Deposit",
      value: `₹${stats.total_deposits.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
      icon: IndianRupee,
      gradient: "from-blue-500 to-cyan-500",
      textColor: "text-blue-600",
    },
    {
      title: "ROI Earned",
      value: `₹${stats.total_roi_earned.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
      icon: TrendingUp,
      gradient: "from-green-500 to-emerald-500",
      textColor: "text-green-600",
    },
    {
      title: "Direct Income",
      value: `₹${stats.total_direct_income.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
      icon: Users,
      gradient: "from-purple-500 to-pink-500",
      textColor: "text-purple-600",
    },
    {
      title: "Wallet Balance",
      value: `₹${stats.wallet_balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
      icon: Zap,
      gradient: "from-orange-500 to-red-500",
      textColor: "text-orange-600",
    },
  ]

  return (
    <div className="space-y-10 pb-10">
      {/* Header */}
      <div className="text-center md:text-left">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Welcome back!
        </h1>
        <p className="text-lg text-muted-foreground mt-2">Here's an overview of your investments and earnings</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card
              key={stat.title}
              className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-10`} />
              <div className="relative p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
                  </div>
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${stat.gradient}`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="flex items-center mt-4 text-sm text-green-600">
                  <ArrowUpRight className="h-4 w-4 mr-1" />
                  <span>Growing</span>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Transactions & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Transactions */}
        <Card className="lg:col-span-2 shadow-lg border-0">
          <div className="p-6 border-b">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Recent Transactions
            </h3>
          </div>
          <div className="p-6">
            {transactions.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No transactions yet</p>
            ) : (
              <div className="space-y-4">
                {transactions.map((tx, idx) => (
                  <div
                    key={tx.id}
                    className={`flex items-center justify-between p-4 rounded-xl transition-colors ${
                      idx % 2 === 0 ? "bg-blue-50/50" : "bg-gray-50"
                    } hover:bg-blue-100`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-gradient-to-br from-green-400 to-emerald-500">
                        <ArrowUpRight className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold capitalize">{tx.type.replace("_", " ")}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(tx.created_at).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <p className="text-xl font-bold text-green-600">
                      +₹{Number(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="shadow-lg border-0">
          <div className="p-6 border-b">
            <h3 className="text-xl font-bold">Quick Stats</h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Active Deposits</span>
              <span className="text-2xl font-bold text-blue-600">{stats.active_deposits_count}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Referrals</span>
              <span className="text-2xl font-bold text-purple-600">{stats.referral_count}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Pending Payouts</span>
              <span className="text-2xl font-bold text-orange-600">
                ₹{stats.pending_payouts.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="pt-6 border-t-2 border-dashed border-blue-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total Network Income</span>
                <span className="text-3xl font-extrabold text-blue-600">
                  ₹{stats.total_network_income.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}