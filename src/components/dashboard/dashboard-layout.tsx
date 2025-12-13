"use client"

import { useState } from "react"
import Sidebar from "./sidebar"
import Header from "./header"
import DashboardHome from "./dashboard-home"

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState("dashboard")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} onPageChange={setCurrentPage} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-4 md:p-8 bg-gradient-to-br from-blue-50 to-white">
          <DashboardHome currentPage={currentPage} />
        </main>
      </div>
    </div>
  )
}
