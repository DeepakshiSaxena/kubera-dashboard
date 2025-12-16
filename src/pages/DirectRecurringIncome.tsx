"use client"

import React, { useEffect, useState } from "react"
import { Card } from "../components/ui/card"
import { Progress } from "../components/ui/progress"
import {
  Calendar,
  Wallet,
  CheckCircle,
  Clock,
} from "lucide-react"

/* -------------------- TYPES -------------------- */

interface DirectIncome {
  referral_name: string
  investment: number
  total_weeks: number
  weeks_completed: number
  weeks_pending: number
  weekly_amount: number
  total_received: number
  total_pending: number
  status: "ongoing" | "completed"
}

/* -------------------- PAGE -------------------- */

export default function DirectRecurringIncome() {
  const [data, setData] = useState<DirectIncome[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWeeklyReferralSummary()
  }, [])

  const fetchWeeklyReferralSummary = async () => {
    try {
      const token = localStorage.getItem("token")

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/weekly-referral-summary`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      )

      const json = await res.json()

      if (res.ok) {
        // ✅ only backend data
        setData(json.data || [])
      }
    } catch (error) {
      console.error("API Error:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading 52 weeks income...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white py-12 px-6 lg:px-20 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <Calendar className="mx-auto w-14 h-14 text-[#2157e0]" />
        <h1 className="text-4xl md:text-5xl font-bold text-[#2157e0]">
          52 Weeks Direct Income
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Recurring income generated from your direct referrals
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto space-y-8">
        {data.length === 0 ? (
          <EmptyDirectRecurringIncome />
        ) : (
          data.map((item, idx) => {
            const progress =
              (item.weeks_completed / item.total_weeks) * 100

            return (
              <Card
                key={idx}
                className="p-8 border border-[#2157e0]/20 shadow-xl space-y-6"
              >
                {/* Top */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-[#2157e0]">
                      {item.referral_name}
                    </h3>
                    <p className="text-gray-500">
                      Referral Investment: ₹
                      {item.investment.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {item.status === "completed" ? (
                      <CheckCircle className="text-green-600" />
                    ) : (
                      <Clock className="text-orange-500" />
                    )}
                    <span className="font-semibold capitalize">
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>
                      Weeks Completed: {item.weeks_completed}/52
                    </span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Stat
                    icon={<Wallet />}
                    label="Weekly Income"
                    value={`₹${item.weekly_amount}`}
                  />
                  <Stat
                    icon={<CheckCircle />}
                    label="Received"
                    value={`₹${item.total_received}`}
                  />
                  <Stat
                    icon={<Clock />}
                    label="Pending"
                    value={`₹${item.total_pending}`}
                  />
                  <Stat
                    icon={<Calendar />}
                    label="Weeks Left"
                    value={`${item.weeks_pending}`}
                  />
                </div>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}

/* -------------------- COMPONENTS -------------------- */

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-4 bg-[#2157e0]/5 p-4 rounded-xl">
      <div className="text-[#2157e0]">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-bold text-[#2157e0]">{value}</p>
      </div>
    </div>
  )
}

/* -------------------- EMPTY STATE -------------------- */

function EmptyDirectRecurringIncome() {
  return (
    <Card className="p-10 border border-dashed border-[#2157e0]/40 text-center space-y-6">
      <Calendar className="mx-auto w-16 h-16 text-[#2157e0]/70" />
      <h3 className="text-2xl font-bold text-[#2157e0]">
        No Direct Referral Income Yet
      </h3>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Once your direct referral activates a plan, their 52-week income
        will appear here.
      </p>
    </Card>
  )
}
