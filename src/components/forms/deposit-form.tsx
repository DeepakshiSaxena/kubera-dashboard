"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  X,
  Copy,
  Check,
  Crown,
} from "lucide-react"

// Assume you have this API function
import { depositApi } from "@/lib/api"  // Adjust path as per your project

type SelectedPackage = {
  name: string
  inr: string
  roi: string
  cap: string
  tenure: string
  address: string
}

export default function NewDeposit() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [selectedPkg, setSelectedPkg] = useState<SelectedPackage | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const pkg: SelectedPackage = {
      name: searchParams.get("name") || "Package",
      inr: searchParams.get("inr") || "",
      roi: searchParams.get("roi") || "",
      cap: searchParams.get("cap") || "",
      tenure: searchParams.get("tenure") || "",
      address: searchParams.get("address") || "",
    }

    if (pkg.inr && pkg.address) {
      setSelectedPkg(pkg)
    }
  }, [searchParams])

  const copyAddress = () => {
    if (selectedPkg) {
      navigator.clipboard.writeText(selectedPkg.address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDepositSubmit = async () => {
    if (!selectedPkg) return

    setLoading(true)
    setError("")

    try {
      // Real API call - same as your old working form
      await depositApi.create({
        amount: parseInt(selectedPkg.inr.replace(/,/g, "")), // Convert "1,00,000" → 100000
      })
      setSuccess(true)
      // Auto close after 3 seconds and redirect
      setTimeout(() => {
        setShowModal(false)
        navigate("/dashboard")
      }, 3000)
    } catch (err: any) {
      setError(err?.message || "Deposit submission failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!selectedPkg) {
    return (
      <div className="h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-4 -mt-36">
          No Package Selected
        </h2>
    
        <button
          onClick={() => navigate("/dashboard/packages")}
          className="inline-flex items-center gap-2 text-blue-600 hover:underline"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Packages
        </button>
      </div>
    </div>
    
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-16 px-4">
      <div className="max-w-7xl mx-auto">
      <button
      onClick={() => navigate("/dashboard/packages")}
      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
    >
      <ArrowLeft className="w-5 h-5" />
      Back to Packages
    </button>

        <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-[-50px]">
      Confirm Your <span className="text-blue-600">Deposit</span>
    </h1>

        </div>

        {/* Package Summary Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-100">
          <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-8 px-10 text-center">
            <div className="flex items-center justify-center gap-4">
              <Crown className="w-12 h-12 text-yellow-300" />
              <h2 className="text-5xl font-extrabold tracking-wider">{selectedPkg.name}</h2>
              <Crown className="w-12 h-12 text-yellow-300" />
            </div>
            <p className="mt-3 text-blue-100 text-xl font-semibold">
              {selectedPkg.name === "Starter" && "Your Journey Begins Here"}
              {selectedPkg.name === "Prime" && "Step Up Your Growth"}
              {selectedPkg.name === "Elite" && "Experience Premium Returns"}
              {selectedPkg.name === "Premium" && "Maximum Wealth Acceleration"}
            </p>
          </div>

          <div className="p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="bg-blue-50 rounded-2xl p-6">
                <p className="text-sm text-blue-600 uppercase tracking-wide">Deposit Amount</p>
                <p className="text-2xl font-extrabold text-blue-900 mt-3">₹{selectedPkg.inr}</p>
              </div>
              <div className="bg-green-50 rounded-2xl p-6">
                <p className="text-sm text-green-600 uppercase tracking-wide">Monthly ROI</p>
                <p className="text-4xl font-extrabold text-green-700 mt-3">{selectedPkg.roi}</p>
              </div>
              <div className="bg-purple-50 rounded-2xl p-6">
                <p className="text-sm text-purple-600 uppercase tracking-wide">Capital Growth</p>
                <p className="text-3xl font-bold text-purple-700 mt-3">{selectedPkg.cap}</p>
              </div>
              <div className="bg-amber-50 rounded-2xl p-6">
                <p className="text-sm text-amber-600 uppercase tracking-wide">Tenure</p>
                <p className="text-3xl font-bold text-amber-700 mt-3">{selectedPkg.tenure}</p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => setShowModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-2xl px-24 py-6 rounded-full shadow-2xl transition transform hover:scale-105"
              >
                Proceed to Deposit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Deposit Modal with Real Submit */}
      {showModal && selectedPkg && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 relative">
              <button
                onClick={() => !loading && !success && setShowModal(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white"
                disabled={loading || success}
              >
                <X className="w-6 h-6" />
              </button>
              <h2 className="text-3xl font-extrabold text-center">
                {success ? "Deposit Submitted!" : "Complete Your Deposit"}
              </h2>
            </div>

            <div className="p-8">
              {success ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700 mb-4">
                    Payment Submitted Successfully!
                  </h3>
                  <p className="text-gray-600 mb-2">
                    Your deposit of ₹{selectedPkg.inr} has been recorded.
                  </p>
                  <p className="text-sm text-gray-500">
                    Redirecting to dashboard in 3 seconds...
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col items-center">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${selectedPkg.address}`}
                        alt="QR Code"
                        className="rounded-xl shadow-lg"
                      />
                      <p className="mt-4 text-gray-700 font-medium">Scan with wallet</p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <p className="text-blue-600 font-bold text-sm uppercase tracking-wide mb-2">
                          Deposit Address (BEP20)
                        </p>
                        <div className="bg-gray-100 p-4 rounded-xl flex items-center justify-between gap-3">
                          <code className="font-mono text-xs break-all text-gray-800">
                            {selectedPkg.address}
                          </code>
                          <button
                            onClick={copyAddress}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg flex items-center gap-2"
                          >
                            {copied ? "Copied!" : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                        <p className="font-bold text-red-800 text-sm mb-1">⚠️ Warning</p>
                        <ul className="text-red-700 text-xs space-y-1">
                          <li>• Wrong network = <strong>permanent loss</strong></li>
                          <li>• Use personal wallet only</li>
                        </ul>
                      </div>

                      {error && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                          {error}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 border-t pt-6">
                    <button
                      onClick={handleDepositSubmit}
                      disabled={loading}
                      className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-xl shadow-lg transition disabled:cursor-not-allowed"
                    >
                      {loading ? "Submitting Deposit..." : "I've Sent the Deposit"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}