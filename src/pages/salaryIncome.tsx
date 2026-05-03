"use client"

import { useEffect, useState } from "react"
import { Calendar, CheckCircle, Lock, Trophy } from "lucide-react"
import { api } from "@/lib/api"

/* ---------------- TYPES ---------------- */
interface RankReward {
  id: number
  rank_name: string
  achieved_at: string | null
  status: "pending" | "achieved" | "paid"
}

/* ---------------- SALARY CONFIG ---------------- */
const SALARY_RULES: Record<
  string,
  { monthly: number; months: number; order: number }
> = {
  "Super Star": { monthly: 10000, months: 3, order: 1 },
  "Silver Rank": { monthly: 20000, months: 6, order: 2 },
  "Gold Rank": { monthly: 50000, months: 6, order: 3 },
  "Platinum Rank": { monthly: 100000, months: 6, order: 4 },
  "Ruby Rank": { monthly: 200000, months: 12, order: 5 },
  "Diamond": { monthly: 500000, months: 12, order: 6 },
  "Blue Diamond": { monthly: 1000000, months: 12, order: 7 },
  "Kohinoor": { monthly: 5000000, months: 12, order: 8 },
}

const ALL_RANKS = Object.keys(SALARY_RULES).sort(
  (a, b) => SALARY_RULES[a].order - SALARY_RULES[b].order
)

/* ---------------- PAGE ---------------- */
export default function SalaryIncomePage() {
  const [ranks, setRanks] = useState<RankReward[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRanks()
  }, [])

  const fetchRanks = async () => {
    try {
      const res = await api("/my/ranks")
      setRanks(res.ranks || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-6 text-center text-gray-500">Loading Salary Income...</div>
  }

  const achievedMap = new Map<string, RankReward>()
  ranks.forEach((r) => {
    if (r.status !== "pending" && SALARY_RULES[r.rank_name]) {
      achievedMap.set(r.rank_name, r)
    }
  })

  const hasAnySalary = achievedMap.size > 0

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Compact Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Salary Income
        </h1>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
          {hasAnySalary
            ? "Track your monthly salary earnings from achieved ranks"
            : "Achieve ranks to unlock lifelong monthly salary income!"}
        </p>
      </div>

      {/* Empty State Message */}
      {!hasAnySalary && (
        <div className="text-center mb-10">
         <div className="mx-auto mb-4 w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
  <Trophy className="w-8 h-8 text-white" />
</div>
          <p className="text-gray-600 text-lg">
            No salary unlocked yet. Here's what you can earn in the future:
          </p>
        </div>
      )}

      {/* Ranks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {ALL_RANKS.map((rankName) => {
          const rule = SALARY_RULES[rankName]
          const achievedRank = achievedMap.get(rankName)
          const isAchieved = !!achievedRank

          let monthsPaid = 0
          let progress = 0
          let startDate = "—"

          if (isAchieved && achievedRank?.achieved_at) {
            const start = new Date(achievedRank.achieved_at)
            const now = new Date()
            const diffMonths =
              (now.getFullYear() - start.getFullYear()) * 12 +
              now.getMonth() - start.getMonth()
            monthsPaid = Math.min(diffMonths + 1, rule.months)
            progress = (monthsPaid / rule.months) * 100
            startDate = new Date(achievedRank.achieved_at).toLocaleDateString()
          }

          const totalSalary = rule.monthly * rule.months
          const received = rule.monthly * monthsPaid
          const pending = totalSalary - received

          return (
            <div
              key={rankName}
              className={`relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 ${
                isAchieved
                  ? "bg-gradient-to-br from-blue-50 to-white border-2 border-blue-300 shadow-xl scale-105"
                  : "bg-gray-50 border border-gray-200"
              }`}
            >
              <div className="p-5">
                {/* Rank Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                      {rankName}
                      {isAchieved ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      ₹{rule.monthly.toLocaleString()} / month × {rule.months} months
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 text-xs font-bold rounded-full ${
                      isAchieved
                        ? monthsPaid >= rule.months
                          ? "bg-green-100 text-green-800"
                          : "bg-blue-100 text-blue-800"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {isAchieved
                      ? monthsPaid >= rule.months
                        ? "COMPLETED"
                        : "ACTIVE"
                      : "LOCKED"}
                  </span>
                </div>

                {/* Progress Bar - Only for Achieved */}
                {isAchieved && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>{monthsPaid}/{rule.months} months</span>
                      <span className="font-semibold">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-700 rounded-full ${
                          monthsPaid >= rule.months ? "bg-green-600" : "bg-blue-600"
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <Stat label="Total Salary" value={`₹${totalSalary.toLocaleString()}`} bold />
                  <Stat
                    label={isAchieved ? "Received" : "Potential"}
                    value={`₹${isAchieved ? received.toLocaleString() : "0"}`}
                  />
                  <Stat
                    label={isAchieved ? "Pending" : "To Unlock"}
                    value={`₹${isAchieved ? pending.toLocaleString() : totalSalary.toLocaleString()}`}
                  />
                  <Stat label="Start Date" value={startDate} icon={<Calendar className="w-4 h-4" />} />
                </div>

                {!isAchieved && (
                  <p className="text-xs text-center text-gray-500 mt-4">
                    Achieve to start earning
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer Note */}
      <div className="text-center text-sm text-gray-500 mt-10">
        Salary is paid monthly for the specified duration after achieving each rank.
      </div>
    </div>
  )
}

/* ---------------- STAT COMPONENT ---------------- */
function Stat({
  label,
  value,
  icon,
  bold = false,
}: {
  label: string
  value: string
  icon?: React.ReactNode
  bold?: boolean
}) {
  return (
    <div className="bg-white rounded-lg p-3 border border-gray-100">
      <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <p className={`text-base font-semibold ${bold ? "text-blue-700" : "text-gray-900"}`}>
        {value}
      </p>
    </div>
  )
}