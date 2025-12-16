"use client"

import { FC, useEffect, useState } from "react"
import { Globe, TrendingUp, Users } from "lucide-react"

interface IncomeEntry {
  date: string
  from: string
  amount: number
}

const EcosystemIncome: FC = () => {
  const [rankShare, setRankShare] = useState<number>(0)
  const [totalReceived, setTotalReceived] = useState<number>(0)
  const [history, setHistory] = useState<IncomeEntry[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const fetchEcosystemIncome = async () => {
      try {
        const token = localStorage.getItem("auth_token")

        const res = await fetch(
          "https:// https://api.kuberagroup.in/api/api/ecosystem-income",
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await res.json()

        setRankShare(data.rank_share || 0)
        setTotalReceived(data.total_received || 0)
        setHistory(data.history || [])
      } catch (error) {
        console.error("Failed to fetch ecosystem income", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEcosystemIncome()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading Ecosystem Income...</p>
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
            <Globe className="h-12 w-12 text-white" />
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Ecosystem Income
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Earn passive rewards from your upline’s profit sharing based on your rank
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {/* Rank Share */}
          <div className="bg-white rounded-3xl shadow-lg border border-purple-100 p-10 text-center hover:shadow-xl transition-shadow">
            <Users className="h-14 w-14 text-purple-600 mx-auto mb-6" />
            <p className="text-6xl font-extrabold text-gray-900 mb-2">
              {rankShare}%
            </p>
            <p className="text-lg text-purple-700 font-semibold uppercase tracking-wide">
              Your Rank Share
            </p>
            <p className="text-gray-600 mt-3">
              Percentage of upline profit sharing you receive
            </p>
          </div>

          {/* Total Received */}
          <div className="bg-white rounded-3xl shadow-lg border border-amber-100 p-10 text-center hover:shadow-xl transition-shadow">
            <TrendingUp className="h-14 w-14 text-amber-600 mx-auto mb-6" />
            <p className="text-6xl font-extrabold text-gray-900 mb-2">
              ₹{totalReceived.toLocaleString()}
            </p>
            <p className="text-lg text-amber-700 font-semibold uppercase tracking-wide">
              Total Received
            </p>
            <p className="text-gray-600 mt-3">
              Lifetime passive ecosystem earnings
            </p>
          </div>
        </div>

        {/* History Table */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-10 py-6">
            <h4 className="text-2xl font-bold text-white">
              Recent Ecosystem Credits
            </h4>
          </div>

          {history.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No ecosystem income recorded yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-gray-600 text-sm uppercase tracking-wider border-b border-gray-200">
                    <th className="px-10 py-5">Date</th>
                    <th className="px-10 py-5">From Upline</th>
                    <th className="px-10 py-5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {history.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-10 py-6 text-gray-800 font-medium">
                        {item.date}
                      </td>
                      <td className="px-10 py-6 text-gray-600">
                        {item.from}
                      </td>
                      <td className="px-10 py-6 text-right text-2xl font-bold text-amber-600">
                        +₹{item.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer Message */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Climb the ranks to increase your ecosystem share and enjoy truly{" "}
            <span className="font-bold text-blue-600">passive income</span> from your network
          </p>
        </div>
      </div>
    </div>
  )
}

export default EcosystemIncome
