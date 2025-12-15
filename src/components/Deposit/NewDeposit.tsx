"use client"

// src/components/Deposit/NewDeposit.tsx

import { ArrowLeft, CheckCircle } from "lucide-react"

export default function NewDeposit() {
  const packages = [
    { inr: "10,000", usd: "120.48", roi: "4%", cap: "Upto 2x" },
    { inr: "50,000", usd: "602.41", roi: "5%", cap: "Upto 2.5x", active: true },
    { inr: "1,00,000", usd: "1,204.82", roi: "5%", cap: "Upto 3x" },
    { inr: "5,00,000+", usd: "6,024.10", roi: "6%", cap: "Upto 3x" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-6 py-14">
        {/* Back Button */}
        <a
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-12"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </a>

        {/* Title */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900">
            New <span className="text-blue-600">Deposit</span>
          </h1>
          <p className="text-lg text-blue-700 mt-4">
            Choose your Kubera investment package
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.inr}
              className={`relative rounded-3xl p-8 border transition-all duration-300
                ${
                  pkg.active
                    ? "bg-blue-600 text-white border-blue-600 shadow-2xl scale-105 ring-8 ring-blue-200"
                    : "bg-white border-blue-100 shadow-lg hover:shadow-xl hover:border-blue-300"
                }`}
            >
              {/* Active Badge */}
              {pkg.active && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-blue-600 px-6 py-2 rounded-full font-bold text-sm shadow-md flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  ACTIVE PLAN
                </div>
              )}

              {/* Amount */}
              <div className="text-center mt-6">
                <p
                  className={`text-3xl font-extrabold ${
                    pkg.active ? "text-white" : "text-blue-900"
                  }`}
                >
                  ${pkg.usd}
                </p>
                <p
                  className={`text-lg mt-2 ${
                    pkg.active ? "text-blue-100" : "text-blue-600"
                  }`}
                >
                  ₹{pkg.inr}
                </p>
              </div>

              {/* ROI & Cap */}
              <div className="text-center mt-8 space-y-4">
                <p
                  className={`text-4xl font-extrabold ${
                    pkg.active ? "text-white" : "text-blue-700"
                  }`}
                >
                  {pkg.roi}
                </p>
                <p
                  className={`text-base ${
                    pkg.active ? "text-blue-100" : "text-blue-600"
                  }`}
                >
                  Return on Investment
                </p>

                <p
                  className={`text-lg font-medium ${
                    pkg.active ? "text-blue-100" : "text-blue-700"
                  }`}
                >
                  {pkg.cap}
                </p>
              </div>

              {/* Button */}
              <div className="mt-10">
                {pkg.active ? (
                  <div className="bg-white text-blue-700 font-bold text-lg py-4 rounded-2xl shadow text-center">
                    Selected
                  </div>
                ) : (
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-4 rounded-2xl transition">
                    Select Package
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Proceed Button */}
        <div className="text-center mt-20">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-2xl px-24 py-6 rounded-full shadow-2xl transition transform hover:scale-105">
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  )
}
