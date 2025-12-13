"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../hooks/use-auth"
import { Button } from "../ui/button"

import {
  LayoutDashboard,
  DollarSign,
  Package,
  TrendingUp,
  Zap,
  Users,
  Coins,
  GitBranch,
  CreditCard,
  Settings,
  User,
  LogOut,
  X,
} from "lucide-react"

// Import PageType from App.tsx
import type { PageType } from "@/App"  // Adjust path if needed (common alias: @ = src)

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", page: "dashboard" as PageType },
  { icon: DollarSign, label: "New Deposit", page: "new-deposit" as PageType },
  { icon: Package, label: "Packages", page: "packages" as PageType },
  { icon: TrendingUp, label: "ROI Tracker", page: "roi" as PageType },
  { icon: Zap, label: "Daily Cap", page: "daily-cap" as PageType },
  { icon: Users, label: "Direct Income", page: "direct-income" as PageType },
  { icon: Coins, label: "Profit Sharing", page: "dashboard" as PageType }, // placeholder
  { icon: GitBranch, label: "Harmony Income", page: "dashboard" as PageType }, // placeholder
  { icon: DollarSign, label: "Ecosystem Income", page: "dashboard" as PageType }, // placeholder
  { icon: User, label: "Referral", page: "referral" as PageType },
  { icon: CreditCard, label: "Transactions", page: "transactions" as PageType },
]

const bottomItems = [
  { icon: Settings, label: "Settings", page: "settings" as PageType },
  { icon: User, label: "Profile", page: "profile" as PageType },
]

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
  onPageChange: (page: PageType) => void  // ← Now accepts PageType, not string
  currentPage?: PageType  // ← Optional: to know which page is active (recommended)
}

export default function Sidebar({ 
  open, 
  setOpen, 
  onPageChange, 
  currentPage = "dashboard" 
}: SidebarProps) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate("/login")
  }

  const handleItemClick = (page: PageType) => {
    onPageChange(page)
    setOpen(false)  // Close sidebar on mobile
  }

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-20"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:relative z-30 h-screen w-64 bg-white border-r border-blue-100 transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-blue-100 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-600">Kubera</h1>

            <button
              onClick={() => setOpen(false)}
              className="lg:hidden text-gray-600 hover:text-blue-600"
            >
              <X size={24} />
            </button>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleItemClick(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentPage === item.page
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Bottom Section */}
          <div className="border-t border-blue-100 p-4 space-y-2">
            {bottomItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleItemClick(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentPage === item.page
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}

            {/* Logout Button */}
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full justify-start gap-3 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 bg-transparent"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
