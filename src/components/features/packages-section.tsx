"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"

const packages = [
  {
    id: "starter",
    name: "Starter",
    inr: "10,000",
    usd: "120.48",
    roi: "4%",
    cap: "Upto 2x",
    tenure: "50 Months",
    address: "0xAAA111111111111111111111111111111111",
  },
  {
    id: "prime",
    name: "Prime",
    inr: "50,000",
    usd: "602.41",
    roi: "5%",
    cap: "Upto 2.5x",
    tenure: "50 Months",
    address: "0xBBB222222222222222222222222222222222",
  },
  {
    id: "elite",
    name: "Elite",
    inr: "1,00,000",
    usd: "1,204.82",
    roi: "5%",
    cap: "Upto 3x",
    tenure: "60 Months",
    address: "0xCCC333333333333333333333333333333333",
    active: true,
  },
  {
    id: "premium",
    name: "Premium",
    inr: "5,00,000+",
    usd: "6,024.10+",
    roi: "6%",
    cap: "Upto 3x",
    tenure: "50 Months",
    address: "0xDDD444444444444444444444444444444444",
  },
]

export default function PackagesSection() {
  const navigate = useNavigate()

  const handleSelect = (pkg: typeof packages[0]) => {
    const params = new URLSearchParams({
      name: pkg.name,                    // ← Added: Send package name
      inr: pkg.inr,
      usd: pkg.usd,
      roi: pkg.roi,
      cap: pkg.cap,
      tenure: pkg.tenure,
      address: pkg.address,
    })

    navigate(`/dashboard/new-deposit?${params.toString()}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 mt-[-50px]">
            Choose Your Investment Package
          </h1>
          <p className="text-xl text-blue-700 max-w-3xl mx-auto">
            Select the perfect Kubera plan to grow your wealth with high returns
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative">
          {packages.map((pkg) => (
            <div key={pkg.id} className="relative">
              {/* Flashing Most Popular Badge - Outside Card */}
              {pkg.active && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-yellow-400 to-amber-500 text-blue-900 px-8 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 text-sm whitespace-nowrap">
                    <CheckCircle className="w-5 h-5" />
                    MOST POPULAR
                  </div>
                  <div className="absolute inset-0 bg-yellow-300 rounded-full blur-xl opacity-60 animate-pulse" />
                </div>
              )}

              {/* Package Card */}
              <Card
                className={`relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 cursor-pointer border border-blue-100 bg-white pt-8
                  ${pkg.active ? "ring-4 ring-blue-400 ring-offset-8 ring-offset-transparent scale-105" : ""}`}
                onClick={() => handleSelect(pkg)}
              >
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-blue-900 mb-6">{pkg.name}</h3>
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-6 mb-8 shadow-inner">
                    <p className="text-2xl font-extrabold">₹{pkg.inr}</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className="text-sm text-blue-600 uppercase tracking-wider">Monthly ROI</p>
                      <p className="text-4xl font-extrabold text-blue-800">{pkg.roi}</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-700">{pkg.cap}</p>
                      <p className="text-sm text-blue-600">{pkg.tenure}</p>
                    </div>
                  </div>

                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleSelect(pkg)
                    }}
                    className="w-full mt-10 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-6 rounded-xl shadow-lg"
                  >
                    Select {pkg.name}
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}