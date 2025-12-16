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

        const res = await fetch("https:// https://api.kuberagroup.in/api/api/profit-sharing", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`, // ✅ FIXED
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
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading Profit Sharing Levels...</p>
        </div>
      </div>
    )
  }

  if (levels.length === 0) {
    return (
      <div className="text-center py-20 text-gray-600">
        No profit sharing data available
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full shadow-2xl mb-6">
            <TrendingUp className="h-12 w-12 text-white" />
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Profit Sharing Levels
          </h3>
          <p className="text-xl text-gray-600">
            Your Current Level:{" "}
            <span className="text-3xl font-bold text-blue-600">
              Level {currentLevel}
            </span>
          </p>
        </div>

        {/* Levels List */}
        <div className="space-y-10">
          {levels.map((lvl) => {
            const isActive = lvl.active
            const isCurrent = lvl.level === currentLevel

            return (
              <div
                key={lvl.level}
                className={`relative bg-white rounded-3xl shadow-lg border ${
                  isActive ? "border-blue-200 shadow-xl" : "border-gray-200"
                } p-8 transition-all duration-300 ${
                  isActive ? "hover:shadow-2xl hover:-translate-y-1" : ""
                }`}
              >
                {isCurrent && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-2 rounded-full text-sm font-bold shadow-lg">
                    CURRENT LEVEL
                  </div>
                )}

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                  <div className="flex items-center gap-8">
                    <div
                      className={`relative w-20 h-20 rounded-full flex items-center justify-center font-extrabold text-3xl shadow-xl
                        ${
                          isActive
                            ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white ring-4 ring-blue-100"
                            : "bg-gray-200 text-gray-500"
                        }
                        ${isCurrent ? "scale-110" : ""}`}
                    >
                      {lvl.level}
                    </div>

                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        Level {lvl.level} Profit Share
                      </p>
                      <p className="text-gray-600 mt-2 text-lg">
                        Requires{" "}
                        <span className="font-bold text-blue-600 text-xl">
                          {lvl.required_directs}
                        </span>{" "}
                        Direct Referral{lvl.required_directs > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                  <div className="text-center md:text-right">
                    <p
                      className={`text-5xl font-extrabold tracking-tight ${
                        isActive ? "text-blue-600" : "text-gray-400"
                      }`}
                    >
                      {lvl.percent}
                    </p>

                    <div className="flex items-center justify-center md:justify-end gap-3 mt-6">
                      {isActive ? (
                        <>
                          <Unlock className="h-7 w-7 text-green-600" />
                          <span className="text-green-600 font-bold text-lg uppercase tracking-wider">
                            Active
                          </span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-7 w-7 text-gray-400" />
                          <span className="text-gray-400 font-bold text-lg uppercase tracking-wider">
                            Locked
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Grow your direct team to unlock higher profit-sharing tiers and{" "}
            <span className="font-bold text-blue-600">maximize your earnings</span>
          </p>
        </div>
      </div>
    </div>
  )
}
