"use client"

import { useEffect, useState } from "react"
import { Card } from "../components/ui/card"
import { Users, TrendingUp, Crown } from "lucide-react"

interface Referral {
  username: string
  level: number
  invested: number
  income: number
  join_date: string
}

interface DirectIncomeSummary {
  total_direct_referrals: number
  total_direct_income: number
  this_month_income: number
}

export default function DirectIncome() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [summary, setSummary] = useState<DirectIncomeSummary | null>(null)
  const [directReferrals, setDirectReferrals] = useState<Referral[]>([])

  useEffect(() => {
    const fetchDirectIncome = async () => {
      setLoading(true)
      setError(null)

      try {
        const token = localStorage.getItem("auth_token")
        if (!token) throw new Error("No auth token found. Please login.")

        const res = await fetch("https:// https://api.kuberagroup.in/api/api/direct-income", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        })

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }

        const data = await res.json()

        setSummary({
          total_direct_referrals: Number(data.summary.total_direct_referrals),
          total_direct_income: Number(data.summary.total_direct_income),
          this_month_income: Number(data.summary.this_month_income),
        })

        setDirectReferrals(data.direct_referrals || [])
      } catch (err: any) {
        setError(err.message || "Failed to load direct income data")
        setSummary(null)
        setDirectReferrals([])
      } finally {
        setLoading(false)
      }
    }

    fetchDirectIncome()
  }, [])

  if (loading)
    return (
      <p className="text-center mt-20 text-lg">
        Loading Direct Income...
      </p>
    )

  if (error)
    return (
      <p className="text-center mt-20 text-red-600">
        {error}
      </p>
    )

  return (
    <div className="min-h-screen bg-white text-gray-900 space-y-12 py-12 px-6 lg:px-20">
      {/* Header Section */}
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <Crown className="w-14 h-14 text-[#2157e0]" />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#2157e0] to-[#4a90e2] bg-clip-text text-transparent">
          Direct Income
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Maximize your wealth with premium earnings from your exclusive direct referrals in Kubera's elite real estate investment network
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <Card className="bg-white border border-[#2157e0]/20 p-8 shadow-xl hover:shadow-2xl hover:shadow-[#2157e0]/20 transition-all duration-500 hover:-translate-y-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm uppercase tracking-wider text-[#2157e0] opacity-80 mb-3">
                Total Direct Referrals
              </p>
              <p className="text-4xl font-extrabold text-[#2157e0]">
                {summary?.total_direct_referrals.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-3">
                Elite Network Members
              </p>
            </div>
            <Users className="w-12 h-12 text-[#2157e0]" />
          </div>
        </Card>

        <Card className="bg-white border border-[#2157e0]/20 p-8 shadow-xl hover:shadow-2xl hover:shadow-[#2157e0]/20 transition-all duration-500 hover:-translate-y-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm uppercase tracking-wider text-[#2157e0] opacity-80 mb-3">
                Total Direct Income
              </p>
              <p className="text-4xl font-extrabold text-[#2157e0]">
                ₹{summary?.total_direct_income.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-3">
                Premium Earnings Realized
              </p>
            </div>
            <TrendingUp className="w-12 h-12 text-[#2157e0]" />
          </div>
        </Card>

        <Card className="bg-white border border-[#2157e0]/20 p-8 shadow-xl hover:shadow-2xl hover:shadow-[#2157e0]/20 transition-all duration-500 hover:-translate-y-2">
          <div>
            <p className="text-sm uppercase tracking-wider text-[#2157e0] opacity-80 mb-3">
              This Month
            </p>
            <p className="text-4xl font-extrabold text-[#2157e0]">
              ₹{summary?.this_month_income.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 mt-3">
              Current Cycle Rewards
            </p>
          </div>
        </Card>
      </div>

      {/* Direct Referrals Table */}
      <div className="max-w-7xl mx-auto">
        <Card className="bg-white border border-[#2157e0]/20 shadow-2xl overflow-hidden">
          <div className="p-8 border-b border-[#2157e0]/10 bg-gradient-to-r from-[#2157e0]/5 to-[#2157e0]/10">
            <h3 className="text-2xl md:text-3xl font-bold text-[#2157e0]">
              Your Exclusive Direct Team
            </h3>
            <p className="text-gray-600 mt-3">
              Distinguished members building your legacy in premium real estate
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#2157e0]/10">
                  <th className="text-left py-6 px-6 font-semibold uppercase tracking-wider text-[#2157e0]">
                    Username
                  </th>
                  <th className="text-left py-6 px-6 font-semibold uppercase tracking-wider text-[#2157e0]">
                    Investment
                  </th>
                  <th className="text-left py-6 px-6 font-semibold uppercase tracking-wider text-[#2157e0]">
                    Your Income
                  </th>
                  <th className="text-left py-6 px-6 font-semibold uppercase tracking-wider text-[#2157e0]">
                    Joined
                  </th>
                </tr>
              </thead>

              <tbody>
                {directReferrals.map((ref, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-[#2157e0]/5 hover:bg-[#2157e0]/5 transition-colors duration-300"
                  >
                    <td className="py-6 px-6 font-medium text-gray-900">
                      {ref.username}
                    </td>
                    <td className="py-6 px-6 text-gray-700">
                      ₹{ref.invested.toLocaleString()}
                    </td>
                    <td className="py-6 px-6 font-bold text-[#2157e0]">
                      +₹{ref.income.toLocaleString()}
                    </td>
                    <td className="py-6 px-6 text-gray-500">
                      {ref.join_date}
                    </td>
                  </tr>
                ))}

                {directReferrals.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-gray-500">
                      No direct referrals found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-6 text-center bg-[#2157e0]/5">
            <p className="text-sm text-[#2157e0] opacity-80">
              View complete team details in your full Kubera dashboard
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
