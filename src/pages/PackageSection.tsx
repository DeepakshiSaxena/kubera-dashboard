import type { FC } from 'react';

const PackagesSection: FC = () => {
  return (
    <div className="glass-card md:col-span-2 bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="card-title text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="card-icon text-2xl">💎</span> Investment Packages
      </div>
      <div className="packages-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="package-card bg-slate-50 border-2 border-slate-300 rounded-xl p-5 text-center transition-all hover:border-blue-500 hover:bg-blue-50">
          <div className="package-amount text-3xl font-bold mb-3 bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">₹10,000</div>
          <div className="package-roi text-sm text-emerald-600 mb-2">ROI: 4%</div>
          <div className="package-cap text-xs text-slate-500 mb-4">Max Cap: 2x</div>
          <button className="package-btn w-full p-2.5 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg text-white font-semibold cursor-pointer transition-all hover:from-blue-600 hover:to-indigo-800">Upgrade</button>
        </div>
        <div className="package-card bg-slate-50 border-2 border-slate-300 rounded-xl p-5 text-center transition-all hover:border-blue-500 hover:bg-blue-50">
          <div className="package-amount text-3xl font-bold mb-3 bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">₹50,000</div>
          <div className="package-roi text-sm text-emerald-600 mb-2">ROI: 5%</div>
          <div className="package-cap text-xs text-slate-500 mb-4">Max Cap: 2.5x</div>
          <button className="package-btn active w-full p-2.5 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg text-white font-semibold cursor-pointer transition-all hover:from-emerald-600 hover:to-green-800">Active</button>
        </div>
        <div className="package-card bg-slate-50 border-2 border-slate-300 rounded-xl p-5 text-center transition-all hover:border-blue-500 hover:bg-blue-50">
          <div className="package-amount text-3xl font-bold mb-3 bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">₹1,00,000</div>
          <div className="package-roi text-sm text-emerald-600 mb-2">ROI: 5%</div>
          <div className="package-cap text-xs text-slate-500 mb-4">Max Cap: 3x</div>
          <button className="package-btn w-full p-2.5 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg text-white font-semibold cursor-pointer transition-all hover:from-blue-600 hover:to-indigo-800">Upgrade</button>
        </div>
        <div className="package-card bg-slate-50 border-2 border-slate-300 rounded-xl p-5 text-center transition-all hover:border-blue-500 hover:bg-blue-50">
          <div className="package-amount text-3xl font-bold mb-3 bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">₹5,00,000+</div>
          <div className="package-roi text-sm text-emerald-600 mb-2">ROI: 6%</div>
          <div className="package-cap text-xs text-slate-500 mb-4">Max Cap: 3x</div>
          <button className="package-btn w-full p-2.5 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg text-white font-semibold cursor-pointer transition-all hover:from-blue-600 hover:to-indigo-800">Upgrade</button>
        </div>
      </div>
    </div>
  );
};

export default PackagesSection;
