"use client"

import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"
import { User, Lock, Mail, Eye, EyeOff, ArrowRight, Shield, Zap, Trophy } from "lucide-react"
import { useAuth } from "../../hooks/use-auth"
import Logo from "@/assets/images/kubera-heading.png"

const backgroundImage =
  "https://thumbs.6sqft.com/wp-content/uploads/2022/01/25130045/Flatiron-House-Hummingbird-Dusk.jpg"

export default function LoginForm() {
  const navigate = useNavigate()
  const { login, forgotPassword } = useAuth()

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })

  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const [showForgot, setShowForgot] = useState(false)
  const [email, setEmail] = useState("")

  // NEW: Password visibility toggle
  const [showPassword, setShowPassword] = useState(false)

  /* -------------------- REMEMBER ME LOAD -------------------- */
  useEffect(() => {
    const savedUser = localStorage.getItem("remember_username")
    if (savedUser) {
      setFormData(prev => ({ ...prev, username: savedUser }))
      setRememberMe(true)
    }
  }, [])

  /* -------------------- VALIDATIONS -------------------- */
  const validateUserCode = (code: string) => {
    const regex = /^KB\d{5}$/
    return regex.test(code)
  }

  const validatePassword = (password: string) => {
    const regex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@#&!]).{8,}$/
    return regex.test(password)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError("")
    setSuccess("")
  }

  /* -------------------- LOGIN SUBMIT -------------------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
  
    if (!validateUserCode(formData.username)) {
      setError("Invalid User Code format (Example: KB46377)")
      setLoading(false)
      return
    }
  
    try {
      await login(formData.username, formData.password)
  
      if (rememberMe) {
        localStorage.setItem("remember_username", formData.username)
      } else {
        localStorage.removeItem("remember_username")
      }
  
      navigate("/dashboard")
    } catch (err: any) {
      if (!validatePassword(formData.password)) {
        setError("Password must be 8 characters, alphanumeric & include @ # & !")
      } else {
        setError("Invalid username or password")
      }
    } finally {
      setLoading(false)
    }
  }  

  /* -------------------- FORGOT PASSWORD -------------------- */
  const handleForgotPassword = async () => {
    setError("")
    setSuccess("")

    if (!email) {
      setError("Please enter your registered email")
      return
    }

    try {
      await forgotPassword(email)
      setSuccess("Password reset link sent to your email")
      setShowForgot(false)
    } catch (err: any) {
      setError("Failed to send reset link")
    }
  }

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Full Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/30" />

      {/* Logo Top Left */}
      <div className="absolute top-8 left-8 z-30">
        <img src={Logo} alt="Kubera" className="h-16 md:h-24" />
      </div>

      {/* Left Side: Premium Content Section */}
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
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-6 rounded-full"
              onClick={() => navigate("/register")}
            >
              Explore Opportunities <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="relative z-20 flex flex-1 items-center justify-center p-6">
        <Card className="w-full max-w-md p-12 rounded-3xl bg-white/10 backdrop-blur-xl shadow-2xl border border-white/20">
          <div className="text-center mb-10">
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
  Welcome Back
</h2>

            <p className="mt-3 text-white/80 text-lg">Sign in to your Kubera account</p>
          </div>

          {!showForgot ? (
            <form onSubmit={handleSubmit} className="space-y-7">
              <InputBlock
                icon={<User className="w-6 h-6" />}
                name="username"
                placeholder="User Code (e.g., KB46377)"
                value={formData.username}
                onChange={handleChange}
              />

              {/* Password Field with Eye Toggle */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
                  <Lock className="w-6 h-6 text-blue-300" />
                </div>
                <Input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="h-16 pl-16 pr-16 rounded-2xl bg-white/20 border border-white/40 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/30 text-lg backdrop-blur transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-5 flex items-center z-10"
                >
                  {showPassword ? (
                    <EyeOff className="w-6 h-6 text-blue-300 hover:text-white transition" />
                  ) : (
                    <Eye className="w-6 h-6 text-blue-300 hover:text-white transition" />
                  )}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="w-5 h-5 rounded border-white/30 accent-blue-500"
                  />
                  <span className="text-white/90 font-medium">Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => setShowForgot(true)}
                  className="text-blue-300 hover:text-white font-medium transition"
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 text-center py-3 rounded-xl font-medium">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-500/20 border border-green-500/50 text-green-200 text-center py-3 rounded-xl font-medium">
                  {success}
                </div>
              )}

<Button
  disabled={loading}
  className="w-full h-16 text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-2xl shadow-xl transform hover:scale-105 transition duration-300"
>
  {loading ? "Signing In..." : "SIGN IN"}
</Button>

            </form>
          ) : (
            <div className="space-y-7">
              <InputBlock
                icon={<Mail className="w-6 h-6" />}
                placeholder="Enter registered email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              />

              <Button
                onClick={handleForgotPassword}
                className="w-full h-16 text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 rounded-2xl shadow-xl"
              >
                Send Reset Link
              </Button>

              <button
                onClick={() => setShowForgot(false)}
                className="text-blue-300 text-center w-full hover:text-white font-medium"
              >
                ← Back to Login
              </button>
            </div>
          )}

          <p className="text-center mt-10 text-white/80">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-300 font-bold hover:text-white underline transition">
              Create Account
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
      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
        <div className="text-blue-300">
          {icon}
        </div>
      </div>
      <Input
        {...props}
        required
        className="h-16 pl-16 pr-6 rounded-2xl bg-white/20 border border-white/40 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/30 text-lg backdrop-blur transition-all"
      />
    </div>
  )
}