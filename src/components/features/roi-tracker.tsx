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
import { TrendingUp, IndianRupee, CalendarDays } from "lucide-react"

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

      const res = await fetch("https://kubera-group.test/api/roi-monthly-chart", {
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

  useEffect(() => {
    fetchROIData()
    const interval = setInterval(fetchROIData, 30000)
    return () => clearInterval(interval)
  }, [fetchROIData])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600">Loading ROI data...</p>
        </div>
      </div>
    )
  }

  if (error || !summary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl shadow-xl p-10 border border-red-100">
          <p className="text-2xl font-semibold text-red-600">{error || "No data available."}</p>
          <p className="text-slate-500 mt-2">Please try refreshing the page.</p>
        </div>
      </div>
    )
  }

  // ===== Calculations (unchanged) =====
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-4">
            ROI Tracker
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Track your wealth growth with real-time performance insights and beautiful visuals
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-12">
          {/* Chart Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-blue-100 p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-slate-800">Monthly ROI & Earnings</h3>
                <p className="text-slate-500 mt-1">Performance over time</p>
              </div>
              <div className="bg-blue-100 p-4 rounded-2xl">
                <TrendingUp className="h-10 w-10 text-blue-600" />
              </div>
            </div>

            <ResponsiveContainer width="100%" height={450}>
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="4 6" stroke="#e0e7ff" />
                <XAxis
                  dataKey="month"
                  stroke="#64748b"
                  tick={{ fill: "#64748b" }}
                  style={{ fontSize: "14px" }}
                />
                <YAxis
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(value >= 1000000 ? 1 : 0)}k`}
                  stroke="#64748b"
                  tick={{ fill: "#64748b" }}
                  style={{ fontSize: "14px" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #e0e7ff",
                    borderRadius: "12px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  }}
                  formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`}
                />
                <Legend
                  wrapperStyle={{ paddingTop: "20px" }}
                  iconType="line"
                />

                <Line
                  type="monotone"
                  dataKey="roi"
                  stroke="#3b82f6"
                  strokeWidth={4}
                  dot={{ fill: "#3b82f6", r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Monthly ROI"
                />

                <Line
                  type="monotone"
                  dataKey="earnings"
                  stroke="#06b6d4"
                  strokeWidth={4}
                  dot={{ fill: "#06b6d4", r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Cumulative Earnings"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard
              title="Total ROI"
              value={summary.total_roi}
              change={roiChange}
              icon={<IndianRupee className="h-12 w-12 text-blue-600" />}
              gradient="from-blue-500 to-blue-600"
            />

            <StatCard
              title="Average Monthly ROI"
              value={summary.avg_monthly_roi}
              change={avgMonthlyChange}
              icon={<CalendarDays className="h-12 w-12 text-cyan-600" />}
              gradient="from-cyan-500 to-blue-500"
            />

            <StatCard
              title="Projected Yearly ROI"
              value={summary.projected_yearly}
              change={projectedChange}
              icon={<TrendingUp className="h-12 w-12 text-purple-600" />}
              gradient="from-purple-500 to-indigo-600"
              big
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  change,
  icon,
  gradient,
  big = false,
}: {
  title: string
  value: number
  change: string
  icon: React.ReactNode
  gradient: string
  big?: boolean
}) {
  const isPositive = Number(change) >= 0

  return (
    <div className="relative overflow-hidden bg-white rounded-3xl shadow-xl border border-slate-100 p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5`}></div>
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="bg-gradient-to-br from-white to-slate-50 p-4 rounded-2xl shadow-md">
            {icon}
          </div>
        </div>

        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</p>
        <p className={`mt-3 font-extrabold text-slate-800 ${big ? "text-5xl" : "text-4xl"}`}>
          ₹{value.toLocaleString("en-IN")}
        </p>
        <div className="mt-4 flex items-center">
          <span
            className={`text-lg font-bold ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPositive ? "+" : ""}{change}%
          </span>
          <span className="text-slate-500 text-sm ml-2">vs last period</span>
        </div>
      </div>

      {/* Subtle glow effect */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-400 rounded-full filter blur-3xl opacity-20"></div>
    </div>
  )
}