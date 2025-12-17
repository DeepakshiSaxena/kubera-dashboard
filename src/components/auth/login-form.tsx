"use client"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"
import { User, Lock } from "lucide-react"
import { useAuth } from "../../hooks/use-auth"
import Logo from "@/assets/images/kubera-heading.png"

// Choose one blue-toned luxury building image
const backgroundImage = "https://thumbs.6sqft.com/wp-content/uploads/2022/01/25130045/Flatiron-House-Hummingbird-Dusk.jpg"

export default function LoginForm() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      await login(formData.username, formData.password)
      navigate("/dashboard")
    } catch (err: any) {
      setError(err.message || "Invalid credentials")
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
        {/* Left Side: Branding & About (hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 flex-col justify-center px-12 text-white space-y-12">
          <div className="max-w-lg">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 text-blue-300">KUBERA</h1>
            <p className="text-2xl">Premium Real Estate Investment</p>
          </div>

          <div className="max-w-lg space-y-8 text-xl">
            <div className="flex items-start gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-blue-600/30 border-2 border-blue-400 flex items-center justify-center text-blue-300">↑</div>
              <div>
                <h3 className="font-semibold text-white">Higher Returns</h3>
                <p className="opacity-90">Investors earn better interest than bank rates</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-blue-600/30 border-2 border-blue-400 flex items-center justify-center text-blue-300">⚡</div>
              <div>
                <h3 className="font-semibold text-white">Faster Funding</h3>
                <p className="opacity-90">Builders get flexible capital without delays</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-blue-600/30 border-2 border-blue-400 flex items-center justify-center text-blue-300">🔒</div>
              <div>
                <h3 className="font-semibold text-white">Win-Win Security</h3>
                <p className="opacity-90">Asset-backed growth for all</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="flex items-center justify-center w-full md:w-1/2 p-6">
          <Card className="w-full max-w-md p-10 rounded-3xl shadow-2xl bg-white/95 backdrop-blur border border-blue-200">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-blue-800">Welcome Back</h2>
              <p className="text-gray-600 mt-2">Access your exclusive member dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <InputBlock icon={<User className="text-blue-600" />} name="username" placeholder="Enter your user code" value={formData.username} onChange={handleChange} />
              <InputBlock icon={<Lock className="text-blue-600" />} name="password" type="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} />

              <div className="flex items-center justify-between text-sm text-gray-600">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-blue-600" />
                  Remember me
                </label>
                <a href="#" className="hover:underline">Forgot password?</a>
              </div>

              {error && <p className="text-red-600 text-center">{error}</p>}

              <Button disabled={loading} className="w-full h-14 text-lg font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white">
                {loading ? "Signing In..." : "SIGN IN"}
              </Button>
            </form>

            <p className="text-center text-sm mt-8 text-gray-600">
              Don’t have an account? <Link to="/register" className="text-blue-600 font-bold hover:underline">Create Account</Link>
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
      <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-blue-600">{icon}</span>
      <Input {...props} required className="h-14 pl-14 rounded-xl border-blue-300 focus:border-blue-600" />
    </div>
  )
}