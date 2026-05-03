"use client"

import { useAuth } from "../../hooks/use-auth"
import { Menu } from "lucide-react"
import type { PageType } from "@/App"

interface HeaderProps {
  onMenuClick: () => void
  onPageChange?: (page: PageType) => void
}


export default function Header({ onMenuClick, onPageChange }: HeaderProps) {
  const { user } = useAuth()

  const handleProfileClick = () => {
    onPageChange?.("profile")
  }

  const getInitials = (name?: string) => {
    if (!name) return "U"
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <header className="border-b border-blue-100 bg-white sticky top-0 z-10">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">

        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden text-foreground hover:text-blue-600"
          >
            <Menu size={24} />
          </button>

          <h2 className="text-2xl font-bold text-foreground">
            Welcome Back{user?.name ? `, ${user.name}` : "!"}
          </h2>
        </div>

        {/* Right - Profile (NO capsule) */}
        <button
          onClick={handleProfileClick}
          className="flex items-center gap-3 hover:bg-blue-50 px-3 py-2 rounded-lg transition"
        >
          {/* Blue Circle */}
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">
              {getInitials(user?.name)}
            </span>
          </div>

          {/* Name */}
          <div className="text-left">
            <p className="text-foreground font-semibold leading-tight">
              {user?.name || "User Name"}
            </p>
            <p className="text-sm text-muted-foreground">
              Premium Member
            </p>
          </div>
        </button>

      </div>
    </header>
  )
}
