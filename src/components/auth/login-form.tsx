"use client"

import type React from "react"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"
import { useAuth } from "../../hooks/use-auth"
import { Building2, Sparkles, TrendingUp, Shield, Mail, Lock } from "lucide-react"
import Logo from "@/assets/images/kubera-heading.png"


export default function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      await login(formData.email, formData.password)
      navigate("/dashboard")
    } catch (err: any) {
      setError(err.message || "Login failed")
      console.error("Login error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Left Panel - Brand & Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3 mb-16">
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
  <img src={Logo} alt="Kubera Group Logo" className="h-10 w-auto" />
</div>
            <div>
            <h1 className="text-white font-bold text-xl">Kubera Group</h1>
              <p className="text-blue-100 text-sm">Premium Real Estate</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-md">
            <h2 className="text-white font-bold text-4xl mb-6 leading-tight">Welcome to Your Investment Portal</h2>
            <p className="text-blue-100 text-lg leading-relaxed mb-12">
              Access your premium real estate investments and track your returns with India's most trusted real estate
              investment platform.
            </p>

            {/* Feature Card */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 mb-8">
              <div className="flex items-start gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-yellow-300 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold text-lg mb-2">Latest Project Launch</h3>
                  <p className="text-blue-100 text-sm leading-relaxed">
                    Kubera Heights - Luxury residential towers in Prime Location. Pre-launch offers available with
                    guaranteed 18-24% ROI.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
                <div>
                  <p className="text-blue-200 text-xs mb-1">Starting Price</p>
                  <p className="text-white font-bold text-lg">₹85L</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs mb-1">Expected ROI</p>
                  <p className="text-white font-bold text-lg">18-24%</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs mb-1">Location</p>
                  <p className="text-white font-bold text-lg">Prime City</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Features */}
        <div className="relative z-10 grid grid-cols-3 gap-6 text-white">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-300" />
            <span className="text-sm text-blue-100">Secure Platform</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-300" />
            <span className="text-sm text-blue-100">Verified Projects</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-300" />
            <span className="text-sm text-blue-100">24/7 Support</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Kubera Group</h1>
          </div>

          <Card className="p-8 lg:p-10 border-blue-100 shadow-xl bg-white">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to access your investment dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="h-12 pl-12 rounded-xl border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="h-12 pl-12 rounded-xl border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40"
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-8 space-y-4">
              <div className="text-center">
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Forgot your password?
                </Link>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Don't have an account?</span>
                </div>
              </div>

              <div className="text-center">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Create Account
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
