import type { FC } from 'react';
import { useEffect, useState } from 'react';

interface Level {
  id: number | string;
  badge: string;
  bonus: string;
  directs?: string;
}

const ProfitSharing: FC = () => {
  const [activeLevels, setActiveLevels] = useState(3); // Default 3 active as in your mockup; update from API

  const levels: Level[] = [
    { id: 1, badge: '1', bonus: '10% BONUS OF INTEREST', directs: '1 Direct' },
    { id: 2, badge: '2', bonus: '7% BONUS OF INTEREST', directs: '2 Directs' },
    { id: 3, badge: '3', bonus: '5% BONUS OF INTEREST', directs: '3 Directs' },
    { id: '4-5', badge: '4-5', bonus: '4% BONUS OF INTEREST', directs: '4-5 Directs' },
    { id: '6-7', badge: '6-7', bonus: '3% BONUS OF INTEREST', directs: '6-7 Directs' },
    { id: 8, badge: '8', bonus: '2% BONUS OF INTEREST', directs: '8 Directs' },
    { id: '9-10', badge: '9-10', bonus: '1% BONUS OF INTEREST', directs: '9-10 Directs' },
    { id: '11-18', badge: '11-18', bonus: '0.5% BONUS OF INTEREST', directs: '11-18 Directs' },
    { id: '19-21', badge: '19-21', bonus: '2% BONUS OF INTEREST', directs: '19-21 Directs' },
  ];

  // Fetch from API (keep your logic)
  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/my/ranks', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (data.activeLevels !== undefined) {
          setActiveLevels(data.activeLevels);
        }
      })
      .catch(err => console.error('Error fetching levels:', err));
  }, []);

  const unlockedCount = levels.filter((_, i) => i < activeLevels).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-8">
          Profit Sharing Income
        </h1>

        {/* Rules */}
        <div className="text-center mb-12 text-yellow-600 font-semibold text-lg space-y-1">
          <p>1 Direct Required to Open 2 New Levels</p>
          <p>10 Directs = All 21 Levels Opened</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          {/* Chart Icon */}
          <div className="flex justify-center mb-10">
            <span className="text-6xl">📈</span>
          </div>

          {/* Vertical Timeline Levels */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-10 top-16 bottom-8 w-0.5 bg-gray-300"></div>

            <div className="space-y-12">
              {levels.map((level, index) => {
                const isActive = index < activeLevels;

                return (
                  <div key={level.id} className="relative flex items-center justify-between">
                    {/* Left: Badge + Connector */}
                    <div className="flex items-center gap-6">
                      <div className="relative z-10">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg ${
                          isActive ? 'bg-blue-600' : 'bg-gray-400'
                        }`}>
                          {level.badge}
                        </div>
                      </div>

                      {/* Bonus Text (only visible on larger screens or always if you prefer) */}
                      <div className="hidden md:block">
                        <p className="text-xl font-semibold text-gray-800">{level.bonus}</p>
                        {level.directs && <p className="text-sm text-gray-600">{level.directs}</p>}
                      </div>
                    </div>

                    {/* Right: Locked Pill */}
                    {!isActive && (
                      <div className="bg-gray-200 text-gray-600 px-6 py-2 rounded-full text-sm font-medium">
                        Locked
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Optional Progress at Bottom */}
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700">
              Unlocked: <span className="font-bold text-blue-600">{unlockedCount}/21</span> Levels
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfitSharing;