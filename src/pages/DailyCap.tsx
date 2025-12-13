import type { FC } from 'react';

const DailyCap: FC = () => {
  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="card-icon text-2xl">⏱️</span> Daily Income Cap
      </div>
      <div className="cap-meter mt-4 p-4 bg-slate-50 rounded-xl border border-indigo-100">
        <div className="cap-stats flex justify-between mb-3 text-sm">
          <span>Daily Limit: <strong>₹5,000</strong></span>
        </div>
        <div className="cap-stats flex justify-between mb-3 text-sm">
          <span className="cap-earned text-emerald-600">Earned: ₹3,200</span>
          <span className="cap-remaining text-red-600">Remaining: ₹1,800</span>
        </div>
        <div className="progress-bar w-full h-2 bg-indigo-100 rounded overflow-hidden">
          <div className="progress-fill h-full bg-gradient-to-r from-blue-500 to-blue-700 rounded transition-width duration-500" style={{ width: '64%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default DailyCap;
