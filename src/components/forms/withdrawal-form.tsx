"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"

interface WithdrawalFormProps {
  availableBalance: number
  onSuccess?: () => void
}

export default function WithdrawalForm({ availableBalance, onSuccess }: WithdrawalFormProps) {
  const [formData, setFormData] = useState({
    amount: "",
    bankAccount: "",
    accountHolder: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (Number(formData.amount) > availableBalance) {
      setError("Amount exceeds available balance")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "withdrawal", ...formData }),
      })

      if (!response.ok) {
        throw new Error("Withdrawal failed")
      }

      setFormData({ amount: "", bankAccount: "", accountHolder: "" })
      onSuccess?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Withdrawal failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-6 border-blue-100">
      <h3 className="text-lg font-bold text-foreground mb-4">Request Withdrawal</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Available Balance</label>
          <p className="text-2xl font-bold text-green-600">${availableBalance.toFixed(2)}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Withdrawal Amount</label>
          <Input
            type="number"
            name="amount"
            placeholder="Enter amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="100"
            max={availableBalance}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Bank Account Number</label>
          <Input
            type="text"
            name="bankAccount"
            placeholder="Your bank account"
            value={formData.bankAccount}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Account Holder Name</label>
          <Input
            type="text"
            name="accountHolder"
            placeholder="Account holder name"
            value={formData.accountHolder}
            onChange={handleChange}
            required
          />
        </div>

        {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
        >
          {loading ? "Processing..." : "Request Withdrawal"}
        </Button>
      </form>
    </Card>
  )
}
