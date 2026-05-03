"use client"

import { Card } from "../../components/ui/card"
import { CheckCircle } from "lucide-react"

export default function TermsAndConditions() {
  const terms = [
    "One Direct referral is mandatory for opening every 2 new levels.",
    "Interest calculations are done on the last day of every month.",
    "You will receive interest on a monthly basis directly into your specified bank account.",
    "Working income payouts will be processed on a weekly basis.",
    "KYC is compulsory for receiving any payouts.",
    "TDS is applicable on all payouts as per government regulations.",
    "We accept payments only through RTGS, NEFT, UPI, DD, Cheque, Debit/Credit Cards & QR Codes.",
    "Cash payments are strictly not accepted.",
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <Card className="p-8 rounded-3xl shadow-lg space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-600">
              Terms & Conditions
            </h1>
            <p className="text-gray-500 mt-2">
              Please read these terms carefully before using our services.
            </p>
          </div>

          {/* Terms List */}
          <div className="space-y-4 mt-6">
            {terms.map((term, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-blue-50 p-4 rounded-xl"
              >
                <CheckCircle className="text-blue-600 mt-1 w-5 h-5" />
                <p className="text-gray-700">{term}</p>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <div className="pt-6 border-t text-sm text-gray-500">
            By continuing to use our platform, you agree to abide by the above
            terms and conditions.
          </div>
        </Card>
      </div>
    </div>
  )
}
