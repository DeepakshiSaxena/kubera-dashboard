import type { FC } from 'react';

const ROITracker: FC = () => {
  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="card-icon text-2xl">💰</span> Loan Repayment Income
      </div>

      <div className="stats-grid grid grid-cols-2 gap-3 mt-4">
        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Daily ROI</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">₹2,500</div>
        </div>

        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Weekly ROI</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">₹17,500</div>
        </div>

        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Total Received</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">₹75,000</div>
        </div>

        <div className="stat-item bg-slate-50 p-3 rounded-lg text-center border border-indigo-100">
          <div className="stat-item-label text-xs text-slate-500 uppercase mb-1">Remaining</div>
          <div className="stat-item-value text-xl font-bold text-emerald-600">₹50,000</div>
        </div>
      </div>

      <div className="progress-container mt-4">
        <div className="progress-label flex justify-between text-xs mb-2 text-slate-500">
          <span>Progress</span>
          <span>60%</span>
        </div>

        <div className="progress-bar w-full h-2 bg-indigo-100 rounded overflow-hidden">
          <div
            className="progress-fill h-full bg-gradient-to-r from-blue-500 to-blue-700 rounded transition-width duration-500"
            style={{ width: '60%' }}
          />
        </div>
      </div>
    </div>
  );
};

export default ROITracker;
