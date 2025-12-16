"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Building2, Lock, Mail, ArrowRight, Sparkles } from "lucide-react"

const API_BASE = "https:// https://api.kuberagroup.in/api/api"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    // Debug logging to trace login flow
    console.log("[v0] Login form submitted")

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          login: formData.email,
          password: formData.password,
        }),
      })

      const contentType = response.headers.get("content-type")
      let data: any = {}

      if (contentType && contentType.includes("application/json")) {
        data = await response.json()
      } else {
        const text = await response.text()
        console.warn("Non-JSON response:", text)
        throw new Error("Server error")
      }

      console.log("[v0] Login response status:", response.status)
      console.log("[v0] Login response data:", data)

      if (!response.ok) {
        if (data.errors) {
          const messages = Object.values(data.errors).flat().join(" ")
          throw new Error(messages as string)
        }
        throw new Error(data.message || "Login failed")
      }

      // Save token and user data
      if (data.token) {
        localStorage.setItem("auth_token", data.token)
        if (data.user) {
          localStorage.setItem("user_data", JSON.stringify(data.user))
        }
        console.log("[v0] Token saved successfully")
      }

      setSuccess("Login successful! Redirecting...")

      setTimeout(() => {
        console.log("[v0] Redirecting to dashboard...")
        router.push("/dashboard")
        window.location.href = "/dashboard"
      }, 500)
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.")
      console.error("Login error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-blue-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/luxury-real-estate-building-pattern.jpg')] opacity-5 bg-cover bg-center"></div>

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:block space-y-6 pr-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center">
              <Building2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-900 bg-clip-text text-transparent">
                Kubera Group
              </h1>
              <p className="text-sm text-gray-600">Premium Real Estate</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">Welcome to Your Investment Portal</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Access your premium real estate investments and track your returns with India's most trusted real estate
              investment platform.
            </p>
          </div>

          {/* Latest Project Highlight */}
          <Card className="p-6 bg-gradient-to-br from-amber-500 to-amber-600 border-none shadow-xl">
            <div className="flex items-start gap-3 mb-3">
              <Sparkles className="text-white mt-1" size={24} />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Latest Project Launch</h3>
                <p className="text-amber-50 text-sm leading-relaxed">
                  Kubera Heights - Luxury residential towers in Prime Location. Pre-launch offers available with
                  guaranteed 18-24% ROI.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-amber-400">
              <div>
                <p className="text-amber-100 text-xs">Starting Price</p>
                <p className="text-white font-bold">₹85L</p>
              </div>
              <div>
                <p className="text-amber-100 text-xs">Expected ROI</p>
                <p className="text-white font-bold">18-24%</p>
              </div>
              <div>
                <p className="text-amber-100 text-xs">Location</p>
                <p className="text-white font-bold">Prime City</p>
              </div>
            </div>
          </Card>

          <div className="flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Secure Platform</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Verified Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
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
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to access your investment dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="pl-10 h-12 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="pl-10 h-12 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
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
                "Signing In..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Sign In
                  <ArrowRight size={20} />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <Link href="/register" className="text-amber-600 hover:text-amber-700 font-semibold">
                Create Account
              </Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link href="#" className="text-sm text-gray-500 hover:text-amber-600">
              Forgot your password?
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
