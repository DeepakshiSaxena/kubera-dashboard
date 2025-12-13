import type { FC } from 'react';

const EcosystemIncome: FC = () => {
  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="card-icon text-2xl">🌐</span> Ecosystem Income
      </div>
      <p className="text-xs text-slate-400 mb-4">You receive a % from your upline's Profit Sharing based on your rank</p>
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
      <table className="income-table w-full mt-4 border-collapse">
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
