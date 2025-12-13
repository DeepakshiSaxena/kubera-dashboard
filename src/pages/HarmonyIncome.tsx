import type { FC } from 'react';

const HarmonyIncome: FC = () => {
  return (
    <div className="glass-card bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="card-icon text-2xl">⚖️</span> Harmony Income
      </div>
      <p className="text-xs text-slate-400 mb-4">Condition: Odd + Even direct must be in SAME PACKAGE<br />
        ✅ Match = 20% ROI | ❌ No Match = 10% ROI</p>
      <div className="harmony-grid grid gap-3 mt-4">
        <div className="harmony-pair flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-indigo-100">
          <div className="pair-users flex gap-3">
            <span className="pair-user text-sm">Odd: User123 (₹50k)</span>
            <span className="pair-user text-sm">Even: User456 (₹50k)</span>
          </div>
          <span className="eligible-badge bg-emerald-100 text-emerald-600 p-1 px-3 rounded-full text-xs font-semibold">20% ROI</span>
        </div>
        <div className="harmony-pair flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-indigo-100">
          <div className="pair-users flex gap-3">
            <span className="pair-user text-sm">Odd: User789 (₹10k)</span>
            <span className="pair-user text-sm">Even: User321 (₹50k)</span>
          </div>
          <span className="not-eligible-badge bg-red-100 text-red-600 p-1 px-3 rounded-full text-xs font-semibold">10% ROI</span>
        </div>
        <div className="harmony-pair flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-indigo-100">
          <div className="pair-users flex gap-3">
            <span className="pair-user text-sm">Odd: User654 (₹1L)</span>
            <span className="pair-user text-sm">Even: User987 (₹1L)</span>
          </div>
          <span className="eligible-badge bg-emerald-100 text-emerald-600 p-1 px-3 rounded-full text-xs font-semibold">20% ROI</span>
        </div>
      </div>
    </div>
  );
};

export default HarmonyIncome;
