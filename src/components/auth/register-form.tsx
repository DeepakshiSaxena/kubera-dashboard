"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"
import {
  User,
  Phone,
  Mail,
  Lock,
  UserCheck,
  ArrowUp,
  Zap,
  Shield,
} from "lucide-react"
import Logo from "@/assets/images/kubera-heading.png"

// Updated background: Elegant blue-toned dusk skyline with modern high-rises and water reflection
const backgroundImage = "https://rent.brookfieldproperties.com/wp-content/uploads/2024/05/JohnColePhoto-Bellslip-FinalEdits-98_Web.jpg"

const API_BASE = "https://api.kuberagroup.in/api"

export default function RegisterForm() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    sponsorUsername: "",
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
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

    try {
      const registerRes = await fetch(`${API_BASE}/register`, {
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
          password_confirmation: formData.confirmPassword,
        }),
      })

      const registerData = await registerRes.json()

      if (!registerRes.ok) {
        throw new Error(registerData.message || "Registration failed")
      }

      const loginRes = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          login: registerData.user.user_code,
          password: formData.password,
        }),
      })

      const loginData = await loginRes.json()

      if (!loginRes.ok) {
        throw new Error("Registered but auto-login failed")
      }

      localStorage.setItem("auth_token", loginData.token)
      localStorage.setItem("user", JSON.stringify(loginData.user))

      setSuccess("Registration successful! Redirecting...")
      setTimeout(() => navigate("/dashboard"), 1000)

    } catch (err: any) {
      setError(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden relative">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }} />
      <div className="absolute inset-0 bg-black/70" />

      {/* Logo */}
      <div className="absolute top-8 left-8 z-20">
        <img src={Logo} alt="Kubera" className="h-16 md:h-20" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col md:flex-row">
        {/* Left Side: Branding & Benefits (hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 flex-col justify-center px-12 text-white space-y-12">
          <div className="max-w-lg">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 text-blue-300">KUBERA</h1>
            <p className="text-2xl">Premium Real Estate Opportunities</p>
          </div>

          <div className="max-w-lg space-y-8 text-xl">
            <div className="flex items-start gap-4">
              <div className="mt-1 w-12 h-12 rounded-full bg-blue-600/30 border-2 border-blue-400 flex items-center justify-center">
                <ArrowUp className="w-6 h-6 text-blue-300" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Higher Returns</h3>
                <p className="opacity-90">Better interest than traditional bank rates</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 w-12 h-12 rounded-full bg-blue-600/30 border-2 border-blue-400 flex items-center justify-center">
                <Zap className="w-6 h-6 text-blue-300" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Faster Funding</h3>
                <p className="opacity-90">Flexible capital without bank delays</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 w-12 h-12 rounded-full bg-blue-600/30 border-2 border-blue-400 flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-300" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Win-Win Security</h3>
                <p className="opacity-90">Asset-backed growth for investors & developers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Register Card */}
        <div className="flex items-center justify-center w-full md:w-1/2 p-6">
          <Card className="w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/95 backdrop-blur border border-blue-200">
            <div className="text-center mb-6">
              <h2 className="text-4xl font-bold text-blue-800">JOIN KUBERA</h2>
              <p className="text-gray-600 mt-2 text-lg">Where real estate meets opportunity</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <InputBlock icon={<UserCheck className="text-blue-600" />} name="sponsorUsername" placeholder="Sponsor Username" value={formData.sponsorUsername} onChange={handleChange} />
              <InputBlock icon={<User className="text-blue-600" />} name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} />
              <InputBlock icon={<Phone className="text-blue-600" />} name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
              <InputBlock icon={<Mail className="text-blue-600" />} name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
              <InputBlock icon={<Lock className="text-blue-600" />} name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} />
              <InputBlock icon={<Lock className="text-blue-600" />} name="confirmPassword" type="password" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} />

              {error && <p className="text-red-600 text-center">{error}</p>}
              {success && <p className="text-green-600 text-center">{success}</p>}

              <Button disabled={loading} className="w-full h-12 text-lg font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white">
                {loading ? "Creating Account..." : "CREATE ACCOUNT"}
              </Button>
            </form>

            <p className="text-center text-sm mt-6 text-gray-600">
              Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline">Sign In</Link>
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}

function InputBlock({ icon, ...props }: any) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10">{icon}</span>
      <Input {...props} required className="h-12 pl-14 rounded-xl border-blue-300 focus:border-blue-600" />
    </div>
  )
}