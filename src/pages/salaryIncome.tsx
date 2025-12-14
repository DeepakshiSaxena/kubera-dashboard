import React from "react"
import { BadgePercent, Award } from "lucide-react"

const salaryData = [
  { title: "Super Star", amount: "₹10,000", duration: "3 Months" },
  { title: "Silver Rank", amount: "₹20,000", duration: "6 Months" },
  { title: "Gold Rank", amount: "₹50,000", duration: "6 Months" },
  { title: "Platinum Rank", amount: "₹1,00,000", duration: "6 Months" },
  { title: "Ruby Rank", amount: "₹2,00,000", duration: "12 Months" },
  { title: "Diamond", amount: "₹5,00,000", duration: "12 Months" },
  { title: "Blue Diamond", amount: "₹10,00,000", duration: "12 Months" },
  { title: "Kohinoor", amount: "₹50,00,000", duration: "12 Months" },
]

export default function SalaryIncomePage() {
  return (
    <div className="p-6">
      
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Salary Income</h1>
          <p className="text-gray-500 text-sm">
            Rank based salary rewards for active members
          </p>
        </div>

        <div className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow">
          <BadgePercent className="w-5 h-5" />
          <span className="font-semibold">Earnings Plan</span>
        </div>
      </div>

      {/* Salary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {salaryData.map((item, index) => (
          <div
            key={index}
            className="glass-card bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-xl transition-all"
          >
            {/* Icon */}
            <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Award className="w-6 h-6" />
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold text-gray-900">
              {item.title}
            </h2>

            {/* Amount */}
            <p className="text-2xl font-bold text-blue-600 mt-2">
              {item.amount}
            </p>

            {/* Duration */}
            <p className="text-sm text-gray-500 mt-1">
              Valid for {item.duration}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
