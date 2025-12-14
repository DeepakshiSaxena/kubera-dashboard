import type { FC } from 'react';

const HarmonyIncome: FC = () => {
  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-start p-6">
      <div className="w-full max-w-4xl mt-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700">
            Kubera
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mt-2">
            Harmony Income
          </h2>
        </div>

        {/* Condition Card */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-md text-center border-l-4 border-blue-500">
          <p className="text-lg md:text-xl font-semibold text-blue-700">
            If Your Odd & Even Directs <br /> Are Of Same Package
          </p>
        </div>

        {/* Visual Tree Card */}
        <div className="bg-white rounded-3xl p-6 shadow-md mb-8">
          <div className="flex flex-col items-center gap-6">
            {/* User (You) */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg">
              <span className="text-3xl">👤</span>
            </div>

            {/* Odd & Even Directs */}
            <div className="flex justify-between w-full gap-6 mt-6">
              {/* ODD */}
              <div className="flex flex-col items-center bg-blue-100 rounded-2xl p-4 w-1/2 shadow-md">
                <p className="text-lg font-bold text-blue-700">ODD</p>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shadow-md mt-2">
                  <span className="text-3xl">👤</span>
                </div>
                <p className="mt-2 text-blue-800 font-semibold">1 LAKH <span className="text-green-500">✓</span></p>
              </div>

              {/* EVEN */}
              <div className="flex flex-col items-center bg-blue-100 rounded-2xl p-4 w-1/2 shadow-md">
                <p className="text-lg font-bold text-blue-700">EVEN</p>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shadow-md mt-2">
                  <span className="text-3xl">👤</span>
                </div>
                <p className="mt-2 text-blue-800 font-semibold">1 LAKH <span className="text-green-500">✓</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Income Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 shadow-md text-center mb-4">
          <p className="text-2xl md:text-3xl font-extrabold text-yellow-300">
            20% Profit Sharing Income
          </p>
          <p className="text-lg md:text-xl text-white mt-2">
            From Those 2 Directs
          </p>
        </div>

        {/* Note */}
        <p className="text-center text-blue-900/80 mt-4 text-base md:text-lg">
          When Odd & Even directs have matching packages → Unlock 20% Harmony Bonus!
        </p>
      </div>
    </div>
  );
};

export default HarmonyIncome;
