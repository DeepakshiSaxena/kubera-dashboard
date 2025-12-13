import { ArrowLeft, Copy } from 'lucide-react';

export default function WalletAddress() {
  const address = "0x742d35Cc6634C0532925a3b844Bc454e4438f44e";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <a href="/" className="flex items-center gap-2 text-blue-600 mb-8">
        <ArrowLeft /> Back
      </a>

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl p-12 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Your Deposit Wallet</h1>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-blue-200">
          <p className="text-gray-700 mb-4">Send only <strong>USDT (TRC20)</strong> to this address</p>
          <div className="bg-white p-6 rounded-2xl font-mono text-xl break-all border-2 border-dashed border-blue-300">
            {address}
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(address);
              alert("Copied!");
            }}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 mx-auto"
          >
            <Copy className="w-5 h-5" /> Copy Address
          </button>
        </div>
      </div>
    </div>
  );
}