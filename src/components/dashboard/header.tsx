"use client"

import { useAuth } from "../../hooks/use-auth"
import { Menu } from "lucide-react"

interface HeaderProps {
  onMenuClick: () => void
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { user } = useAuth()

  return (
    <header className="border-b border-blue-100 bg-white sticky top-0 z-10">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">

        {/* Left - Menu & Title */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden text-foreground hover:text-blue-600"
          >
            <Menu size={24} />
          </button>

          <div>
  <h2 className="text-2xl font-bold text-foreground">
    Welcome Back{user?.name ? `, ${user.name}` : "!"}
  </h2>
</div>

        </div>

        {/* Right - Membership */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-blue-600">
              Premium Member
            </span>
          </div>
        </div>

      </div>
    </header>
  )
}
