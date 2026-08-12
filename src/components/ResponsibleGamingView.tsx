import React, { useState } from 'react';
import { RGLimits } from '../types';
import { RG_BG_PATTERN } from '../data/mockData';

interface ResponsibleGamingViewProps {
  limits: RGLimits;
  onUpdateLimits: (newLimits: Partial<RGLimits>) => void;
}

export const ResponsibleGamingView: React.FC<ResponsibleGamingViewProps> = ({
  limits,
  onUpdateLimits
}) => {
  const [editingDeposit, setEditingDeposit] = useState<boolean>(false);
  const [depositValue, setDepositValue] = useState<number>(limits.dailyDepositLimit);

  const [editingSession, setEditingSession] = useState<boolean>(false);
  const [sessionValue, setSessionValue] = useState<number>(limits.sessionLimitMinutes);

  const handleSaveDeposit = () => {
    onUpdateLimits({ dailyDepositLimit: Number(depositValue), depositLimitActive: true });
    setEditingDeposit(false);
  };

  const handleSaveSession = () => {
    onUpdateLimits({ sessionLimitMinutes: Number(sessionValue), sessionLimitActive: true });
    setEditingSession(false);
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-[1280px] mx-auto pb-24 md:pb-12">
      {/* Intro Banner */}
      <section className="bg-[#1a1a1a] border border-white/10 rounded-xl p-8 relative overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('${RG_BG_PATTERN}')` }}
        />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span className="material-symbols-outlined text-sm">health_and_safety</span>
            Player Well-being & Security
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-[#f2ca50] mb-3">
            Responsible Gaming
          </h1>
          <p className="text-base text-[#d0c5af] leading-relaxed">
            Your well-being is our top priority. Use these tools to manage your play, set healthy boundaries, and ensure your experience remains secure and enjoyable.
          </p>
        </div>
      </section>

      {/* Usage Visuals Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Time Played Today */}
        <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 flex flex-col justify-between shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <span className="font-display font-semibold text-base text-[#e5e2e1]">Time Played Today</span>
            <span className="material-symbols-outlined text-[#d4af37]">schedule</span>
          </div>
          <div>
            <div className="flex items-baseline">
              <span className="font-display font-bold text-4xl text-[#f2ca50]">{limits.timePlayedTodayMinutes}</span>
              <span className="text-[#d0c5af] ml-1 font-semibold">m</span>
            </div>
            <div className="w-full bg-[#353534] h-2 mt-4 rounded-full overflow-hidden">
              <div 
                className="bg-[#d4af37] h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (limits.timePlayedTodayMinutes / 120) * 100)}%` }}
              />
            </div>
            <span className="text-xs text-[#d0c5af] mt-2 block">Recommended break: 15m every hour</span>
          </div>
        </div>

        {/* Net Deposit (7D) */}
        <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 flex flex-col justify-between shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <span className="font-display font-semibold text-base text-[#e5e2e1]">Net Deposit (7D)</span>
            <span className="material-symbols-outlined text-[#d4af37]">account_balance</span>
          </div>
          <div>
            <span className="font-display font-bold text-4xl text-[#f2ca50]">${limits.netDeposit7Days}</span>
            <div className="w-full bg-[#353534] h-2 mt-4 rounded-full overflow-hidden">
              <div 
                className="bg-[#ffe2ab] h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (limits.netDeposit7Days / limits.dailyDepositLimit) * 100)}%` }}
              />
            </div>
            <span className="text-xs text-[#d0c5af] mt-2 block">
              Limit: ${limits.dailyDepositLimit}/day
            </span>
          </div>
        </div>

        {/* Risk Level */}
        <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 flex flex-col justify-between shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <span className="font-display font-semibold text-base text-[#e5e2e1]">Risk Level</span>
            <span className="material-symbols-outlined text-[#d4af37]">shield_person</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full border-2 border-[#d4af37] flex items-center justify-center shrink-0 bg-[#d4af37]/10">
              <span className="material-symbols-outlined text-[#f2ca50] text-3xl">check</span>
            </div>
            <div>
              <span className="font-bold text-[#e5e2e1] block">{limits.riskStatus}</span>
              <span className="text-xs text-[#d0c5af]">Your play habits appear safe and balanced.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Controls Section */}
      <section className="bg-[#1a1a1a] border border-white/10 rounded-xl p-8 shadow-2xl">
        <h3 className="font-display font-bold text-xl text-[#f2ca50] mb-6 border-b border-white/10 pb-4 flex items-center gap-2">
          <span className="material-symbols-outlined">tune</span>
          Manage Limits
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Deposit Limit */}
          <div className="bg-[#1c1b1b] p-6 rounded-xl border border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-display font-bold text-lg text-[#e5e2e1]">Deposit Limit</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  limits.depositLimitActive ? 'bg-[#353534] text-[#e9c349]' : 'bg-[#353534] text-[#d0c5af]'
                }`}>
                  {limits.depositLimitActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-sm text-[#d0c5af] mb-6">
                Set a maximum amount you can deposit within a daily timeframe.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#d0c5af] mb-2">
                  Daily Deposit Limit Amount ($)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d0c5af] font-semibold">$</span>
                  <input 
                    type="number"
                    value={depositValue}
                    disabled={!editingDeposit}
                    onChange={(e) => setDepositValue(Number(e.target.value))}
                    className="w-full bg-[#131313] border border-white/10 focus:border-[#d4af37] text-[#e5e2e1] font-bold rounded-lg pl-8 pr-4 py-3 text-lg disabled:opacity-80"
                  />
                </div>
              </div>

              {editingDeposit ? (
                <div className="flex gap-2">
                  <button 
                    onClick={handleSaveDeposit}
                    className="flex-1 bg-[#d4af37] text-[#131313] font-bold py-3 rounded-lg hover:bg-[#f2ca50] transition-colors"
                  >
                    Save Limit
                  </button>
                  <button 
                    onClick={() => setEditingDeposit(false)}
                    className="bg-[#353534] text-[#e5e2e1] px-4 py-3 rounded-lg hover:bg-[#2a2a2a]"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setEditingDeposit(true)}
                  className="w-full bg-[#353534] text-[#e5e2e1] font-bold py-3 rounded-lg hover:bg-[#2a2a2a] transition-colors"
                >
                  Edit Limit
                </button>
              )}
            </div>
          </div>

          {/* Session Limit */}
          <div className="bg-[#1c1b1b] p-6 rounded-xl border border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-display font-bold text-lg text-[#e5e2e1]">Session Limit</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  limits.sessionLimitActive ? 'bg-[#353534] text-[#e9c349]' : 'bg-[#353534] text-[#d0c5af]'
                }`}>
                  {limits.sessionLimitActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-sm text-[#d0c5af] mb-6">
                Receive alerts or automatically log out after a certain timeframe playing.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#d0c5af] mb-2">
                  Max Session Duration (Minutes)
                </label>
                <div className="relative">
                  <input 
                    type="number"
                    value={sessionValue}
                    disabled={!editingSession}
                    onChange={(e) => setSessionValue(Number(e.target.value))}
                    className="w-full bg-[#131313] border border-white/10 focus:border-[#d4af37] text-[#e5e2e1] font-bold rounded-lg px-4 py-3 text-lg disabled:opacity-80"
                  />
                </div>
              </div>

              {editingSession ? (
                <div className="flex gap-2">
                  <button 
                    onClick={handleSaveSession}
                    className="flex-1 bg-[#d4af37] text-[#131313] font-bold py-3 rounded-lg hover:bg-[#f2ca50] transition-colors"
                  >
                    Enable Session Limit
                  </button>
                  <button 
                    onClick={() => setEditingSession(false)}
                    className="bg-[#353534] text-[#e5e2e1] px-4 py-3 rounded-lg hover:bg-[#2a2a2a]"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setEditingSession(true)}
                  className="w-full bg-[#d4af37] text-[#0d0d0d] font-bold py-3 rounded-lg hover:bg-[#f2ca50] transition-colors"
                >
                  {limits.sessionLimitActive ? 'Edit Session Limit' : 'Set Session Limit'}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
