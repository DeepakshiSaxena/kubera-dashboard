"use client"

import { useNavigate } from "react-router-dom"
import { useAuth } from "../../hooks/use-auth"
import { Button } from "../ui/button"
import Logo from "../../assets/images/kubera-heading.png"

import {
  LayoutDashboard,
  IndianRupee,
  Package,
  TrendingUp,
  Coins,
  User,
  GitBranch,
  DollarSign,
  Users,
  CreditCard,
  Repeat,
  Share2,
  Network,
  X,
  LogOut,
} from "lucide-react"

// PageType from App.tsx
import type { PageType } from "@/App"

const sidebarItems: { icon: any; label: string; page: PageType }[] = [
  { icon: LayoutDashboard, label: "Dashboard", page: "dashboard" },

  { icon: IndianRupee, label: "New Deposit", page: "new-deposit" },

  { icon: Package, label: "Packages", page: "packages" },

  { icon: TrendingUp, label: "ROI Tracker", page: "roi" },

  { icon: Coins, label: "Profit Sharing", page: "profit-sharing" },

  { icon: User, label: "Direct Income", page: "direct-income" },

  { icon: GitBranch, label: "Harmony Income", page: "harmony-income" },

  { icon: DollarSign, label: "Ecosystem Income", page: "ecosystem-income" },

  { icon: Users, label: "Salary Income", page: "salary-income" },

  { icon: CreditCard, label: "Transactions", page: "transactions" },

  { icon: Repeat, label: "Direct RI", page: "direct-recurring-income" },

  { icon: Share2, label: "Referral", page: "referral" },

  { icon: Network, label: "Genealogy Tree", page: "genealogy-tree" },
]

const bottomItems: { icon: any; label: string; page: PageType }[] = [
  { icon: User, label: "Profile", page: "profile" },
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

  const handleNavigate = (page: PageType) => {
    onPageChange(page)
    setOpen(false)
  }

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:relative z-30 h-screen w-64 bg-white border-r border-blue-100 transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-blue-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">KB</span>
              </div>
              <div>
                <img src={Logo} alt="Kubera Group" className="h-6 w-auto" />
                <p className="text-blue-500 text-xs">Premium Real Estate</p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="lg:hidden text-gray-600 hover:text-blue-600"
            >
              <X size={22} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavigate(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                ${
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

          {/* Bottom */}
          <div className="border-t border-blue-100 p-4 space-y-2">
            {bottomItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavigate(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                ${
                  currentPage === item.page
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}

            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full justify-start gap-3 border-red-200 text-red-600 hover:bg-red-50"
            >
              <LogOut size={20} />
              Logout
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
