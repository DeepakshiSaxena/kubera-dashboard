"use client"

import { useEffect, useState, useCallback } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, IndianRupee, Calendar } from "lucide-react"

interface ChartData {
  month: string
  roi: number
  earnings: number
}

interface SummaryData {
  total_roi: number
  avg_monthly_roi: number
  projected_yearly: number
}

export default function PremiumROITracker() {
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [summary, setSummary] = useState<SummaryData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchROIData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const token = localStorage.getItem("auth_token")
      if (!token) throw new Error("No auth token found. Please login.")

      const res = await fetch("https:// https://api.kuberagroup.in/api/api/roi-monthly-chart", {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
      }

      const data = await res.json()

      setChartData(data.chart || [])
      setSummary(data.summary || null)
    } catch (err: any) {
      console.error(err)
      setError(err.message || "Failed to load ROI data.")
      setChartData([])
      setSummary(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // Initial fetch + auto refresh
  useEffect(() => {
    fetchROIData()
    const interval = setInterval(fetchROIData, 30000)
    return () => clearInterval(interval)
  }, [fetchROIData])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-slate-600">
        Loading ROI data...
      </div>
    )
  }

  if (error || !summary) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-red-600">
        {error || "No data available."}
      </div>
    )
  }

  // ===== Calculations =====
  const lastMonthROI =
    chartData.length > 1 ? chartData[chartData.length - 2].roi : 0

  const currentMonthROI =
    chartData.length > 0 ? chartData[chartData.length - 1].roi : 0

  const roiChange = lastMonthROI
    ? (((currentMonthROI - lastMonthROI) / lastMonthROI) * 100).toFixed(1)
    : "0"

  const prevAvgMonthly =
    chartData.length > 1
      ? chartData.slice(0, -1).reduce((sum, i) => sum + i.roi, 0) /
        (chartData.length - 1)
      : 0

  const avgMonthlyChange = prevAvgMonthly
    ? (((summary.avg_monthly_roi - prevAvgMonthly) / prevAvgMonthly) * 100).toFixed(1)
    : "0"

  const prevProjectedYearly = prevAvgMonthly * 12

  const projectedChange = prevProjectedYearly
    ? (((summary.projected_yearly - prevProjectedYearly) / prevProjectedYearly) * 100).toFixed(1)
    : "0"

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-16 px-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-bold text-slate-900 mb-4">
          ROI <span className="text-blue-600">Tracker</span>
        </h2>
        <p className="text-xl text-slate-600">
          Monitor your wealth growth with real-time performance insights
        </p>
      </div>

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Chart */}
        <div className="bg-white rounded-3xl p-8 border shadow-xl">
          <div className="flex justify-between mb-8">
            <h3 className="text-2xl font-bold">Monthly ROI & Earnings</h3>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>

          <ResponsiveContainer width="100%" height={420}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `₹${value}`} />
              <Tooltip
                formatter={(value: number) => [`₹${value.toLocaleString()}`, ""]}
              />
              <Legend />

              <Line
                type="monotone"
                dataKey="roi"
                stroke="#2563eb"
                strokeWidth={3}
                name="Monthly ROI"
              />

              <Line
                type="monotone"
                dataKey="earnings"
                stroke="#f59e0b"
                strokeWidth={3}
                name="Cumulative Earnings"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard
            title="Total ROI"
            value={summary.total_roi}
            change={roiChange}
            icon={<IndianRupee className="h-10 w-10 text-blue-600" />}
          />

          <StatCard
            title="Avg Monthly ROI"
            value={summary.avg_monthly_roi}
            change={avgMonthlyChange}
            icon={<Calendar className="h-10 w-10 text-amber-500" />}
          />

          <StatCard
            title="Projected Yearly ROI"
            value={summary.projected_yearly}
            change={projectedChange}
            icon={<TrendingUp className="h-10 w-10 text-purple-600" />}
            big
          />
        </div>
      </div>
    </div>
  )
}

/* ===== Reusable Card ===== */

function StatCard({
  title,
  value,
  change,
  icon,
  big = false,
}: {
  title: string
  value: number
  change: string
  icon: React.ReactNode
  big?: boolean
}) {
  return (
    <div className="bg-white rounded-2xl p-8 border shadow-lg">
      {icon}
      <p className="text-sm text-slate-500 uppercase mt-4">{title}</p>
      <p className={`${big ? "text-5xl" : "text-4xl"} font-bold mt-2`}>
        ₹{value.toLocaleString()}
      </p>
      <p
        className={`mt-2 text-sm font-semibold ${
          Number(change) >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {Number(change) >= 0 ? "+" : ""}
        {change}%
      </p>
    </div>
  )
}
