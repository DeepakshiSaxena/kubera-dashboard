"use client"

import { Card } from "../ui/card"
import { Button } from "../ui/button"

const packages = [
  {
    name: "Starter",
    loan: "₹10,000",
    subtitle: "As Loan",
    interest: "4%",
    multiplier: "Upto 2X",
    tenure: "(50 Months)",
  },
  {
    name: "Prime",
    loan: "₹50,000",
    subtitle: "As Loan",
    interest: "5%",
    multiplier: "Upto 2.5X",
    tenure: "(50 Months)",
  },
  {
    name: "Elite",
    loan: "₹1,00,000",
    subtitle: "As Loan",
    interest: "5%",
    multiplier: "Upto 3X",
    tenure: "(60 Months)",
    popular: true,
  },
  {
    name: "Premium",
    loan: "₹5,00,000+",
    subtitle: "As Loan",
    interest: "6%",
    multiplier: "Upto 3X",
    tenure: "(50 Months)",
  },
]

export default function PackagesSection() {
  return (
    <div className="py-12 bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-3xl font-bold mb-4">
            Financing Packages
          </h2>
          <p className="text-xl text-muted-foreground">
            Choose the loan package that suits your financial needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`relative bg-gradient-to-b from-blue-600 to-blue-800 text-white border-none shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-2 ${
                pkg.popular
                  ? "ring-4 ring-blue-500 ring-offset-4 ring-offset-background scale-105"
                  : ""
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-blue-900 px-6 py-2 rounded-full text-sm font-bold shadow-lg z-10">
                  Most Popular
                </div>
              )}

              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-6">{pkg.name}</h3>

                {/* Loan Amount */}
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-8">
                  <p className="font-extrabold flex justify-center items-start gap-1">
                    <span className="text-2xl mt-1">₹</span>
                    <span className="text-4xl">
                      {pkg.loan.replace("₹", "")}
                    </span>
                  </p>
                  <p className="text-sm opacity-90">{pkg.subtitle}</p>
                </div>

                <div className="space-y-6 text-lg">
                  <div>
                    <p className="text-sm opacity-80">Monthly Interest</p>
                    <p className="text-4xl font-bold">{pkg.interest}</p>
                  </div>

                  <div>
                    <p className="text-2xl font-semibold text-yellow-300">
                      {pkg.multiplier}
                    </p>
                    <p className="text-sm opacity-80">{pkg.tenure}</p>
                  </div>
                </div>

                <Button className="w-full mt-10 bg-white text-blue-700 hover:bg-gray-100 font-bold text-lg py-6 transition-colors">
                  Select {pkg.name}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
