"use client"

import { useAuth } from "../../hooks/use-auth"
import { Button } from "../ui/button"
import { Menu, Bell, Settings } from "lucide-react"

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
          <button onClick={onMenuClick} className="lg:hidden text-foreground hover:text-blue-600">
            <Menu size={24} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Welcome Back!</h2>
            <p className="text-sm text-muted-foreground">{user?.fullName}</p>
          </div>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-blue-600">Premium Member</span>
          </div>

          <Button variant="ghost" size="icon" className="text-foreground hover:bg-blue-50">
            <Bell size={20} />
          </Button>

          <Button variant="ghost" size="icon" className="text-foreground hover:bg-blue-50">
            <Settings size={20} />
          </Button>

          {/* Profile Avatar */}
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  )
}
