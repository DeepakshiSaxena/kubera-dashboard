"use client"

import { useEffect, useState } from "react"
import { Lock, Unlock, TrendingUp } from "lucide-react"

interface Level {
  level: number
  percent: string
  required_directs: number
  active: boolean
}

interface ApiResponse {
  levels: Level[]
  user: {
    current_level: number
  }
}

export default function ProfitSharing() {
  const [levels, setLevels] = useState<Level[]>([])
  const [currentLevel, setCurrentLevel] = useState<number>(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfitSharing = async () => {
      try {
        const token = localStorage.getItem("auth_token")
        if (!token) {
          setLoading(false)
          return
        }

        const res = await fetch("https://kubera-group.test/api/profit-sharing", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        })

        if (!res.ok) throw new Error("Failed to fetch")

        const data: ApiResponse = await res.json()

        setLevels(data.levels)
        setCurrentLevel(data.user.current_level)
      } catch (err) {
        console.error("Failed to load profit sharing", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProfitSharing()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600">Loading Profit Sharing Levels...</p>
        </div>
      </div>
    )
  }

  if (levels.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-10 border border-slate-100">
          <p className="text-2xl font-semibold text-slate-600">No profit sharing data available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full shadow-2xl mb-8">
            <TrendingUp className="h-14 w-14 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-6">
            Profit Sharing Levels
          </h1>
          <p className="text-2xl text-slate-700">
            Your Current Level:{" "}
            <span className="text-4xl font-extrabold text-blue-600 drop-shadow-md">
              Level {currentLevel}
            </span>
          </p>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Unlock higher profit percentages by growing your direct referral team
          </p>
        </div>

        {/* Compact Level Cards */}
        <div className="grid gap-6 md:gap-8">
          {levels.map((lvl) => {
            const isActive = lvl.active
            const isCurrent = lvl.level === currentLevel

            return (
              <div
                key={lvl.level}
                className={`relative bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border-2 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                  isActive
                    ? "border-blue-300 ring-4 ring-blue-100"
                    : "border-slate-200"
                }`}
              >
                {/* Current Level Badge */}
                {isCurrent && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-xl uppercase tracking-wider">
                      Current Level
                    </span>
                  </div>
                )}

                <div className="p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                    {/* Left: Level Info */}
                    <div className="flex items-center gap-6">
                      <div
                        className={`relative w-16 h-16 rounded-full flex items-center justify-center font-extrabold text-2xl shadow-xl ${
                          isActive
                            ? "bg-gradient-to-br from-blue-600 to-cyan-600 text-white ring-4 ring-blue-100"
                            : "bg-gradient-to-br from-slate-200 to-slate-300 text-slate-500"
                        }`}
                      >
                        {lvl.level}
                        {isActive && isCurrent && (
                          <div className="absolute inset-0 rounded-full animate-ping bg-blue-400 opacity-30"></div>
                        )}
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-slate-800">
                          Level {lvl.level}
                        </h3>
                        <p className="text-base text-slate-600 mt-1">
                          Requires{" "}
                          <span className="font-extrabold text-blue-600 text-lg">
                            {lvl.required_directs}
                          </span>{" "}
                          Direct Referral{lvl.required_directs !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>

                    {/* Right: Profit Percent & Status */}
                    <div className="text-center sm:text-right">
                      <div className={`text-5xl font-extrabold tracking-tight ${isActive ? "text-blue-600" : "text-slate-400"}`}>
                        {lvl.percent}
                      </div>
                      <div className="mt-4 flex items-center justify-center sm:justify-end gap-3">
                        {isActive ? (
                          <>
                            <Unlock className="h-8 w-8 text-green-600" />
                            <span className="text-xl font-bold text-green-600 uppercase tracking-wider">
                              Unlocked
                            </span>
                          </>
                        ) : (
                          <>
                            <Lock className="h-8 w-8 text-slate-400" />
                            <span className="text-xl font-bold text-slate-400 uppercase tracking-wider">
                              Locked
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer Motivation */}
        <div className="text-center mt-16">
          <p className="text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed">
            Keep building your team to climb the levels and{" "}
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              maximize your profit share
            </span>
            . Every new direct referral brings you closer to the next tier!
          </p>
        </div>
      </div>
    </div>
  )
}