import type { FC } from 'react';

interface HeaderProps {
  config: {
    user_name: string;
    user_id: string;
    current_package: string;
    wallet_balance: string;
    total_earnings: string;
    referral_link: string;
  };
  copyReferralLink: () => void;
}

const Header: FC<HeaderProps> = ({ config, copyReferralLink }) => {
  return (
    <div className="header bg-white backdrop-blur-md border border-indigo-100 rounded-2xl p-6 mb-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center shadow-md">
      <div className="profile-section flex items-center gap-4">
        <div className="profile-pic w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-3xl font-bold border-4 border-blue-50 text-white">
          KU
        </div>
        <div className="profile-info">
          <h2 className="text-2xl mb-1 bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">{config.user_name}</h2>
          <p className="text-sm text-slate-500">ID: {config.user_id}</p>
        </div>
      </div>
      <div className="header-stats grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card bg-slate-50 p-4 rounded-xl border border-indigo-100">
          <div className="stat-label text-xs text-slate-500 uppercase tracking-wide mb-2">Current Package</div>
          <div className="stat-value text-2xl font-bold bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">{config.current_package}</div>
        </div>
        <div className="stat-card bg-slate-50 p-4 rounded-xl border border-indigo-100">
          <div className="stat-label text-xs text-slate-500 uppercase tracking-wide mb-2">Wallet Balance</div>
          <div className="stat-value text-2xl font-bold bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">{config.wallet_balance}</div>
        </div>
        <div className="stat-card bg-slate-50 p-4 rounded-xl border border-indigo-100">
          <div className="stat-label text-xs text-slate-500 uppercase tracking-wide mb-2">Total Earnings</div>
          <div className="stat-value text-2xl font-bold bg-gradient-to-br from-indigo-800 to-blue-500 bg-clip-text text-transparent">{config.total_earnings}</div>
        </div>
      </div>
      <div className="referral-section col-span-1 md:col-span-2 mt-4 flex gap-3 items-center">
        <input type="text" className="referral-input flex-1 bg-slate-50 border border-slate-300 rounded-lg p-3 text-sm text-slate-800" value={config.referral_link} readOnly />
        <button className="copy-btn bg-gradient-to-br from-blue-500 to-blue-700 border-none p-3 rounded-lg text-white font-semibold cursor-pointer transition-transform hover:-translate-y-0.5 hover:from-blue-600 hover:to-indigo-800" onClick={copyReferralLink}>
          📋 Copy Link
        </button>
      </div>
    </div>
  );
};

export default Header;
