import type { FC } from 'react';

const DirectIncome: FC = () => {
  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="card-icon text-2xl">👥</span> Direct Referral Summary
      </div>
      <div className="stats-grid grid grid-cols-2 gap-3 mt-4">
        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Total Directs</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">24</div>
        </div>
        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Odd Directs</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">13</div>
        </div>
        <div className="stat-item col-span-2 bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Even Directs</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">11</div>
        </div>
      </div>
      <table className="income-table w-full mt-4 border-collapse">
        <thead>
          <tr>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">Type</th>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">Commission</th>
            <th className="text-left p-3 text-xs text-slate-500 border-b border-indigo-100">Total Earned</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-slate-50">
            <td className="p-3 text-sm">Odd Direct (5%)</td>
            <td className="p-3 text-sm">Instant</td>
            <td className="p-3 text-sm text-emerald-500">₹32,500</td>
          </tr>
          <tr className="hover:bg-slate-50">
            <td className="p-3 text-sm">Even Direct (0.5%)</td>
            <td className="p-3 text-sm">104 weeks</td>
            <td className="p-3 text-sm text-emerald-500">₹5,500</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DirectIncome;
