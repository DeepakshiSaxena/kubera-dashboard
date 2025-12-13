// src/pages/HomePage.tsx
"use client"

import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/use-auth"
import DashboardLayout from "../components/dashboard/dashboard-layout"

export default function HomePage() {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login")
    }
  }, [loading, user, navigate])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-6" />
        <h1 className="text-2xl font-semibold text-foreground">
          Loading your dashboard...
        </h1>
      </div>
    )
  }

  if (!user) return null

  return <DashboardLayout />
}
