"use client"

import { Button } from "@/components/ui/button"
import { Copy, Share2, Users, Trophy, DollarSign, Link2 } from "lucide-react"
import { useEffect, useState } from "react"

interface DashboardData {
  referral_link: string
  stats: {
    total_referred: number
    active_referred: number
    commission_earned: number
  }
  commission_levels: {
    level: number
    percent: number
  }[]
}

export default function PremiumReferralProgram() {
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<DashboardData | null>(null)

  useEffect(() => {
    const fetchReferralDashboard = async () => {
      try {
        const token = localStorage.getItem("auth_token")
        if (!token) throw new Error("Please login again")

        const res = await fetch(
          "https:// https://api.kuberagroup.in/api/api/referral/dashboard",
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`)
        }

        const json = await res.json()
        setData(json)
      } catch (err: any) {
        setError(err.message || "Failed to load referral data")
      } finally {
        setLoading(false)
      }
    }

    fetchReferralDashboard()
  }, [])

  const copyToClipboard = () => {
    if (!data?.referral_link) return
    navigator.clipboard.writeText(data.referral_link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareLink = () => {
    if (!data?.referral_link) return
    if (navigator.share) {
      navigator.share({
        title: "Join Kubera Group",
        text: "Earn with me on Kubera Group",
        url: data.referral_link,
      })
    } else {
      copyToClipboard()
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-blue-50 text-blue-600">
        Loading referral dashboard...
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen grid place-items-center bg-blue-50 text-red-600 px-6 text-center">
        {error || "Failed to load data"}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-14 px-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900">
          Referral <span className="text-blue-600">Program</span>
        </h1>
        <p className="text-lg text-blue-700 mt-4 max-w-2xl mx-auto">
          Invite friends and earn multi-level commissions
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-12">
        {/* Referral Link Card */}
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-blue-100 p-8">
          <h3 className="text-2xl font-bold text-blue-900 text-center mb-8">
            Your Referral Link
          </h3>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-3 flex-1 bg-white border border-blue-100 rounded-lg px-4 py-3">
                <Link2 className="text-blue-600" />
                <input
                  type="text"
                  value={data.referral_link}
                  readOnly
                  className="flex-1 bg-transparent outline-none font-mono text-sm text-blue-800"
                />
              </div>

              <Button
                onClick={copyToClipboard}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Copy className="mr-2 h-4 w-4" />
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          </div>

          <Button
            onClick={shareLink}
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 text-lg"
          >
            <Share2 className="mr-3 h-5 w-5" />
            Share Referral Link
          </Button>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <StatItem
              icon={<Users />}
              label="Total Referred"
              value={data.stats.total_referred}
            />

            <StatItem
              icon={<Trophy />}
              label="Active Referrals"
              value={data.stats.active_referred}
            />

            <StatItem
              icon={<DollarSign />}
              label="Commission Earned"
              value={`₹${data.stats.commission_earned.toLocaleString()}`}
            />
          </div>
        </div>

        {/* Commission Structure */}
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-blue-100 p-8">
          <h3 className="text-2xl font-bold text-blue-900 text-center mb-10">
            Commission Structure
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {data.commission_levels.map((level) => (
              <div
                key={level.level}
                className="flex items-center justify-between bg-blue-50/60 border border-blue-100 rounded-2xl p-6"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    {level.level}
                  </div>
                  <div>
                    <p className="font-semibold text-blue-900">
                      Level {level.level}
                    </p>
                    <p className="text-sm text-blue-600">
                      {level.level === 1
                        ? "Direct Referrals"
                        : `Downline Level ${level.level}`}
                    </p>
                  </div>
                </div>

                <p className="text-3xl font-extrabold text-blue-700">
                  {level.percent}%
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Reusable Stat Item ---------- */

function StatItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string | number
}) {
  return (
    <div className="text-center bg-blue-50/60 border border-blue-100 rounded-2xl p-6">
      <div className="h-12 w-12 mx-auto mb-4 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <p className="text-sm text-blue-600">{label}</p>
      <p className="text-3xl font-extrabold text-blue-800 mt-1">
        {value}
      </p>
    </div>
  )
}
