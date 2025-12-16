"use client"

import {
  ArrowDownLeft,
  ArrowUpRight,
  Building2,
  TrendingUp,
  Wallet,
} from "lucide-react"
import { useEffect, useState } from "react"

interface Transaction {
  id: string
  type: "deposit" | "income" | "withdrawal"
  description: string
  amount: number
  status: string
  date: string
}

interface Stats {
  total_deposits: number
  total_roi_earned: number
  total_direct_income: number
  wallet_balance: number
}

export default function PremiumTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem("auth_token")
        if (!token) throw new Error("Authentication token not found")

        const res = await fetch("https:// https://api.kuberagroup.in/api/api/dashboard", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        })

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`)
        }

        const data = await res.json()

        setStats({
          total_deposits: Number(data?.stats?.total_deposits ?? 0),
          total_roi_earned: Number(data?.stats?.total_roi_earned ?? 0),
          total_direct_income: Number(data?.stats?.total_direct_income ?? 0),
          wallet_balance: Number(data?.stats?.wallet_balance ?? 0),
        })

        setTransactions(data?.recent_transactions ?? [])
      } catch (err: any) {
        setError(err.message || "Failed to load transactions")
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center text-blue-500">
        Loading transactions...
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen grid place-items-center text-red-500">
        {error}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4 py-14">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900">
          Transaction <span className="text-blue-600">History</span>
        </h1>
        <p className="text-lg text-blue-700 mt-4">
          Track your investments and wallet activity
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          <StatCard
            icon={<Building2 />}
            title="Total Invested"
            value={`₹${stats?.total_deposits.toLocaleString()}`}
          />

          <StatCard
            icon={<TrendingUp />}
            title="Total Earnings"
            value={`₹${(
              (stats?.total_roi_earned ?? 0) +
              (stats?.total_direct_income ?? 0)
            ).toLocaleString()}`}
          />

          <StatCard
            icon={<Wallet />}
            title="Wallet Balance"
            value={`₹${stats?.wallet_balance.toLocaleString()}`}
          />
        </div>

        {/* Transactions */}
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
          <div className="px-8 py-6 bg-gradient-to-r from-blue-600 to-blue-500">
            <h3 className="text-2xl font-bold text-white">
              Recent Transactions
            </h3>
          </div>

          <div className="p-8 space-y-5">
            {transactions.map((tx) => {
              const isCredit = tx.type === "deposit" || tx.type === "income"

              return (
                <div
                  key={tx.id}
                  className="flex justify-between items-center bg-blue-50/40 rounded-2xl p-6 border border-blue-100 hover:bg-blue-50 transition"
                >
                  <div className="flex items-center gap-5">
                    <div
                      className={`h-12 w-12 flex items-center justify-center rounded-xl ${
                        isCredit
                          ? "bg-blue-100 text-blue-600"
                          : "bg-blue-200 text-blue-700"
                      }`}
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="h-6 w-6" />
                      ) : (
                        <ArrowUpRight className="h-6 w-6" />
                      )}
                    </div>

                    <div>
                      <p className="font-semibold text-blue-900">
                        {tx.description}
                      </p>
                      <p className="text-sm text-blue-600">{tx.date}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-xl font-bold ${
                        isCredit ? "text-blue-700" : "text-blue-800"
                      }`}
                    >
                      {isCredit ? "+" : "-"}₹{tx.amount.toLocaleString()}
                    </p>

                    <span className="inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                      {tx.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              )
            })}

            {!transactions.length && (
              <p className="text-center text-blue-600 py-10">
                No transactions found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Reusable Stat Card ---------- */

function StatCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode
  title: string
  value: string
}) {
  return (
    <div className="rounded-3xl p-8 bg-white border border-blue-100 shadow-lg">
      <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
        {icon}
      </div>
      <p className="text-sm text-blue-600">{title}</p>
      <p className="text-3xl font-extrabold text-blue-800 mt-2">
        {value}
      </p>
    </div>
  )
}
