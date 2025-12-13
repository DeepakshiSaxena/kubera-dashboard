"use client"

import { Card } from "../ui/card"
import { Users, TrendingUp } from "lucide-react"

export default function DirectIncome() {
  const directReferrals = [
    { username: "user123", level: 1, invested: 2000, income: 200, joinDate: "2024-01-15" },
    { username: "john_doe", level: 1, invested: 5000, income: 500, joinDate: "2024-02-10" },
    { username: "jane_smith", level: 1, invested: 1500, income: 150, joinDate: "2024-03-05" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Direct Income</h2>
        <p className="text-muted-foreground mt-2">Earnings from your direct referrals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-blue-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Total Direct Referrals</p>
              <p className="text-3xl font-bold text-blue-600">12</p>
            </div>
            <Users className="text-blue-600" size={24} />
          </div>
        </Card>

        <Card className="p-6 border-blue-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Total Direct Income</p>
              <p className="text-3xl font-bold text-green-600">$8,500</p>
            </div>
            <TrendingUp className="text-green-600" size={24} />
          </div>
        </Card>

        <Card className="p-6 border-blue-100">
          <div>
            <p className="text-sm text-muted-foreground mb-2">This Month</p>
            <p className="text-3xl font-bold text-purple-600">$1,250</p>
          </div>
        </Card>
      </div>

      <Card className="p-6 border-blue-100">
        <h3 className="text-lg font-bold text-foreground mb-4">Your Direct Team</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-blue-100">
                <th className="text-left py-3 px-4 font-bold text-foreground">Username</th>
                <th className="text-left py-3 px-4 font-bold text-foreground">Investment</th>
                <th className="text-left py-3 px-4 font-bold text-foreground">Your Income</th>
                <th className="text-left py-3 px-4 font-bold text-foreground">Joined</th>
              </tr>
            </thead>
            <tbody>
              {directReferrals.map((ref, idx) => (
                <tr key={idx} className="border-b border-blue-50 hover:bg-blue-50">
                  <td className="py-3 px-4 font-medium text-foreground">{ref.username}</td>
                  <td className="py-3 px-4 text-foreground">${ref.invested}</td>
                  <td className="py-3 px-4 font-semibold text-green-600">${ref.income}</td>
                  <td className="py-3 px-4 text-muted-foreground">{ref.joinDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
