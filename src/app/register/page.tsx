"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Building2, Mail, Lock, User, Phone, Users, ArrowRight, Sparkles, TrendingUp } from "lucide-react"

const API_BASE = "https:// https://api.kuberagroup.in/api/api"

interface ApiResponse {
  message?: string
  errors?: Record<string, string[]>
  token?: string
  user?: any
  [key: string]: any
}

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    sponsorUsername: "",
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError("")
    setSuccess("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    // Debug logging to trace registration flow
    console.log("[v0] Registration form submitted")

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          password_confirmation: formData.password,
          sponsor_username: formData.sponsorUsername,
        }),
      })

      const contentType = response.headers.get("content-type")
      let data = {} as ApiResponse

      if (contentType && contentType.includes("application/json")) {
        data = await response.json()
      } else {
        const text = await response.text()
        console.warn("Non-JSON response from server:", text)
        throw new Error("Server returned an invalid response")
      }

      console.log("[v0] Registration response status:", response.status)
      console.log("[v0] Registration response data:", data)

      if (!response.ok) {
        const errorMessage = data.message || (data.errors ? Object.values(data.errors)[0][0] : "Registration failed")
        throw new Error(errorMessage)
      }

      // Success: save token and user data
      if (data.token) {
        localStorage.setItem("auth_token", data.token)
        if (data.user) {
          localStorage.setItem("user_data", JSON.stringify(data.user))
        }
        console.log("[v0] Token saved successfully")
      }

      setSuccess("Account created successfully! Redirecting...")

      setTimeout(() => {
        console.log("[v0] Redirecting to dashboard...")
        window.location.href = "/dashboard"
      }, 500)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || "Registration failed. Please try again.")
      } else {
        setError("An unexpected error occurred.")
      }
      console.error("Registration error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-blue-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/luxury-real-estate-modern-building.jpg')] opacity-5 bg-cover bg-center"></div>

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center py-8">
        {/* Left Side - Benefits */}
        <div className="hidden lg:block space-y-6 pr-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center">
              <Building2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-900 bg-clip-text text-transparent">
                Kubera Group
              </h1>
              <p className="text-sm text-gray-600">Premium Real Estate Investments</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              Start Your Real Estate Investment Journey
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Join thousands of investors who trust Kubera Group for premium real estate opportunities with guaranteed
              returns.
            </p>
          </div>

          {/* Benefits Cards */}
          <div className="space-y-4">
            <Card className="p-5 bg-white shadow-lg border-amber-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="text-amber-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Guaranteed Returns</h3>
                  <p className="text-sm text-gray-600">Earn 18-24% ROI on verified premium properties</p>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-white shadow-lg border-blue-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Referral Benefits</h3>
                  <p className="text-sm text-gray-600">Earn additional income through our referral program</p>
                </div>
              </div>
            </Card>

            <Card className="p-5 bg-white shadow-lg border-green-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Exclusive Projects</h3>
                  <p className="text-sm text-gray-600">Access to pre-launch luxury real estate projects</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-2">Trusted by investors nationwide</p>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-2xl font-bold text-amber-600">10,000+</p>
                <p className="text-xs text-gray-600">Active Investors</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">₹500Cr+</p>
                <p className="text-xs text-gray-600">Assets Managed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">50+</p>
                <p className="text-xs text-gray-600">Projects</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <Card className="p-8 shadow-2xl border-gray-200 bg-white/80 backdrop-blur-sm">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-6 justify-center">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center">
              <Building2 className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-900 bg-clip-text text-transparent">
                Kubera Group
              </h1>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Your Account</h2>
            <p className="text-gray-600">Start investing in premium real estate today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Sponsor Username (Optional)</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="text"
                  name="sponsorUsername"
                  placeholder="Referral code (if any)"
                  value={formData.sponsorUsername}
                  onChange={handleChange}
                  className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="password"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="pl-10 h-11 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-start gap-2">
                <span className="font-medium">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm font-medium flex items-start gap-2">
                <span>✓</span>
                <span>{success}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all"
            >
              {loading ? (
                "Creating Account..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Create Account
                  <ArrowRight size={20} />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-amber-600 hover:text-amber-700 font-semibold">
                Sign In
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
