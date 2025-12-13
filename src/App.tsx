"use client"

import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "./hooks/use-auth"
import Sidebar from "./components/dashboard/sidebar"
import Header from "./components/dashboard/header"
import DashboardHome from "./components/dashboard/dashboard-home"
import PackagesSection from "./components/features/packages-section"
import ROITracker from "./components/features/roi-tracker"
import DailyCap from "./components/features/daily-cap"
import DirectIncome from "./components/features/daily-income"
import Transactions from "./components/features/transactions"
import Referral from "./components/features/referral"
import DepositForm from "./components/forms/deposit-form"
import WithdrawalForm from "./components/forms/withdrawal-form"
import ProfileForm from "./components/forms/profile-form"

export type PageType =
  | "dashboard"
  | "packages"
  | "roi"
  | "daily-cap"
  | "direct-income"
  | "transactions"
  | "referral"
  | "profile"
  | "settings"
  | "new-deposit"
  | "withdrawal"

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState<PageType>("dashboard")

  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      navigate("/login", { replace: true })
    }
  }, [loading, user, navigate])

  // Optional: Reset to dashboard when navigating directly to /dashboard
  useEffect(() => {
    if (user && location.pathname === "/dashboard") {
      setCurrentPage("dashboard")
    }
  }, [user, location.pathname])

  // Loading Screen
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl font-medium text-gray-700">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  // Not Authenticated (Redirecting)
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <p className="text-lg text-gray-600">Redirecting to login...</p>
      </div>
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardHome />
      case "packages":
        return <PackagesSection />
      case "roi":
        return <ROITracker />
      case "daily-cap":
        return <DailyCap />
      case "direct-income":
        return <DirectIncome />
      case "transactions":
        return <Transactions />
      case "referral":
        return <Referral />
      case "profile":
        return <ProfileForm user={user} />
      case "new-deposit":
        return <DepositForm />
      case "withdrawal":
        return <WithdrawalForm availableBalance={0} /> // Update with real balance later
      case "settings":
        return (
          <div className="p-8 bg-white rounded-xl shadow-sm">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Settings</h2>
            <p className="text-gray-600">Settings page is under development.</p>
          </div>
        )
      default:
        return (
          <div className="p-8 text-center bg-white rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold text-red-600">Page Not Found</h2>
            <p className="text-gray-600 mt-2">The page you're looking for doesn't exist.</p>
            <button
              onClick={() => setCurrentPage("dashboard")}
              className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Back to Dashboard
            </button>
          </div>
        )
    }
  }

  const handlePageChange = (page: PageType) => {
    setCurrentPage(page)
    setSidebarOpen(false) // Close sidebar on mobile after selection
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}        // ← Fixed: was "set thereforeOpen"
        onPageChange={handlePageChange}
        currentPage={currentPage}        // ← For active highlighting
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-blue-50 via-white to-indigo-50">
          <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  )
}
