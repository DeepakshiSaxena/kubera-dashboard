"use client"

import { useEffect, useState } from "react"
import { Calendar, CheckCircle, Lock, Trophy } from "lucide-react"
import { api } from "@/lib/api"

/* ---------------- TYPES ---------------- */

interface RankReward {
  id: number
  rank_name: string
  description: string | null
  reward_amount: number
  achieved_at: string | null
  status: "pending" | "achieved" | "paid"
}

/* ---------------- REWARD CONFIG ---------------- */
// This is for previewing locked rewards with fixed requirements
// Actual reward_amount and description come from backend when achieved
const REWARD_RULES: Record<
  string,
  { power_leg: string; weaker_legs: string; reward: number; order: number; description: string }
> = {
  "Star": { power_leg: "1 LAKH", weaker_legs: "1 LAKH", reward: 5000, description: "Entry level achievement", order: 1 },
  "Rising Star": { power_leg: "5 LAKH", weaker_legs: "5 LAKH", reward: 25000, description: "Rising performance", order: 2 },
  "Super Star": { power_leg: "20 LAKH", weaker_legs: "20 LAKH", reward: 100000, description: "Superb growth", order: 3 },
  "Silver": { power_leg: "50 LAKH", weaker_legs: "50 LAKH", reward: 200000, description: "Silver tier excellence", order: 4 },
  "Gold": { power_leg: "1 CR", weaker_legs: "1 CR", reward: 500000, description: "Gold standard achievement", order: 5 },
  "Platinum": { power_leg: "5 CR", weaker_legs: "5 CR", reward: 1500000, description: "Platinum level mastery", order: 6 },
  "Ruby": { power_leg: "10 CR", weaker_legs: "10 CR", reward: 4000000, description: "Ruby gem performance", order: 7 },
  "Diamond": { power_leg: "25 CR", weaker_legs: "25 CR", reward: 10000000, description: "Diamond strength", order: 8 },
  "Blue Diamond": { power_leg: "50 CR", weaker_legs: "50 CR", reward: 20000000, description: "Elite blue diamond", order: 9 },
  "Kohinoor": { power_leg: "100 CR", weaker_legs: "100 CR", reward: 100000000, description: "Ultimate Kohinoor crown", order: 10 },
}

const ALL_RANKS = Object.keys(REWARD_RULES).sort(
  (a, b) => REWARD_RULES[a].order - REWARD_RULES[b].order
)

/* ---------------- PAGE ---------------- */

export default function MyRewardsPage() {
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
    return <div className="p-6 text-center text-gray-500">Loading Rewards...</div>
  }

  

  // Map achieved ranks
  const achievedMap = new Map<string, RankReward>()
  ranks.forEach((r) => {
    if (r.status !== "pending" && REWARD_RULES[r.rank_name]) {
      achievedMap.set(r.rank_name, r)
    }
  })

  const hasAnyReward = achievedMap.size > 0

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Compact Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          My Rewards
        </h1>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
          {hasAnyReward
            ? "Track your earned rewards from achieved ranks"
            : "Achieve ranks to unlock exciting rewards!"}
        </p>
      </div>

      {/* Empty State Message */}
      {!hasAnyReward && (
        <div className="text-center mb-10">
           <div className="mx-auto mb-4 w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
  <Trophy className="w-8 h-8 text-white" />
</div>
          <p className="text-gray-600 text-lg">
            No rewards unlocked yet. Here's what you can earn:
          </p>
        </div>
      )}

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {ALL_RANKS.map((rankName) => {
          const rule = REWARD_RULES[rankName]
          const achievedRank = achievedMap.get(rankName)
          const isAchieved = !!achievedRank

          let startDate = "—"
          let progress = isAchieved ? 100 : 0 // Assuming one-time reward, full progress when achieved
          let rewardAmount = isAchieved ? (achievedRank?.reward_amount ?? rule.reward) : rule.reward
          let description = isAchieved ? (achievedRank?.description ?? rule.description) : rule.description

          if (isAchieved && achievedRank?.achieved_at) {
            startDate = new Date(achievedRank.achieved_at).toLocaleDateString()
          }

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
                      Reward: ₹{rewardAmount.toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 text-xs font-bold rounded-full ${
                      isAchieved
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {isAchieved ? "UNLOCKED" : "LOCKED"}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 mb-4">{description}</p>

                {/* Progress Bar - For Achievement */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Progress</span>
                    <span className="font-semibold">{progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-700 rounded-full ${
                        isAchieved ? "bg-green-600" : "bg-blue-600"
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Requirements and Stats */}
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <Stat label="Power Leg" value={rule.power_leg} />
                  <Stat label="Weaker Legs Combined" value={rule.weaker_legs} />
                  <Stat
                    label="Reward"
                    value={`₹${rewardAmount.toLocaleString()}`}
                    bold
                  />
                  <Stat label="Achieved On" value={startDate} icon={<Calendar className="w-4 h-4" />} />
                </div>

                {!isAchieved && (
                  <p className="text-xs text-center text-gray-500 mt-4">
                    Meet requirements to unlock this reward
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer Note */}
      <div className="text-center text-sm text-gray-500 mt-10">
        Rewards are earned upon achieving each rank based on 1:1 matching criteria.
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