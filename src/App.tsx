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
import SalaryIncome from "./pages/salaryIncome"
import Transactions from "./components/features/transactions"
import Referral from "./components/features/referral"

import DepositForm from "./components/forms/deposit-form"
import WithdrawalForm from "./components/forms/withdrawal-form"

import ProfitSharing from "@/pages/ProfitSharing"
import HarmonyIncome from "@/pages/HarmonyIncome"
import EcosystemIncome from "@/pages/EcosystemIncome"

// ✅ Import Profile Page
import ProfilePage from "./components/auth/profile"
import DirectIncome from "./pages/DirectIncome"
import DirectIncome1 from "./pages/DirectRecurringIncome"
import GenealogyTree from "./pages/GenealogyTree"

export type PageType =
  | "dashboard"
  | "packages"
  | "roi"
  | "daily-cap"
  | "salary-income" 
  | "transactions"
  | "referral"
  | "new-deposit"
  | "withdrawal"
  | "profit-sharing"
  | "harmony-income"
  | "ecosystem-income"
  | "profile" 
  | "direct-income" 
  | "direct-recurring-income" 
  | "genealogy-tree" 

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login", { replace: true })
    }
  }, [loading, user, navigate])

  const getPageFromPath = (): PageType => {
    const path = location.pathname.replace("/dashboard", "")

    switch (path) {
      case "":
      case "/":
        return "dashboard"
      case "/packages":
        return "packages"
      case "/roi":
        return "roi"
      case "/daily-cap":
        return "daily-cap"
        case "/salary-income":
          return "salary-income"        
      case "/transactions":
        return "transactions"
      case "/referral":
        return "referral"
      case "/new-deposit":
        return "new-deposit"
      case "/withdrawal":
        return "withdrawal"
      case "/profit-sharing":
        return "profit-sharing"
      case "/harmony-income":
        return "harmony-income"
      case "/ecosystem-income":
        return "ecosystem-income"
      case "/profile":
        return "profile"
        case "/direct-income":
        return "direct-income"
           case "/direct-recurring-income":
        return "direct-recurring-income"
         case "/genealogy-tree":
        return "genealogy-tree"
        
      default:
        return "dashboard"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Redirecting to login...</p>
      </div>
    )
  }

  const renderPage = () => {
    switch (getPageFromPath()) {
      case "dashboard":
        return <DashboardHome />
      case "packages":
        return <PackagesSection />
      case "roi":
        return <ROITracker />
      case "daily-cap":
        return <DailyCap />
        case "salary-income":
          return <SalaryIncome />        
      case "transactions":
        return <Transactions />
      case "referral":
        return <Referral />
      case "new-deposit":
        return <DepositForm />
      case "withdrawal":
        return <WithdrawalForm availableBalance={0} />
      case "profit-sharing":
        return <ProfitSharing />
      case "harmony-income":
        return <HarmonyIncome />
      case "ecosystem-income":
        return <EcosystemIncome />
      case "profile":
        return <ProfilePage />
        case "direct-income":
        return <DirectIncome />
        case "direct-recurring-income":
          return <DirectIncome1 />
          case "genealogy-tree":
          return <GenealogyTree />
      default:
        return <DashboardHome />
    }
  }

  const handlePageChange = (page: PageType) => {
    navigate(page === "dashboard" ? "/dashboard" : `/dashboard/${page}`)
    setSidebarOpen(false)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        onPageChange={handlePageChange}
        currentPage={getPageFromPath()}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-blue-50 via-white to-indigo-50">
          <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">{renderPage()}</div>
        </main>
      </div>
    </div>
  )
}
