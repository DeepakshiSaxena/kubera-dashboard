import { ArrowLeft } from 'lucide-react';

export default function DepositHistory() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <a href="/" className="flex items-center gap-2 text-blue-600 mb-8">
        <ArrowLeft /> Back
      </a>
      <div className="bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Deposit History</h1>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200 text-left text-gray-600">
                <th className="py-4">Date</th>
                <th className="py-4">Package</th>
                <th className="py-4">Amount</th>
                <th className="py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-6">10 Dec 2025</td>
                <td className="py-6 font-medium">Gold Package</td>
                <td className="py-6 text-2xl font-bold text-blue-600">₹50,000</td>
                <td className="py-6">
                  <span className="bg-green-100 text-green-800 px-5 py-2 rounded-full font-bold">
                    Completed
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}