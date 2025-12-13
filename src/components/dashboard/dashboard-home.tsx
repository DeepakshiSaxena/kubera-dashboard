"use client"

import { useEffect, useState } from "react"
import { Card } from "../ui/card"
import { TrendingUp, DollarSign, Users, Zap } from "lucide-react"
import type { DashboardStats, Transaction } from "../../types/backend"

const API_BASE = "https://kubera-group.test/api"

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
      const token = localStorage.getItem("auth_token")
      if (!token) {
        window.location.href = "/login"
        return
      }

      try {
        setLoading(true)

        // Fetch dashboard stats
        const statsResponse = await fetch(`${API_BASE}/dashboard`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        })

        if (!statsResponse.ok) {
          throw new Error("Failed to fetch dashboard stats. Please login again.")
        }

        const statsData: DashboardStats = await statsResponse.json()

        // Fetch recent transactions
        const txResponse = await fetch(`${API_BASE}/transactions`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        })

        if (!txResponse.ok) {
          throw new Error("Failed to fetch transactions. Please login again.")
        }

        const transactionsData: Transaction[] = await txResponse.json()

        setStats(statsData)
        setTransactions(transactionsData.slice(0, 3))
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) return <div className="text-center py-8">Loading dashboard...</div>
  if (error) return <div className="text-center py-8 text-red-600">{error}</div>
  if (!stats) return <div className="text-center py-8">No data available</div>

  const statCards = [
    {
      title: "Total Deposit",
      value: `$${stats.total_deposits.toFixed(2)}`,
      icon: DollarSign,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "ROI Earned",
      value: `$${stats.total_roi_earned.toFixed(2)}`,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Direct Income",
      value: `$${stats.total_direct_income.toFixed(2)}`,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Wallet Balance",
      value: `$${stats.wallet_balance.toFixed(2)}`,
      icon: Zap,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Monitor your investments and earnings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const IconComponent = stat.icon
          return (
            <Card key={stat.title} className="p-6 border-blue-100 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <IconComponent className={`${stat.color}`} size={24} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 border-blue-100">
          <h3 className="text-lg font-bold text-foreground mb-4">Recent Transactions</h3>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground capitalize">{tx.type.replace("_", " ")}</p>
                  <p className="text-sm text-muted-foreground">{new Date(tx.created_at).toLocaleDateString()}</p>
                </div>
                <p className="font-bold text-blue-600">+${tx.amount.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6 border-blue-100">
          <h3 className="text-lg font-bold text-foreground mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Active Deposits:</span>
              <span className="font-semibold">{stats.active_deposits_count}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Referrals:</span>
              <span className="font-semibold">{stats.referral_count}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pending Payouts:</span>
              <span className="font-semibold">
                ${stats.pending_payouts.toFixed(2)}
              </span>
            </div>
            <div className="border-t border-blue-200 pt-3 mt-3">
              <div className="flex justify-between font-bold">
                <span>Total Network Income:</span>
                <span className="text-blue-600">${stats.total_network_income.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
