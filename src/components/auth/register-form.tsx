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
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  Zap,
  Trophy,
} from "lucide-react"
import Logo from "@/assets/images/kubera-heading.png"

// Background matching your screenshot perfectly
const backgroundImage =
  "https://get.pxhere.com/photo/water-horizon-sky-skyline-night-city-skyscraper-river-cityscape-dusk-evening-reflection-lights-skyscrapers-buildings-city-lights-metropolis-geographical-feature-human-settlement-metropolitan-area-985808.jpg"

const API_BASE = "https://kubera-group.test/api"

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
  const [sponsorStatus, setSponsorStatus] = useState<null | { valid: boolean; name?: string }>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  

  // ---------------- SPONSOR VERIFY ----------------
  const verifySponsor = async (userCode: string) => {
    if (!userCode) return setSponsorStatus(null)
    try {
      const res = await fetch(`${API_BASE}/check-referral/${userCode}`)
      const data = await res.json()
      if (res.ok && data.exists) {
        setSponsorStatus({ valid: true, name: data.name })
      } else {
        setSponsorStatus({ valid: false })
      }
    } catch {
      setSponsorStatus({ valid: false })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError("")
    setSuccess("")

    if (name === "sponsorUsername") {
      setSponsorStatus(null)
    }
  }

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!formData.sponsorUsername) {
      setError("Sponsor username is required")
      return
    }
    if (!sponsorStatus?.valid) {
      setError("Invalid sponsor username")
      return
    }
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Phone number must be exactly 10 digits")
      return
    }
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/
    if (!passwordRegex.test(formData.password)) {
      setError("Password must contain letters, numbers & special characters")
      return
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }
    if (!acceptedTerms) {
      setError("Please accept Terms & Conditions")
      return
    }

    setLoading(true)
    try {
      const registerRes = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          referral_code: formData.sponsorUsername,
          name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
          password_confirmation: formData.confirmPassword,
        }),
      })
      const registerData = await registerRes.json()
      if (!registerRes.ok) throw new Error(registerData.message || "Registration failed")

      const loginRes = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          login: registerData.user.user_code,
          password: formData.password,
        }),
      })
      const loginData = await loginRes.json()
      if (!loginRes.ok) throw new Error("Registered but auto-login failed")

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
      {/* Full Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/40" />

      {/* Logo Top Left */}
      <div className="absolute top-8 left-8 z-30">
        <img src={Logo} alt="Kubera" className="h-16 md:h-24" />
      </div>

      {/* Left Side: Premium Content */}
      <div className="relative z-20 hidden lg:flex lg:w-1/2 items-center justify-center px-12">
        <div className="max-w-lg text-white">
          <p className="text-2xl md:text-3xl font-semibold mb-12 text-gold-300">
            Premium Real Estate Opportunities
          </p>

          <div className="space-y-10">
            <FeatureItem
              icon={<Trophy className="w-10 h-10 text-gold-400" />}
              title="Higher Returns"
              description="Better interest than traditional bank rates"
            />
            <FeatureItem
              icon={<Zap className="w-10 h-10 text-gold-400" />}
              title="Faster Funding"
              description="Flexible capital without bank delays"
            />
            <FeatureItem
              icon={<Shield className="w-10 h-10 text-gold-400" />}
              title="Win-Win Security"
              description="Asset-backed growth for investors & developers"
            />
          </div>

          <div className="mt-16">
            {/* <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-6 rounded-full"
            >
              Explore Opportunities <ArrowRight className="ml-2 w-5 h-5" />
            </Button> */}
          </div>
        </div>
      </div>

      {/* Right Side: Registration Form - Perfect Fit, No Scroll */}
      <div className="relative z-20 flex flex-1 items-center justify-center p-6">
        <Card className="w-full max-w-md p-8 rounded-3xl bg-white/15 backdrop-blur-2xl shadow-2xl border border-white/30">
          <div className="text-center mb-6">
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              JOIN KUBERA
            </h2>
            <p className="mt-2 text-white/80 text-base">Create your account today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Sponsor Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                <UserCheck className="w-5 h-5 text-blue-400" />
              </div>
              <Input
                name="sponsorUsername"
                placeholder="Sponsor User Code *"
                value={formData.sponsorUsername}
                onChange={handleChange}
                onBlur={() => verifySponsor(formData.sponsorUsername)}
                required
                className="h-12 pl-14 pr-4 rounded-2xl bg-white/25 border border-white/50 text-white placeholder:text-white/70 focus:bg-white/35 focus:border-blue-300 text-base backdrop-blur"
              />
            </div>
            {sponsorStatus && (
              <p className={`text-xs font-medium text-center ${sponsorStatus.valid ? "text-green-300" : "text-red-300"}`}>
                {sponsorStatus.valid ? `✓ Verified: ${sponsorStatus.name}` : "✗ Invalid sponsor code"}
              </p>
            )}

            <InputBlock icon={<User className="w-5 h-5 text-blue-400" />} name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} />

            <InputBlock icon={<Phone className="w-5 h-5 text-blue-400" />} name="phone" placeholder="Phone Number (10 digits)" value={formData.phone} onChange={handleChange} />

            <InputBlock icon={<Mail className="w-5 h-5 text-blue-400" />} name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />

            <PasswordBlock
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              show={showPassword}
              toggle={() => setShowPassword(!showPassword)}
            />

            <PasswordBlock
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              show={showConfirmPassword}
              toggle={() => setShowConfirmPassword(!showConfirmPassword)}
            />

            <label className="flex items-center gap-3 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={e => setAcceptedTerms(e.target.checked)}
                className="w-4 h-4 rounded border-white/50 accent-blue-400"
              />
              <span className="text-white/90">
                I agree to{" "}
                <Link to="/terms" className="text-blue-300 underline hover:text-white">
                  Terms & Conditions
                </Link>
              </span>
            </label>

            {error && (
              <div className="bg-red-500/30 border border-red-500/60 text-red-200 text-center py-2 rounded-xl text-sm">
                {error}
              </div>
            )}
            {success && (
              <div className="bg-green-500/30 border border-green-500/60 text-green-200 text-center py-2 rounded-xl text-sm">
                {success}
              </div>
            )}

            <Button
              disabled={loading}
              className="w-full h-12 text-lg font-bold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-2xl shadow-xl"
            >
              {loading ? "Creating Account..." : "CREATE ACCOUNT"}
            </Button>
          </form>

          <p className="text-center mt-6 text-white/80 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-300 font-bold hover:text-white underline transition">
              Sign In
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-6 group">
      <div className="p-3 bg-white/10 rounded-2xl group-hover:bg-white/20 transition">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold mb-1">{title}</h3>
        <p className="text-gray-300 text-lg">{description}</p>
      </div>
    </div>
  )
}

function InputBlock({ icon, ...props }: any) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
        {icon}
      </div>
      <Input
        {...props}
        required
        className="h-12 pl-14 pr-4 rounded-2xl bg-white/25 border border-white/50 text-white placeholder:text-white/70 focus:bg-white/35 focus:border-blue-300 text-base backdrop-blur"
      />
    </div>
  )
}

function PasswordBlock({ show, toggle, ...props }: any) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
        <Lock className="w-5 h-5 text-blue-400" />
      </div>
      <Input
        {...props}
        type={show ? "text" : "password"}
        required
        className="h-12 pl-14 pr-14 rounded-2xl bg-white/25 border border-white/50 text-white placeholder:text-white/70 focus:bg-white/35 focus:border-blue-300 text-base backdrop-blur"
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute inset-y-0 right-0 pr-4 flex items-center z-10"
      >
        {show ? (
          <EyeOff className="w-5 h-5 text-blue-400 hover:text-white transition" />
        ) : (
          <Eye className="w-5 h-5 text-blue-400 hover:text-white transition" />
        )}
      </button>
    </div>
  )
}