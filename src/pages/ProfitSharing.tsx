import type { FC } from 'react';

const ProfitSharing: FC = () => {
  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="card-icon text-2xl">📊</span> Profit Sharing Levels
      </div>
      <div className="level-grid grid gap-2 mt-4 max-h-80 overflow-y-auto">
        <div className="level-item flex justify-between items-center p-3 bg-slate-50 rounded-lg border-l-4 border-blue-500">
          <div className="level-info flex gap-4 items-center">
            <span className="level-badge bg-gradient-to-br from-blue-500 to-blue-700 p-1 px-3 rounded-full text-xs font-semibold text-white">Level 1</span>
            <span>10% | 1 Direct</span>
          </div>
          <span className="status-badge bg-emerald-100 text-emerald-600 p-1 px-3 rounded-full text-xs font-semibold">Active</span>
        </div>
        <div className="level-item flex justify-between items-center p-3 bg-slate-50 rounded-lg border-l-4 border-blue-500">
          <div className="level-info flex gap-4 items-center">
            <span className="level-badge bg-gradient-to-br from-blue-500 to-blue-700 p-1 px-3 rounded-full text-xs font-semibold text-white">Level 2</span>
            <span>7% | 2 Directs</span>
          </div>
          <span className="status-badge bg-emerald-100 text-emerald-600 p-1 px-3 rounded-full text-xs font-semibold">Active</span>
        </div>
        <div className="level-item flex justify-between items-center p-3 bg-slate-50 rounded-lg border-l-4 border-blue-500">
          <div className="level-info flex gap-4 items-center">
            <span className="level-badge bg-gradient-to-br from-blue-500 to-blue-700 p-1 px-3 rounded-full text-xs font-semibold text-white">Level 3</span>
            <span>5% | 3 Directs</span>
          </div>
          <span className="status-badge bg-emerald-100 text-emerald-600 p-1 px-3 rounded-full text-xs font-semibold">Active</span>
        </div>
        <div className="level-item inactive flex justify-between items-center p-3 bg-slate-50 rounded-lg border-l-4 border-slate-300 opacity-60">
          <div className="level-info flex gap-4 items-center">
            <span className="level-badge bg-gradient-to-br from-blue-500 to-blue-700 p-1 px-3 rounded-full text-xs font-semibold text-white">Level 4</span>
            <span>5% | 4 Directs</span>
          </div>
          <span className="status-badge bg-slate-200 text-slate-500 p-1 px-3 rounded-full text-xs font-semibold">Locked</span>
        </div>
        <div className="level-item inactive flex justify-between items-center p-3 bg-slate-50 rounded-lg border-l-4 border-slate-300 opacity-60">
          <div className="level-info flex gap-4 items-center">
            <span className="level-badge bg-gradient-to-br from-blue-500 to-blue-700 p-1 px-3 rounded-full text-xs font-semibold text-white">Level 5</span>
            <span>4% | 5 Directs</span>
          </div>
          <span className="status-badge bg-slate-200 text-slate-500 p-1 px-3 rounded-full text-xs font-semibold">Locked</span>
        </div>
      </div>
    </div>
  );
};

export default ProfitSharing;
