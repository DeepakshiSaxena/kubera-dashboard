"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Building2, TrendingUp, Users, Wallet, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    console.log("[v0] Dashboard - Loading:", loading, "User:", user)
  }, [loading, user])

  useEffect(() => {
    if (!loading && !user) {
      console.log("[v0] No user found, redirecting to login...")
      router.push("/login")
    }
  }, [loading, user, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 via-white to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-600 mx-auto mb-4"></div>
          <p className="text-xl font-medium text-gray-700">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 via-white to-blue-50">
        <p className="text-lg text-gray-600">Redirecting to login...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center">
              <Building2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-900 bg-clip-text text-transparent">
                Kubera Group Dashboard
              </h1>

              <p className="text-sm text-gray-600">
                Welcome back, {user.fullName || user.username}!
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-white shadow-lg border-amber-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Wallet className="text-amber-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Investment</p>
                <p className="text-2xl font-bold text-gray-900">₹0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-lg border-green-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Returns</p>
                <p className="text-2xl font-bold text-gray-900">₹0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-lg border-blue-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Referrals</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-lg border-purple-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Clock className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Welcome Card */}
          <Card className="lg:col-span-2 p-8 bg-gradient-to-br from-amber-500 to-amber-600 border-none shadow-xl">
            <h2 className="text-3xl font-bold text-white mb-4">Welcome to Kubera Group</h2>
            <p className="text-amber-50 text-lg leading-relaxed mb-6">
              Your journey to premium real estate investment starts here. Explore exclusive projects and start earning
              guaranteed returns today.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <p className="text-amber-100 text-sm">Member Since</p>
                <p className="text-white font-bold text-lg">Today</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <p className="text-amber-100 text-sm">Account Status</p>
                <p className="text-white font-bold text-lg">Active</p>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6 bg-white shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-4 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors">
                <p className="font-semibold text-gray-900">Browse Projects</p>
                <p className="text-sm text-gray-600">Explore available investments</p>
              </button>
              <button className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <p className="font-semibold text-gray-900">View Portfolio</p>
                <p className="text-sm text-gray-600">Check your investments</p>
              </button>
              <button className="w-full text-left p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <p className="font-semibold text-gray-900">Referral Program</p>
                <p className="text-sm text-gray-600">Earn extra income</p>
              </button>
            </div>
          </Card>
        </div>

        {/* Featured Project */}
        <Card className="mt-6 p-8 bg-white shadow-xl">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Featured Project: Kubera Heights</h3>
              <p className="text-gray-600">Luxury residential towers in prime location</p>
            </div>
            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              Pre-Launch Offer
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Starting Price</p>
              <p className="text-2xl font-bold text-gray-900">₹85 Lakhs</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Expected ROI</p>
              <p className="text-2xl font-bold text-green-600">18–24%</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Location</p>
              <p className="text-2xl font-bold text-gray-900">Prime City</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Completion</p>
              <p className="text-2xl font-bold text-gray-900">2026</p>
            </div>
          </div>

          <div className="mt-6">
            <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
              View Project Details
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}
