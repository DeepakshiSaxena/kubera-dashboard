"use client"

import { useEffect, useState } from "react"
import { Scale, CheckCircle, XCircle } from "lucide-react"

interface UserSide {
  id: number
  name: string
  amount: number | null
}

interface HarmonyPair {
  pair: number
  odd_user: UserSide
  even_user: UserSide | null
  matched: boolean
  roi: number
}

export default function HarmonyIncome() {
  const [pairs, setPairs] = useState<HarmonyPair[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHarmony = async () => {
      try {
        const token = localStorage.getItem("auth_token")

        if (!token) {
          setLoading(false)
          return
        }

        const res = await fetch("https:// https://api.kuberagroup.in/api/api/harmony-income", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await res.json()
        setPairs(data?.pairs ?? [])
      } catch (error) {
        console.error("Harmony income fetch error:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchHarmony()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading Harmony Income...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full shadow-2xl mb-6">
            <Scale className="h-12 w-12 text-white" />
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Harmony Income
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pair your Odd & Even direct referrals in the same package to unlock{" "}
            <span className="font-bold text-green-600">20% ROI</span>
          </p>
        </div>

        {/* Empty State */}
        {pairs.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              No direct pairs found yet. Start building your team!
            </p>
          </div>
        )}

        {/* Pairs List */}
        <div className="space-y-10">
          {pairs.map((pair) => {
            const isMatched = pair.matched

            return (
              <div
                key={pair.pair}
                className={`bg-white rounded-3xl shadow-lg border ${
                  isMatched
                    ? "border-green-200 shadow-green-100"
                    : "border-red-200 shadow-red-50"
                } p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

                  {/* Odd Direct */}
                  <div className="flex-1 text-center">
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                      Odd Direct
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {pair.odd_user.name}
                    </p>
                    <p className="text-xl font-semibold text-blue-600 mt-2">
                      ₹{pair.odd_user.amount?.toLocaleString() ?? "—"}
                    </p>
                  </div>

                  {/* Connector */}
                  <div className="hidden md:block text-blue-600 text-4xl">↔</div>
                  <div className="md:hidden text-blue-600 text-2xl my-4">↓</div>

                  {/* Even Direct */}
                  <div className="flex-1 text-center">
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                      Even Direct
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {pair.even_user?.name ?? "Waiting for pair"}
                    </p>
                    <p className="text-xl font-semibold text-blue-600 mt-2">
                      ₹{pair.even_user?.amount?.toLocaleString() ?? "—"}
                    </p>
                  </div>

                  {/* ROI Badge */}
                  <div className="text-center">
                    <div
                      className={`inline-flex items-center gap-3 px-8 py-4 rounded-full text-2xl font-bold text-white shadow-lg ${
                        isMatched
                          ? "bg-gradient-to-r from-green-500 to-emerald-600"
                          : "bg-gradient-to-r from-red-500 to-rose-600"
                      }`}
                    >
                      {isMatched ? (
                        <CheckCircle className="h-8 w-8" />
                      ) : (
                        <XCircle className="h-8 w-8" />
                      )}
                      {pair.roi}% ROI
                    </div>
                    <p className="text-sm text-gray-500 mt-4 uppercase tracking-wider">
                      Pair #{pair.pair}
                    </p>
                  </div>

                </div>
              </div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Guide both your Odd and Even referrals to join the{" "}
            <span className="font-bold text-blue-600">same package</span> to unlock the full{" "}
            <span className="font-bold text-green-600">20% Harmony Income</span>
          </p>
        </div>

      </div>
    </div>
  )
}
