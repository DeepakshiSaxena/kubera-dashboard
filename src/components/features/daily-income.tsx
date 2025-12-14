import type { FC } from "react"
import { IndianRupee, Users } from "lucide-react"

const SalaryIncome: FC = () => {
  const salaryIncomeData = [
    { rank: "Super Star", amount: 10000, duration: "3 Months" },
    { rank: "Ruby Rank", amount: 200000, duration: "12 Months" },
    { rank: "Silver Rank", amount: 20000, duration: "6 Months" },
    { rank: "Diamond", amount: 500000, duration: "12 Months" },
    { rank: "Gold Rank", amount: 50000, duration: "6 Months" },
    { rank: "Blue Diamond", amount: 1000000, duration: "12 Months" },
    { rank: "Platinum Rank", amount: 100000, duration: "6 Months" },
    { rank: "Kohinoor", amount: 5000000, duration: "12 Months" },
  ]

  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      
      {/* Title */}
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <Users className="w-5 h-5 text-indigo-600" />
        Direct Referral Summary
      </div>

      {/* Stats */}
      <div className="stats-grid grid grid-cols-2 gap-3 mt-4">
        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">
            Total Directs
          </div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">
            24
          </div>
        </div>

        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">
            Odd Directs
          </div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">
            13
          </div>
        </div>

        <div className="stat-item col-span-2 bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">
            Even Directs
          </div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">
            11
          </div>
        </div>
      </div>

      {/* Income Table */}
      <table className="income-table w-full mt-4 border-collapse">
        <thead>
          <tr>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">
              Type
            </th>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">
              Commission
            </th>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">
              Total Earned
            </th>
          </tr>
        </thead>

        <tbody>
          <tr className="hover:bg-slate-50">
            <td className="p-3 text-sm">Odd Direct (5%)</td>
            <td className="p-3 text-sm">Instant</td>
            <td className="p-3 text-sm font-semibold text-emerald-500 flex items-center gap-1">
              <IndianRupee className="w-4 h-4" /> 32,500
            </td>
          </tr>

          <tr className="hover:bg-slate-50">
            <td className="p-3 text-sm">Even Direct (0.5%)</td>
            <td className="p-3 text-sm">104 Weeks</td>
            <td className="p-3 text-sm font-semibold text-emerald-500 flex items-center gap-1">
              <IndianRupee className="w-4 h-4" /> 5,500
            </td>
          </tr>
        </tbody>
      </table>

      {/* Salary Income Section */}
      <div className="salary-income mt-6">
        <h3 className="text-lg font-semibold mb-4">Salary Income</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {salaryIncomeData.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50 p-4 rounded-lg border border-indigo-100 text-center hover:shadow-md transition"
            >
              <div className="font-semibold text-indigo-700 mb-1">{item.rank}</div>
              <div className="text-emerald-600 font-bold flex items-center justify-center gap-1 mb-1">
                <IndianRupee className="w-4 h-4" /> {item.amount.toLocaleString()}
              </div>
              <div className="text-sm text-slate-500">{item.duration}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SalaryIncome
