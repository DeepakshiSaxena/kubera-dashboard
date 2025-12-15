"use client"

import { useState } from "react"
import { Card } from "../ui/card"
import { Button } from "../ui/button"
import { depositApi } from "../../lib/api"

type PackageType = {
  id: number
  amount: number
  roi: string
  cap: string
}

const PACKAGES: PackageType[] = [
  { id: 1, amount: 10000, roi: "4%", cap: "2x" },
  { id: 2, amount: 50000, roi: "5%", cap: "2.5x" },
  { id: 3, amount: 100000, roi: "5%", cap: "3x" },
  { id: 4, amount: 500000, roi: "6%", cap: "3x" },
]

export default function DepositForm() {
  const [selectedPackage, setSelectedPackage] =
    useState<PackageType | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handleDeposit = async () => {
    if (!selectedPackage) return

    setLoading(true)
    setError("")

    try {
      await depositApi.create({
        amount: selectedPackage.amount,
      })

      setSelectedPackage(null)
      setShowSuccessModal(true)
    } catch (err: any) {
      setError(err?.message || "Deposit failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Main Card */}
      <Card className="bg-white border border-indigo-100 rounded-2xl p-6">
        {/* Header */}
        <div className="text-lg font-semibold mb-6 flex items-center gap-2">
          <span className="text-2xl">💰</span>
          New Deposit
        </div>

        {/* Packages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {PACKAGES.map((pkg) => {
            const active = selectedPackage?.id === pkg.id

            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg)}
                className={`cursor-pointer rounded-xl p-5 text-center border-2 transition-all
                  ${
                    active
                      ? "border-emerald-500 bg-emerald-50 scale-[1.02]"
                      : "border-slate-300 bg-slate-50 hover:border-blue-500 hover:bg-blue-50"
                  }`}
              >
                <div className="text-3xl font-bold mb-3 bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">
                  ₹{pkg.amount.toLocaleString()}
                </div>

                <div className="text-sm text-emerald-600 mb-1">
                  ROI: {pkg.roi}
                </div>

                <div className="text-xs text-slate-500 mb-4">
                  Max Cap: {pkg.cap}
                </div>

                <Button
                  type="button"
                  className={`w-full font-semibold ${
                    active
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {active ? "Selected" : "Choose Package"}
                </Button>
              </div>
            )
          })}
        </div>

        {/* Confirm Section */}
        {selectedPackage && (
          <Card className="p-5 border-blue-100 bg-blue-50/50">
            <h4 className="font-semibold mb-2">Confirm Deposit</h4>

            <p className="text-sm text-slate-600 mb-4">
              You are depositing{" "}
              <span className="font-bold text-slate-900">
                ₹{selectedPackage.amount.toLocaleString()}
              </span>
            </p>

            {error && (
              <div className="p-3 mb-3 bg-red-50 text-red-600 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={handleDeposit}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
            >
              {loading ? "Processing..." : "Confirm Deposit"}
            </Button>
          </Card>
        )}
      </Card>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md text-center animate-in zoom-in">
            <div className="text-4xl mb-3">✅</div>

            <h3 className="text-lg font-semibold mb-2">
              Deposit Submitted Successfully
            </h3>

            <p className="text-sm text-slate-600 mb-6">
              Your deposit request has been submitted and is awaiting admin
              approval.
            </p>

            <Button
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-emerald-600 hover:bg-emerald-700"
            >
              OK
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
