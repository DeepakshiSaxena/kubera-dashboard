"use client"

import { useEffect, useState } from "react"
import { BadgePercent, Award } from "lucide-react"
import { salaryApi } from "../lib/api"

interface SalaryPayout {
  amount: number
  paid_at: string
}

interface SalarySubscription {
  id: number
  rank_key: string
  monthly_amount: number
  total_months: number
  months_paid: number
  status: string
  payouts: SalaryPayout[]
}

export default function SalaryIncomePage() {
  const [data, setData] = useState<SalarySubscription[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSalary()
  }, [])

  const loadSalary = async () => {
    try {
      const res = await salaryApi.getSubscriptions()
      setData(res.subscriptions)
    } catch (err) {
      console.error("Salary load failed", err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-6 text-gray-500">Loading Salary Income...</div>
  }

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Salary Income</h1>
          <p className="text-gray-500 text-sm">
            Rank based monthly salary earnings
          </p>
        </div>

        <div className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
          <BadgePercent className="w-5 h-5" />
          Earnings Plan
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {data.map((item) => {
          const totalReceived = item.payouts.reduce(
            (sum, p) => sum + Number(p.amount),
            0
          )

          return (
            <div
              key={item.id}
              className="bg-white border rounded-2xl p-6 hover:shadow-xl transition"
            >
              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Award />
              </div>

              <h2 className="text-lg font-semibold">{item.rank_key}</h2>

              <p className="text-2xl font-bold text-blue-600 mt-2">
                ₹{Number(item.monthly_amount).toLocaleString()}
                <span className="text-sm text-gray-500"> / month</span>
              </p>

              <p className="text-sm text-gray-500">
                {item.total_months} Months Plan
              </p>

              <div className="mt-4 text-sm text-gray-600 space-y-1">
                <p>Paid Months: <b>{item.months_paid}</b></p>
                <p>Pending: <b>{item.total_months - item.months_paid}</b></p>
                <p>Total Received: <b>₹{totalReceived.toLocaleString()}</b></p>
              </div>

              <span
                className={`inline-block mt-4 px-3 py-1 text-xs rounded-full ${
                  item.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {item.status.toUpperCase()}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
