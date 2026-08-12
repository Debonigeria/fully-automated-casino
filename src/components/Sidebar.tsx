import React from 'react';
import { ViewMode } from '../types';
import { USER_AVATAR } from '../data/mockData';

interface SidebarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  riskAlertCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  riskAlertCount = 3
}) => {
  return (
    <aside className="hidden md:flex fixed inset-y-0 left-0 z-[60] flex-col p-6 h-full w-80 rounded-r-xl bg-[#1c1b1b] shadow-2xl mt-16 border-r border-white/5">
      {/* Profile Card */}
      <div className="flex items-center gap-4 mb-8 p-3 rounded-xl bg-[#201f1f] border border-white/5">
        <div className="w-12 h-12 rounded-full bg-[#2a2a2a] border border-[#99907c] flex items-center justify-center overflow-hidden shrink-0 shadow-md">
          <img 
            src={USER_AVATAR} 
            alt="VIP Member" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-semibold text-[#f2ca50]">VIP Platinum</span>
          <span className="text-sm text-[#d0c5af]">Verified Member</span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 flex flex-col gap-2">
        <button 
          onClick={() => onSelectView('lobby')}
          className={`flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 text-left ${
            currentView === 'lobby' 
              ? 'bg-[#ffbf00] text-[#402d00] font-bold shadow-md' 
              : 'text-[#d0c5af] hover:bg-[#2a2a2a] hover:text-[#f2ca50]'
          }`}
        >
          <span className="material-symbols-outlined">casino</span>
          <span className="font-semibold text-sm">Games Lobby</span>
        </button>

        <button 
          onClick={() => onSelectView('wallet')}
          className={`flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 text-left ${
            currentView === 'wallet' 
              ? 'bg-[#ffbf00] text-[#402d00] font-bold shadow-md' 
              : 'text-[#d0c5af] hover:bg-[#2a2a2a] hover:text-[#f2ca50]'
          }`}
        >
          <span className="material-symbols-outlined">account_balance_wallet</span>
          <span className="font-semibold text-sm">Player Wallet</span>
        </button>

        <button 
          onClick={() => onSelectView('promos')}
          className={`flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 text-left ${
            currentView === 'promos' 
              ? 'bg-[#ffbf00] text-[#402d00] font-bold shadow-md' 
              : 'text-[#d0c5af] hover:bg-[#2a2a2a] hover:text-[#f2ca50]'
          }`}
        >
          <span className="material-symbols-outlined">timer</span>
          <span className="font-semibold text-sm">Session Limits & RG</span>
        </button>

        <button 
          onClick={() => onSelectView('support')}
          className={`flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 text-left ${
            currentView === 'support' 
              ? 'bg-[#ffbf00] text-[#402d00] font-bold shadow-md' 
              : 'text-[#d0c5af] hover:bg-[#2a2a2a] hover:text-[#f2ca50]'
          }`}
        >
          <span className="material-symbols-outlined">help_outline</span>
          <span className="font-semibold text-sm">Help & Exclusions</span>
        </button>

        <div className="my-2 border-t border-white/10"></div>

        <button 
          onClick={() => onSelectView('admin')}
          className={`flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 text-left relative ${
            currentView === 'admin' 
              ? 'bg-[#d4af37] text-[#3c2f00] font-bold shadow-md' 
              : 'text-[#ffb4ab] hover:bg-[#2a2a2a] hover:text-[#ffb4ab]'
          }`}
        >
          <span className="material-symbols-outlined">shield_person</span>
          <span className="font-semibold text-sm">Admin & Risk Queue</span>
          {riskAlertCount > 0 && (
            <span className="ml-auto bg-[#ffb4ab] text-[#690005] font-bold text-xs px-2 py-0.5 rounded-full">
              {riskAlertCount}
            </span>
          )}
        </button>
      </nav>

      {/* Footer Banner */}
      <div className="mt-auto pt-4 border-t border-white/10">
        <div className="flex items-center justify-center gap-2 text-[#ffdfa0] opacity-90 text-xs font-semibold tracking-widest uppercase">
          <span className="material-symbols-outlined text-sm">health_and_safety</span>
          <span>Responsible Gaming Active</span>
        </div>
      </div>
    </aside>
  );
};
