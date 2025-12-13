import { useState } from 'react';
import {
  ChevronDown,
  PlusCircle,
  List,
  Wallet,
  RotateCcw,
  Send,
  History,
  UserCheck,
  Users,
  Medal,
  Crown,
  TreePine,
  Settings,
  DollarSign,
  Repeat,
  FileText,
  ArrowDownCircle,
  ArrowUpCircle,
  Gift,
  Star,
  Home,
  LogOut
} from 'lucide-react';

// Make sure this path is correct in your project
// import kuberaHeading from "../../assets/images/kubera-heading.png";

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const toggleMenu = (menu: string) => {
    setOpenMenus(prev =>
      prev.includes(menu)
        ? prev.filter(m => m !== menu)
        : [...prev, menu]
    );
  };

  return (
    <>
      {/* Narrow & Clean Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 shadow-lg z-50 overflow-y-auto">
        {/* Logo */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-2xl font-black text-white">KB</span>
            </div>
            <div>
              {/* <img
                src={kuberaHeading}
                alt="Kubera Heading"
                className="h-8 object-contain"
              /> */}
              <p className="text-blue-600 text-xs font-medium mt-1">Wealth Ecosystem</p>
            </div>
          </div>
        </div>

        {/* Navigation - Smaller font & spacing */}
        <nav className="px-3 py-4 space-y-1.5">

          {/* Dashboard - Active */}
          <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-medium text-sm shadow-sm">
            <Home className="w-5 h-5" />
            <span>Dashboard</span>
          </a>

          {/* Deposit */}
          <div>
            <button
              onClick={() => toggleMenu('deposit')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700 font-medium">Deposit</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${openMenus.includes('deposit') ? 'rotate-180' : ''}`} />
            </button>
            {openMenus.includes('deposit') && (
              <div className="ml-9 mt-2 space-y-1">
                <a href="/new-deposit" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <PlusCircle className="w-4 h-4" />
                  <span>New Deposit</span>
                </a>
                <a href="/deposit-history" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <List className="w-4 h-4" />
                  <span>Deposit History</span>
                </a>
                <a href="/wallet-address" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <Wallet className="w-4 h-4" />
                  <span>Wallet Address</span>
                </a>
              </div>
            )}
          </div>

          {/* Investments */}
          <div>
            <button
              onClick={() => toggleMenu('investments')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <Repeat className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700 font-medium">Investments</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${openMenus.includes('investments') ? 'rotate-180' : ''}`} />
            </button>
            {openMenus.includes('investments') && (
              <div className="ml-9 mt-2 space-y-1">
                <a href="/new-investment" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <PlusCircle className="w-4 h-4" />
                  <span>New Investment</span>
                </a>
                <a href="/investment-list" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <List className="w-4 h-4" />
                  <span>Investment List</span>
                </a>
              </div>
            )}
          </div>

          {/* Wallet Management */}
          <div>
            <button
              onClick={() => toggleMenu('wallet')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <Wallet className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700 font-medium">Wallet Management</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${openMenus.includes('wallet') ? 'rotate-180' : ''}`} />
            </button>
            {openMenus.includes('wallet') && (
              <div className="ml-9 mt-2 space-y-1">
                <a href="/wallet-conversion" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <RotateCcw className="w-4 h-4" />
                  <span>Wallet Conversion</span>
                </a>
                <a href="/p2p-transfer" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <Send className="w-4 h-4" />
                  <span>P2P Transfer</span>
                </a>
                <a href="/p2p-history" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <History className="w-4 h-4" />
                  <span>P2P History</span>
                </a>
              </div>
            )}
          </div>

          {/* Activation */}
          <div>
            <button
              onClick={() => toggleMenu('activation')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <UserCheck className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700 font-medium">Activation</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${openMenus.includes('activation') ? 'rotate-180' : ''}`} />
            </button>
            {openMenus.includes('activation') && (
              <div className="ml-9 mt-2 space-y-1">
                <a href="/activate-investment" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <PlusCircle className="w-4 h-4" />
                  <span>Activate Investment</span>
                </a>
                <a href="/activation-history" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <History className="w-4 h-4" />
                  <span>Activation History</span>
                </a>
              </div>
            )}
          </div>

          {/* Transactions */}
          <div>
            <button
              onClick={() => toggleMenu('transactions')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700 font-medium">Transactions</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${openMenus.includes('transactions') ? 'rotate-180' : ''}`} />
            </button>
            {openMenus.includes('transactions') && (
              <div className="ml-9 mt-2 space-y-1">
                <a href="/all-transactions" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <List className="w-4 h-4" />
                  <span>All Transactions</span>
                </a>
                <a href="/deposits" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <DollarSign className="w-4 h-4" />
                  <span>Deposits</span>
                </a>
                <a href="/investments" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <Repeat className="w-4 h-4" />
                  <span>Investments</span>
                </a>
                <a href="/investment-returns" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <ArrowUpCircle className="w-4 h-4" />
                  <span>Investment Returns</span>
                </a>
                <a href="/referral-bonuses" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <Gift className="w-4 h-4" />
                  <span>Referral Bonuses</span>
                </a>
                <a href="/rank-rewards" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <Star className="w-4 h-4" />
                  <span>Rank Rewards</span>
                </a>
              </div>
            )}
          </div>

          {/* Withdrawals */}
          <div>
            <button
              onClick={() => toggleMenu('withdrawals')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <ArrowDownCircle className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700 font-medium">Withdrawals</span>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${openMenus.includes('withdrawals') ? 'rotate-180' : ''}`} />
            </button>
            {openMenus.includes('withdrawals') && (
              <div className="ml-9 mt-2 space-y-1">
                <a href="/new-withdrawal" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <PlusCircle className="w-4 h-4" />
                  <span>New Withdrawal</span>
                </a>
                <a href="/withdrawal-history" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg transition">
                  <History className="w-4 h-4" />
                  <span>Withdrawal History</span>
                </a>
              </div>
            )}
          </div>

          {/* Direct Referrals */}
          <a href="/direct-referrals" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition">
            <Users className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Direct Referrals</span>
          </a>

          {/* Ranks & Achievements */}
          <a href="/ranks-achievements" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition">
            <Medal className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Ranks & Achievements</span>
          </a>

          {/* Monthly Royalty */}
          <a href="/monthly-royalty" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition">
            <Crown className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Monthly Royalty</span>
          </a>

          {/* Genealogy Tree */}
          <a href="/genealogy-tree" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition">
            <TreePine className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Genealogy Tree</span>
          </a>

          {/* Settings */}
          <a href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition">
            <Settings className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Settings</span>
          </a>

          {/* Logout */}
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition mt-8">
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </nav>
      </div>

      {/* Premium Member Badge - Top Right Corner */}
      {/* <div className="fixed top-5 right-6 z-40">
        <div className="flex items-center gap-3 bg-yellow-100 text-yellow-800 px-5 py-2.5 rounded-full shadow-lg font-bold text-sm">
          Premium Member
          <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-dashed border-gray-500" />
        </div>
      </div> */}
    </>
  );
}
