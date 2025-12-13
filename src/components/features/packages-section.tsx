"use client"

import { Card } from "../ui/card"
import { Button } from "../ui/button"
import { Check } from "lucide-react"

const packages = [
  {
    name: "Starter",
    price: 500,
    duration: "3 months",
    roi: "10%",
    features: ["Basic Support", "Daily Updates", "Standard ROI"],
  },
  {
    name: "Professional",
    price: 2000,
    duration: "6 months",
    roi: "15%",
    features: ["Priority Support", "Real-time Updates", "Enhanced ROI", "Direct Referral"],
    popular: true,
  },
  {
    name: "Premium",
    price: 5000,
    duration: "12 months",
    roi: "20%",
    features: ["24/7 Support", "Premium Updates", "Max ROI", "VIP Access", "Exclusive Events"],
  },
]

export default function PackagesSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Investment Packages</h2>
        <p className="text-muted-foreground mt-2">Choose the perfect package for your investment goals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <Card
            key={pkg.name}
            className={`p-6 border-blue-100 transition-all ${
              pkg.popular ? "ring-2 ring-blue-600 shadow-lg scale-105" : "hover:shadow-lg"
            }`}
          >
            {pkg.popular && (
              <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">
                Most Popular
              </div>
            )}

            <h3 className="text-2xl font-bold text-foreground mb-2">{pkg.name}</h3>
            <div className="mb-6">
              <p className="text-4xl font-bold text-blue-600">${pkg.price}</p>
              <p className="text-sm text-muted-foreground">{pkg.duration}</p>
              <p className="text-lg font-semibold text-green-600 mt-2">ROI: {pkg.roi}</p>
            </div>

            <ul className="space-y-3 mb-6">
              {pkg.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-foreground">
                  <Check size={18} className="text-green-600" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              {pkg.popular ? "Get Started" : "Select Package"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
