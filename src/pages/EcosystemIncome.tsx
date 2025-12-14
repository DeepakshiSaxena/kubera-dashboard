import type { FC } from 'react';

const levels = [
  { level: 1, percentage: '3%', amount: 450 },
  { level: 2, percentage: '2%', amount: 300 },
  { level: 3, percentage: '1%', amount: 200 },
  { level: 4, percentage: '0.5%', amount: 100 },
  { level: 5, percentage: '0.25%', amount: 50 },
];

const EcosystemIncome: FC = () => {
  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      {/* Heading */}
      <div className="card-title text-xl font-bold mb-2">
        Eco-System Income
      </div>
      <p className="text-sm text-slate-600 mb-4">
        Earn A Fraction Of Your Upline’s Total Income Up to 5 Levels
      </p>

      {/* Stats */}
      <div className="stats-grid grid grid-cols-2 gap-3 mt-4">
        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Your Rank Share</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">3%</div>
        </div>
        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Total Received</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">₹12,450</div>
        </div>
      </div>

      {/* Levels */}
      <div className="levels mt-6">
        <h3 className="text-sm font-semibold mb-2 text-slate-700">Levels</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {levels.map((lvl) => (
            <div
              key={lvl.level}
              className="level-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100"
            >
              <div className="text-xs text-slate-500 uppercase">Level {lvl.level}</div>
              <div className="text-sm font-semibold text-emerald-600">{lvl.percentage}</div>
              <div className="text-xs text-slate-400">₹{lvl.amount}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Income Table */}
      <table className="income-table w-full mt-6 border-collapse">
        <thead>
          <tr>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">Date</th>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">From</th>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-slate-50">
            <td className="p-3 text-sm">Today</td>
            <td className="p-3 text-sm">Upline #1</td>
            <td className="p-3 text-sm text-emerald-500">₹450</td>
          </tr>
          <tr className="hover:bg-slate-50">
            <td className="p-3 text-sm">Yesterday</td>
            <td className="p-3 text-sm">Upline #1</td>
            <td className="p-3 text-sm text-emerald-500">₹380</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default EcosystemIncome;
