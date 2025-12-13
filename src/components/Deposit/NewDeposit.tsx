// src/components/Deposit/NewDeposit.tsx

import { ArrowLeft } from 'lucide-react';

export default function NewDeposit() {
  const packages = [
    { inr: "10,000", usd: "120.48", roi: "4%", cap: "upto 2x" },
    { inr: "50,000", usd: "602.41", roi: "5%", cap: "upto 2.5x", active: true },
    { inr: "1,00,000", usd: "1,204.82", roi: "5%", cap: "upto 3x" },
    { inr: "5,00,000+", usd: "6,024.10", roi: "6%", cap: "upto 3x" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Back Button */}
        <a
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium mb-10"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </a>

        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">New Deposit</h1>
          <p className="text-lg text-gray-600 mt-3">Choose your Kubera investment package</p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">

          {packages.map((pkg) => (
            <div
              key={pkg.inr}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 shadow-xl border-4
                ${pkg.active
                  ? "bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-blue-700 ring-8 ring-blue-200 scale-105 z-10"
                  : "bg-white border-gray-200 hover:border-blue-400 hover:shadow-2xl"
                }`}
            >
              {/* Card Content */}
              <div className="p-10 text-center">

                {/* Amount */}
                <div className="mb-6">
                  <div className={`text-2xl font-black leading-tight ${pkg.active ? "text-white" : "text-gray-900"}`}>
                    ${pkg.usd}
                  </div>
                  <div className={`text-lg font-medium mt-2 ${pkg.active ? "text-blue-100" : "text-gray-500"}`}>
                    ₹{pkg.inr}
                  </div>
                </div>

                {/* ROI & Cap */}
                <div className="space-y-4">
                  <div className={`text-3xl font-bold ${pkg.active ? "text-white" : "text-blue-700"}`}>
                    {pkg.roi} ROI
                  </div>
                  <div className={`text-lg ${pkg.active ? "text-blue-100" : "text-gray-600"}`}>
                    {pkg.cap}
                  </div>
                </div>

                {/* Button / Active Badge */}
                <div className="mt-10">
                  {pkg.active ? (
                    <div className="bg-white text-blue-700 font-bold text-xl px-10 py-5 rounded-2xl shadow-lg">
                     ACTIVE
                    </div>
                  ) : (
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl py-5 rounded-2xl transition">
                      Select Package
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Proceed Button */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-2xl px-24 py-6 rounded-full shadow-2xl transition transform hover:scale-105">
            Proceed to Payment
          </button>
        </div>

      </div>
    </div>
  );
}