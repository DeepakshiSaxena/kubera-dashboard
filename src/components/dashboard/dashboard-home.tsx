"use client"

import { useEffect, useState } from "react"
import { Card } from "../ui/card"
import {
  TrendingUp,
  Users,
  Wallet,
  IndianRupee as IndianRupee,
  Building2,
  Zap,
  Activity,
  Network,
  Copy,
  Share2,
  Link,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { DashboardStats } from "../../types/backend"

interface ReferralData {
  referral_link: string
  stats: {
    total_referred: number
    active_referred: number
    commission_earned: number
  }
}

interface DashboardHomeProps {
  currentPage?: string
}

export default function DashboardHome({ currentPage = "dashboard" }: DashboardHomeProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [transactions, setTransactions] = useState<any[]>([])
  const [referralData, setReferralData] = useState<ReferralData | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        const token = localStorage.getItem("auth_token")
        if (!token) throw new Error("No auth token found. Please login.")

        const dashboardRes = await fetch("https://kubera-group.test/api/dashboard", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        })

        if (!dashboardRes.ok) throw new Error("Failed to load dashboard")
        const dashboardData = await dashboardRes.json()

        const deposits = Number(dashboardData.stats.total_deposits || 0)
        const wallet = Number(dashboardData.stats.wallet_balance || 0)

        setStats({
          total_deposits: deposits,
          total_roi_earned: Number(dashboardData.stats.total_roi_earned || 0),
          total_direct_income: Number(dashboardData.stats.total_direct_income || 0),
          wallet_balance: wallet,
          active_deposits_count: dashboardData.stats.active_deposits_count || 0,
          referral_count: dashboardData.stats.referral_count || 0,
          pending_payouts: Number(dashboardData.stats.pending_payouts || 0),
          total_network_income: Number(dashboardData.stats.total_network_income || 0),
        })

        setTransactions(dashboardData.recent_transactions ?? dashboardData.transactions ?? [])

        const referralRes = await fetch("https://kubera-group.test/api/referral/dashboard", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        })

        if (referralRes.ok) {
          const referralJson = await referralRes.json()
          setReferralData({
            referral_link: referralJson.referral_link,
            stats: {
              total_referred: referralJson.stats.total_referred || 0,
              active_referred: referralJson.stats.active_referred || 0,
              commission_earned: Number(referralJson.stats.commission_earned || 0),
            },
          })
        }
      } catch (err: any) {
        setError(err.message || "Failed to load data")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const copyLink = () => {
    if (!referralData?.referral_link) return
    navigator.clipboard.writeText(referralData.referral_link)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const copyCode = () => {
    if (!referralData?.referral_link) return
    const code = referralData.referral_link.split("/").pop()?.toUpperCase() || "YOURCODE"
    navigator.clipboard.writeText(code)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const shareLink = () => {
    if (!referralData?.referral_link) return
    const code = referralData.referral_link.split("/").pop()?.toUpperCase() || "YOURCODE"
    if (navigator.share) {
      navigator.share({
        title: "Join Kubera Group",
        text: `Invest with me using code: ${code}`,
        url: referralData.referral_link,
      })
    } else {
      copyLink()
    }
  }

  const referralCode = referralData?.referral_link.split("/").pop()?.toUpperCase() || "YOURCODE"

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="text-2xl font-light text-blue-700 animate-pulse">
          Loading your premium dashboard…
        </div>
      </div>
    )
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="text-xl text-red-600 font-medium">{error || "No data available"}</div>
      </div>
    )
  }

  // NEW: Wallet mein Deposits + Current Wallet ka sum dikhaayenge
  const enhancedWalletBalance = stats.total_deposits + stats.wallet_balance

  const statCards = [
    {
      title: "Total Investment",
      value: `₹${stats.total_deposits.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: IndianRupee,
      color: "text-blue-600",
      ring: "ring-blue-100",
    },
    {
      title: "ROI Earned",
      value: `₹${stats.total_roi_earned.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: "text-emerald-600",
      ring: "ring-emerald-100",
    },
    {
      title: "Direct Income",
      value: `₹${stats.total_direct_income.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: Users,
      color: "text-indigo-600",
      ring: "ring-indigo-100",
    },
    {
      title: "Wallet Balance",
      value: `₹${enhancedWalletBalance.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: Wallet,
      color: "text-amber-600",
      ring: "ring-amber-100",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="container mx-auto px-6 py-12">

        {/* REFERRAL CARD */}
        {referralData && (
          <div className="mb-12">
            <Card className="relative overflow-hidden rounded-3xl shadow-2xl">
              <div className="rounded-3xl bg-white/90 backdrop-blur-xl p-8">
                <div className="relative">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-5">
                      <div className="p-4 bg-blue-100 rounded-2xl">
                        <Link className="text-blue-600" size={36} />
                      </div>
                      <div>
                        <h3 className="text-3xl font-extrabold text-slate-900">
                          Your Referral Link
                        </h3>
                        <p className="text-slate-600 text-lg mt-1">
                          Share and earn rewards for each referral
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={copyCode}
                      className="group relative px-6 py-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full flex items-center gap-3 transition-all"
                    >
                      <span className="text-blue-600 font-medium">CODE:</span>
                      <span className="text-slate-900 font-bold text-xl">{referralCode}</span>
                      <div className="flex items-center gap-2">
                        <Copy
                          size={20}
                          className={`text-blue-600 transition ${
                            copiedCode ? "text-green-600" : "group-hover:text-blue-800"
                          }`}
                        />
                        {copiedCode && (
                          <span className="text-green-600 font-bold text-sm">Copied!</span>
                        )}
                      </div>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-5 items-stretch">
                    <div className="flex-1 flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5">
                      <Link className="text-blue-600 flex-shrink-0" size={26} />
                      <input
                        type="text"
                        value={referralData.referral_link}
                        readOnly
                        className="flex-1 bg-transparent text-slate-800 font-medium text-lg outline-none truncate"
                      />
                      <button onClick={copyLink} className="flex items-center gap-2">
                        <Copy size={26} className="text-blue-600 hover:text-blue-800 transition" />
                        {copiedLink && <span className="text-green-600 font-bold">Copied!</span>}
                      </button>
                    </div>

                    <Button
                      onClick={shareLink}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xl px-12 py-6 rounded-2xl shadow-lg hover:shadow-blue-500/40 transition-all"
                    >
                      <Share2 className="mr-3 h-7 w-7" />
                      SHARE LINK
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* 4 MAIN STAT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <Card
                key={stat.title}
                className="relative overflow-hidden rounded-3xl border-0 shadow-xl bg-white hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
              >
                <div className="p-8 flex flex-col h-full justify-between">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-gray-600 text-lg font-medium">{stat.title}</p>
                    </div>
                    <div
                      className={`p-3 rounded-2xl bg-gradient-to-br ${stat.ring.replace(
                        "ring",
                        "bg"
                      )}/20 ring-4 ${stat.ring} backdrop-blur-sm`}
                    >
                      <Icon size={28} className={stat.color} />
                    </div>
                  </div>
                  <p className="font-extrabold text-gray-800 text-2xl leading-tight break-all">
                    {stat.value}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>

        {/* TRANSACTIONS + QUICK OVERVIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card className="lg:col-span-2 p-8 rounded-3xl shadow-xl bg-white/90 backdrop-blur">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-800">
              <Activity className="text-blue-600" size={28} /> Recent Transactions
            </h3>
            {transactions.length === 0 ? (
              <p className="text-center text-gray-500 py-10">No transactions yet.</p>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {transactions.map((tx: any) => (
                  <div
                    key={tx.id || tx.created_at}
                    className="flex justify-between items-center rounded-2xl bg-gradient-to-r from-blue-50 to-white p-5 border border-blue-100 shadow-sm"
                  >
                    <div>
                      <p className="font-semibold text-gray-800 capitalize">
                        {tx.description ?? tx.type?.replace("_", " ") ?? "Transaction"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(tx.date ?? tx.created_at).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-blue-700 whitespace-nowrap">
                      ₹{Number(tx.amount || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-8 rounded-3xl shadow-xl bg-white">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-gray-800">
              <Network className="text-blue-600" size={28} /> Quick Overview
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center text-gray-700">
                <span className="flex items-center gap-3">
                  <Building2 className="text-blue-600" /> Active Deposits
                </span>
                <span className="font-bold text-xl">{stats.active_deposits_count}</span>
              </div>
              <div className="flex justify-between items-center text-gray-700">
                <span className="flex items-center gap-3">
                  <Users className="text-indigo-600" /> Total Referrals
                </span>
                <span className="font-bold text-xl">{stats.referral_count}</span>
              </div>
              <div className="flex justify-between items-center text-gray-700">
                <span className="flex items-center gap-3">
                  <Zap className="text-amber-600" /> Pending Payouts
                </span>
                <span className="font-bold text-xl">
                  ₹{stats.pending_payouts.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl p-6 shadow-lg">
                <p className="text-lg">Total Network Income</p>
                <p className="text-3xl font-extrabold mt-2 truncate">
                  ₹{stats.total_network_income.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}