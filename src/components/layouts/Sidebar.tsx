"use client"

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
  LogOut,
  X,
} from "lucide-react"

import type { PageType } from "@/App"

const sidebarItems: { icon: any; label: string; page: PageType }[] = [
  { icon: LayoutDashboard, label: "Dashboard", page: "dashboard" },
  { icon: DollarSign, label: "New Deposit", page: "new-deposit" },
  { icon: Package, label: "Packages", page: "packages" },
  { icon: TrendingUp, label: "ROI Tracker", page: "roi" },
  { icon: Zap, label: "Daily Cap", page: "daily-cap" },
  { icon: Users, label: "Direct Income", page: "direct-income" },
  { icon: Coins, label: "Profit Sharing", page: "profit-sharing" },
  { icon: GitBranch, label: "Harmony Income", page: "harmony-income" },
  { icon: DollarSign, label: "Ecosystem Income", page: "ecosystem-income" },
  { icon: CreditCard, label: "Transactions", page: "transactions" },
  { icon: Users, label: "Referral", page: "referral" },
]

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
  onPageChange: (page: PageType) => void
  currentPage: PageType
}

export default function Sidebar({
  open,
  setOpen,
  onPageChange,
  currentPage,
}: SidebarProps) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate("/login")
  }

  const handleItemClick = (page: string) => {
    navigate(page === "dashboard" ? "/dashboard" : `/dashboard/${page}`)
    setOpen(false)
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
          {/* Header */}
          <div className="p-6 border-b border-blue-100 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-600">Kubera</h1>

            <button
              onClick={() => setOpen(false)}
              className="lg:hidden text-gray-600 hover:text-blue-600"
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleItemClick(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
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

          {/* Logout */}
          <div className="border-t border-blue-100 p-4">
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
