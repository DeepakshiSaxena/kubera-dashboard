// src/components/DashboardContent.tsx
import { useState } from "react";
import { Copy, Sparkles, Crown, Users, Share2, Link } from "lucide-react";

const defaultConfig = {
  user_name: "Raj Kumar",
  user_id: "KUB2024001",
  current_package: 50000,
  wallet_balance: 25430,
  total_earnings: 145230,
  referral_link: "https://kubera.app/ref/KUB2024001",
  referral_code: "GURUJI_TBC",
};

function toUSD(amount: number) {
  return `$${(amount / 83).toFixed(2)}`;
}

export default function DashboardContent() {
  const [config] = useState(defaultConfig);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const referralLink = config.referral_link;
  const referralCode = config.referral_code || "GURUJI_TBC";
  

// UNIVERSAL COPY FUNCTION
const handleCopy = async (text: string, field: string) => {
  await navigator.clipboard.writeText(text);
  setCopiedField(field);

  setTimeout(() => setCopiedField(null), 1500);
};


// SHARE FUNCTION
const handleShare = async () => {
  if (navigator.share) {
    await navigator.share({
      title: "Join Me!",
      text: "Use my referral link to sign up",
      url: config.referral_link,
    });
  }
};

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-gray-900">
      <div className="max-w-7xl mx-auto p-6 pt-10">
        {/* Top Dashboard Header */}
<div className="w-full flex items-center justify-between bg-white shadow-sm px-6 py-4 rounded-xl mb-6 mt-[-20px]">

{/* Left Side — Title */}
<h1 className="text-2xl font-semibold text-gray-800">
  Dashboard
</h1>

{/* Right Side — Profile + Premium Badge */}
<div className="flex items-center gap-3">

  {/* Premium Member Badge */}
  <span className="text-sm font-medium text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full">
    ⭐ Premium Member
  </span>

  {/* Profile Icon */}
  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
    <img 
      src="/src/assets/images/profile.png" 
      alt="profile" 
      className="w-10 h-10 rounded-full object-cover"
    />
  </div>

</div>
</div>
        {/* ================= TOP STATS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[ 
            { label: "CURRENT PACKAGE", value: toUSD(config.current_package) },
            { label: "WALLET BALANCE", value: toUSD(config.wallet_balance) },
            { label: "TOTAL EARNINGS", value: toUSD(config.total_earnings) }
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-sm"
            >
              <p className="text-blue-700 text-xs font-semibold tracking-wide">
                {item.label}
              </p>
              <p className="text-3xl md:text-4xl font-extrabold text-blue-900 mt-3">
                {item.value}
              </p>
            </div>
          ))}
        </div>

  {/* ================= REFERRAL LINK ================= */}
<div className="rounded-2xl p-6 mb-10 shadow-sm border border-gray-200 bg-white">

{/* Title Row */}
<div className="flex justify-between items-center">

  {/* Left Title */}
  <div>
    <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
      <Link className="w-6 h-6 text-blue-600" />
      Your Referral Link
    </h3>
    <p className="text-gray-600 text-sm mt-1">Share this link to earn rewards</p>
  </div>

  {/* Referral Code Right Side */}
  <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-xl text-sm font-semibold">
    CODE: {referralCode}

    {copiedField === "code" ? (
      <span className="text-green-700 text-xs font-bold">Copied!</span>
    ) : (
      <Copy
        className="w-4 h-4 cursor-pointer hover:text-blue-900"
        onClick={() => handleCopy(referralCode, "code")}
      />
    )}
  </div>

</div>

{/* Link Box */}
<div className="mt-6 flex gap-4 items-center">

  {/* Referral Link Box */}
  <div className="flex-1 relative">
    <code className="w-full block bg-gray-100 px-4 py-4 rounded-xl text-blue-900 text-sm border border-gray-300">
      {referralLink}
    </code>

    {copiedField === "link" ? (
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-700 text-xs font-bold">
        Copied!
      </span>
    ) : (
      <Copy
        className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-blue-700 hover:text-blue-900"
        onClick={() => handleCopy(referralLink, "link")}
      />
    )}
  </div>

  {/* Share Button */}
  <button
    onClick={handleShare}
    className="px-6 py-4 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-2 shadow"
  >
    <Share2 className="w-5 h-5" />
    SHARE
  </button>

</div>
</div>

        {/* ================ MAIN GRID ================ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* ================= INVESTMENT PACKAGES ================= */}
          <div className="xl:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
              <Crown className="w-6 h-6 text-blue-600" /> Investment Packages
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { amount: 10000, roi: "4%", cap: "2x", active: false },
                { amount: 50000, roi: "5%", cap: "2.5x", active: true },
                { amount: 100000, roi: "5%", cap: "3x", active: false },
                { amount: 500000, roi: "6%", cap: "3x", active: false },
              ].map((pkg) => (
                <div
                  key={pkg.amount}
                  className={`rounded-2xl p-5 text-center border transition ${
                    pkg.active
                      ? "bg-blue-50 border-blue-500 shadow-md"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <p className="text-2xl font-bold text-blue-900">
                    {toUSD(pkg.amount)}
                  </p>
                  <p className="text-blue-600 mt-2 text-sm">ROI: {pkg.roi}</p>
                  <p className="text-gray-500 text-xs">Max Cap: {pkg.cap}</p>

                  <button
                    className={`mt-4 w-full py-2 rounded-xl text-sm font-semibold ${
                      pkg.active
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {pkg.active ? "Active" : "Upgrade"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* ================= LOAN REPAYMENT ================= */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-blue-900 mb-5">Loan Repayment Income</h3>

            <div className="grid grid-cols-2 gap-4 mb-5">
              {[
                { label: "Daily ROI", amount: 2500 },
                { label: "Weekly ROI", amount: 17500 },
                { label: "Total Received", amount: 75000, green: true },
                { label: "Remaining", amount: 50000, red: true },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-blue-50 rounded-xl p-4 text-center border border-gray-200"
                >
                  <p className="text-xs text-gray-600">{item.label}</p>
                  <p
                    className={`text-2xl font-bold mt-1 ${
                      item.green
                        ? "text-green-700"
                        : item.red
                        ? "text-red-600"
                        : "text-blue-900"
                    }`}
                  >
                    {toUSD(item.amount)}
                  </p>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Progress</span>
                <span className="text-blue-700 font-bold">60%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-600 h-3 rounded-full" style={{ width: "60%" }}></div>
              </div>
            </div>
          </div>

          {/* ================= DAILY CAP ================= */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-blue-900 mb-5">Daily Income Cap</h3>

            <p className="text-3xl font-bold text-blue-900 text-center">
              {toUSD(5000)}
            </p>
            <p className="text-center text-blue-500 text-sm mt-1">Daily Limit</p>

            <div className="mt-6 text-center space-y-2">
              <p className="text-xl text-blue-700">Earned: {toUSD(3200)}</p>
              <p className="text-lg text-red-500">Remaining: {toUSD(1800)}</p>
            </div>

            <div className="mt-5 w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-500 h-4 rounded-full"
                style={{ width: "64%" }}
              ></div>
            </div>
          </div>

          {/* ================= DIRECT REFERRAL ================= */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-blue-900 mb-5 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" /> Direct Referral Summary
            </h3>

            <div className="grid grid-cols-3 gap-4 mb-6 text-center">
              <div>
                <p className="text-3xl font-bold text-blue-900">24</p>
                <p className="text-gray-500 text-xs mt-1">Total</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">13</p>
                <p className="text-gray-500 text-xs mt-1">Odd</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-pink-500">11</p>
                <p className="text-gray-500 text-xs mt-1">Even</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Odd Direct (5%)</span>
                <span className="text-green-700 font-bold">{toUSD(32500)}</span>
              </div>

              <div className="flex justify-between">
                <span>Even Direct (0.5%)</span>
                <span className="text-green-700 font-bold">{toUSD(5500)}</span>
              </div>
            </div>
          </div>

          {/* ================= PROFIT SHARING ================= */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-blue-900 mb-4">Profit Sharing Levels</h3>

            <div className="space-y-3">
              {[
                { lvl: "Level 1", per: "10%", req: "1 Direct", active: true },
                { lvl: "Level 2", per: "7%", req: "2 Directs", active: true },
                { lvl: "Level 3", per: "5%", req: "3 Directs", active: true },
                { lvl: "Level 4", per: "5%", req: "4 Directs", active: false },
                { lvl: "Level 5", per: "4%", req: "5 Directs", active: false },
              ].map((item) => (
                <div
                  key={item.lvl}
                  className={`p-4 rounded-xl flex justify-between items-center border ${
                    item.active ? "bg-blue-50 border-blue-400" : "bg-gray-100"
                  }`}
                >
                  <div>
                    <span className="font-bold text-blue-900">{item.lvl}</span>
                    <span className="text-blue-700 ml-2">{item.per}</span>
                    <p className="text-gray-500 text-xs">{item.req}</p>
                  </div>

                  <span
                    className={`px-4 py-1 rounded-full text-xs font-semibold ${
                      item.active
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-300 text-gray-700"
                    }`}
                  >
                    {item.active ? "Active" : "Locked"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ================= HARMONY INCOME ================= */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-blue-900 mb-4">Harmony Income</h3>
            <p className="text-gray-500 text-xs mb-4">
              Match = 20% ROI | No Match = 10% ROI
            </p>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-green-100 border border-green-300">
                <p className="text-blue-900 text-sm">
                  Odd: User123 ({toUSD(50000)}) → Even: User456 ({toUSD(50000)})
                </p>
                <p className="text-green-700 font-bold mt-2 text-sm">20% ROI</p>
              </div>

              <div className="p-4 rounded-xl bg-red-100 border border-red-300">
                <p className="text-blue-900 text-sm">
                  Odd: User789 ({toUSD(10000)}) → Even: User321 ({toUSD(50000)})
                </p>
                <p className="text-red-600 font-bold mt-2 text-sm">10% ROI</p>
              </div>
            </div>
          </div>

          {/* ================= ECOSYSTEM INCOME ================= */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-blue-900 mb-4">Ecosystem Income</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-center">
                <p className="text-3xl font-bold text-blue-700">3%</p>
                <p className="text-gray-500 text-xs mt-1">Rank Share</p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
                <p className="text-3xl font-bold text-green-700">
                  {toUSD(12450)}
                </p>
                <p className="text-gray-500 text-xs mt-1">Total Received</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
