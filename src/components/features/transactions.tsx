"use client"

import { Card } from "../ui/card"
import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

const transactions = [
  { id: 1, type: "deposit", amount: 5000, status: "completed", date: "2024-03-15" },
  { id: 2, type: "withdrawal", amount: 2000, status: "completed", date: "2024-03-14" },
  { id: 3, type: "deposit", amount: 1000, status: "pending", date: "2024-03-13" },
  { id: 4, type: "income", amount: 350, status: "completed", date: "2024-03-12" },
  { id: 5, type: "withdrawal", amount: 500, status: "completed", date: "2024-03-11" },
]

export default function Transactions() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">
          Transactions
        </h2>
        <p className="text-muted-foreground mt-2">
          Complete history of all your transactions
        </p>
      </div>

      <Card className="p-6 border-blue-100">
        <h3 className="text-lg font-bold text-foreground mb-4">
          Recent Transactions
        </h3>
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`p-2 rounded-full ${
                    tx.type === "deposit" || tx.type === "income"
                      ? "bg-green-100"
                      : "bg-red-100"
                  }`}
                >
                  {tx.type === "deposit" || tx.type === "income" ? (
                    <ArrowDownLeft className="text-green-600" size={20} />
                  ) : (
                    <ArrowUpRight className="text-red-600" size={20} />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-foreground capitalize">
                    {tx.type}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {tx.date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p
                  className={`font-bold text-lg ${
                    tx.type === "deposit" || tx.type === "income"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {tx.type === "deposit" || tx.type === "income" ? "+" : "-"}₹{tx.amount}
                </p>
                <p
                  className={`text-xs font-semibold ${
                    tx.status === "completed"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {tx.status.toUpperCase()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
