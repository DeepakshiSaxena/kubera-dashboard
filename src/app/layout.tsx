// src/layouts/RootLayout.tsx
import type React from "react"
import "./globals.css"

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="font-sans antialiased min-h-screen bg-background text-foreground">
      {children}
    </div>
  )
}
