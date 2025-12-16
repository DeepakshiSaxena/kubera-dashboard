"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"
import {
  User,
  Phone,
  Mail,
  Lock,
  UserCheck,
  CheckCircle,
  XCircle,
} from "lucide-react"
import BGImage from "@/assets/images/IMG2.jpeg"
import Logo from "@/assets/images/kubera-heading.png"

const API_BASE = "https:// api.kuberagroup.in/api"

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    sponsorUsername: "",
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const [sponsorStatus, setSponsorStatus] = useState<{
    loading: boolean
    exists: boolean | null
    name: string
  }>({
    loading: false,
    exists: null,
    name: "",
  })

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const checkSponsor = async (code: string) => {
    if (!code) {
      setSponsorStatus({ loading: false, exists: null, name: "" })
      return
    }

    setSponsorStatus({ loading: true, exists: null, name: "" })

    try {
      const response = await fetch(`${API_BASE}/referralcheck`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      })

      if (!response.ok) {
        setSponsorStatus({ loading: false, exists: false, name: "" })
        return
      }

      const data = await response.json()
      setSponsorStatus({
        loading: false,
        exists: true,
        name: data?.referrer_name ?? "",
      })
    } catch {
      setSponsorStatus({ loading: false, exists: false, name: "" })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError("")
    setSuccess("")

    if (name === "sponsorUsername") {
      clearTimeout((window as any).sponsorTimer)
      ;(window as any).sponsorTimer = setTimeout(() => checkSponsor(value), 600)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)
  
    try {
      // 1️⃣ REGISTER
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          referral_code: formData.sponsorUsername || null,
          name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
        }),
      })
  
      const registerData = await res.json()
  
      if (!res.ok) {
        setError(registerData.message || "Registration failed")
        return
      }
  
      // 2️⃣ AUTO LOGIN
      const loginRes = await fetch(`${API_BASE}/login`, {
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
  
      const loginData = await loginRes.json()
  
      if (!loginRes.ok) {
        setError("Registered but auto-login failed")
        return
      }
  
      // 3️⃣ SAVE SAME TOKEN KEY AS DASHBOARD
      localStorage.setItem("auth_token", loginData.token)
      localStorage.setItem("user", JSON.stringify(loginData.user))
  
      // 4️⃣ SUCCESS MESSAGE
      setSuccess("Registration successful! Redirecting...")
  
      // 5️⃣ REDIRECT (React way)
      setTimeout(() => {
        window.location.href = "/dashboard"
      }, 1000)
  
    } catch (err: any) {
      setError(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div
      className="flex h-screen overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${BGImage})` }}
    >
      {/* Left Panel - Brand & Info */}
      <div className="hidden lg:flex lg:w-1/2 p-12 flex-col justify-between relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/30 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 h-full flex flex-col justify-between text-white">
          <div>
            <div className="flex items-center gap-3 mb-16">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-xl">
                <img src={Logo} alt="Kubera Group Logo" className="h-10 w-auto" />
              </div>
              <div>
                <h1 className="text-white font-bold text-xl">Kubera Group</h1>
                <p className="text-blue-100 text-sm">Premium Real Estate</p>
              </div>
            </div>

            <div className="max-w-md">
              <h2 className="text-white font-bold text-4xl mb-6 leading-tight animate-fadeIn">
                Join Kubera Today
              </h2>
              <p className="text-blue-100 text-lg leading-relaxed mb-12">
                Create your account and access premium real estate investment opportunities.
              </p>
              
            </div>
            
          </div>
        </div>
      </div>


      {/* Right Panel - Register Form */}
      <div className="flex-1 flex items-center justify-center bg-transparent p-6 lg:p-12">
        <div className="w-full max-w-md h-full flex flex-col justify-center">
          <div className="lg:hidden mb-8 text-center text-white">
            <h1 className="text-2xl font-bold">Kubera Group</h1>
          </div>

          <Card className="p-8 lg:p-10 border-blue-100 shadow-2xl bg-white rounded-2xl flex-1 flex flex-col justify-center overflow-y-auto">
            <div className="mb-6 text-center">
              <h2 className="text-3xl mt-20 font-bold text-gray-900 mb-2">Create Account</h2>
              <p className="text-gray-600">Join Kubera and start investing</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Sponsor */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold mb-2">
                  <UserCheck className="h-5 w-5 text-blue-600" />
                  Sponsor Username
                </label>
                <div className="relative">
                  <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    name="sponsorUsername"
                    placeholder="Enter sponsor username"
                    value={formData.sponsorUsername}
                    onChange={handleChange}
                    className="h-12 pl-12 rounded-xl"
                  />
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  {sponsorStatus.loading && <span className="text-blue-600">Checking sponsor…</span>}
                  {sponsorStatus.exists && (
                    <span className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      {sponsorStatus.name}
                    </span>
                  )}
                  {sponsorStatus.exists === false && formData.sponsorUsername && (
                    <span className="flex items-center gap-1 text-red-600">
                      <XCircle className="h-4 w-4" />
                      Invalid sponsor username
                    </span>
                  )}
                </div>
              </div>

              {/* Input Fields */}
              <InputBlock icon={<User />} name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} />
              <InputBlock icon={<Phone />} name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
              <InputBlock icon={<Mail />} name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
              <InputBlock icon={<Lock />} name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} />
              <InputBlock icon={<Lock />} name="confirmPassword" type="password" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} />

              {error && <p className="text-red-600 font-medium">{error}</p>}
              {success && <p className="text-green-600 font-medium">{success}</p>}

              <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-300">
                {loading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="font-bold text-blue-600">
                  Sign In
                </Link>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

/* ==============================
   REUSABLE INPUT BLOCK
============================== */
function InputBlock({ icon, ...props }: any) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400">
        {icon}
      </span>
      <Input {...props} required className="h-12 pl-12 rounded-xl" />
    </div>
  )
}
