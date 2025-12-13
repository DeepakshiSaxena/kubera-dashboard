import type React from "react"
import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Card } from "../ui/card"
import { depositApi } from "../../lib/api"

interface DepositFormProps {
  onSuccess?: () => void
}

export default function DepositForm({ onSuccess }: DepositFormProps) {
  const [formData, setFormData] = useState({
    amount: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    try {
      await depositApi.create({
        amount: Number.parseFloat(formData.amount),
      })
      setSuccess(true)
      setFormData({ amount: "" })
      onSuccess?.()
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deposit failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-6 border-blue-100">
      <h3 className="text-lg font-bold text-foreground mb-4">Make a Deposit</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Amount</label>
          <Input
            type="number"
            name="amount"
            placeholder="Enter deposit amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="10000"
            step="1000"
          />
          <p className="text-xs text-muted-foreground mt-1">Minimum: $10,000</p>
        </div>

        {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

        {success && (
          <div className="p-3 bg-green-50 text-green-600 rounded-lg text-sm">
            Deposit submitted successfully! Awaiting approval.
          </div>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
        >
          {loading ? "Processing..." : "Confirm Deposit"}
        </Button>
      </form>
    </Card>
  )
}
