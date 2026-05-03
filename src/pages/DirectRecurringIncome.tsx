"use client"

import React, { useEffect, useState } from "react"
import { Card } from "../components/ui/card"
import { Progress } from "../components/ui/progress"
import {
  Calendar,
  Wallet,
  CheckCircle,
  Clock,
  User,
  Mail,
} from "lucide-react"

/* ---------------- TYPES ---------------- */

interface Summary {
  total_weeks: number
  weeks_completed: number
  weeks_pending: number
  total_expected: number
  received_amount: number
  pending_amount: number
}

interface ApiResponse {
  source: "actual" | "projected" | "none"
  referral_name?: string
  referral_email?: string
  summary: Summary
}

/* ---------------- PAGE ---------------- */

export default function DirectRecurringIncome() {
  const [data, setData] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWeeklyReferralSummary()
  }, [])

  const fetchWeeklyReferralSummary = async () => {
    try {
      const token = localStorage.getItem("auth_token")

      const res = await fetch(
        "https://kubera-group.test/api/weekly-referral-summary",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      )

      const json = await res.json()

      if (res.ok) {
        setData(json)
      } else {
        setData(null)
      }
    } catch (error) {
      console.error("API Error:", error)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Loading 52 Weeks Direct Income...
          </p>
        </div>
      </div>
    )
  }

  if (!data || data.source === "none") {
    return (
      <div className="py-20 text-center text-gray-500">
        No direct referral income available yet.
      </div>
    )
  }

  const { summary, source } = data

  const progress =
    summary.total_weeks > 0
      ? (summary.weeks_completed / summary.total_weeks) * 100
      : 0

  return (
    <div className="min-h-screen bg-white py-12 px-6 lg:px-20">
      {/* Header */}
      <div className="text-center space-y-4 mb-12">
        <Calendar className="mx-auto w-14 h-14 text-[#2157e0]" />
        <h1 className="text-4xl md:text-5xl font-bold text-[#2157e0]">
          52 Weeks Direct Income
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {source === "actual"
            ? "Your ongoing weekly referral income"
            : "Projected weekly income (not started yet)"}
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <Card className="p-8 border border-[#2157e0]/20 shadow-xl space-y-6">

          {/* Referral Info */}
          {source === "actual" && (
            <div className="bg-[#2157e0]/5 border border-[#2157e0]/20 rounded-xl p-4 flex flex-col gap-1">
              <p className="text-xs text-gray-500">Referral From</p>
              <div className="flex items-center gap-2 text-[#2157e0] font-semibold">
                <User className="w-4 h-4" />
                {data.referral_name}
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Mail className="w-4 h-4" />
                {data.referral_email}
              </div>
            </div>
          )}

          {/* Status */}
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-bold text-[#2157e0]">
              Direct Referral Income
            </h3>

            <div className="flex items-center gap-2">
              {summary.weeks_completed === summary.total_weeks ? (
                <CheckCircle className="text-green-600" />
              ) : (
                <Clock className="text-orange-500" />
              )}
              <span className="font-semibold">
                {summary.weeks_completed === summary.total_weeks
                  ? "Completed"
                  : "Ongoing"}
              </span>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>
                Weeks Completed: {summary.weeks_completed}/{summary.total_weeks}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Stat
              icon={<Wallet />}
              label="Total Expected"
              value={`₹${summary.total_expected}`}
            />
            <Stat
              icon={<CheckCircle />}
              label="Received"
              value={`₹${summary.received_amount}`}
            />
            <Stat
              icon={<Clock />}
              label="Pending"
              value={`₹${summary.pending_amount}`}
            />
            <Stat
              icon={<Calendar />}
              label="Weeks Left"
              value={`${summary.weeks_pending}`}
            />
          </div>
        </Card>
      </div>
    </div>
  )
}

/* ---------------- STAT ---------------- */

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
