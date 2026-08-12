import React from 'react';
import { ViewMode } from '../types';

interface HeaderProps {
  balance: number;
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenDeposit: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  balance,
  currentView,
  onSelectView,
  onOpenDeposit
}) => {
  const isAdmin = currentView === 'admin';

  return (
    <header className="fixed top-0 w-full z-50 shadow-sm border-b border-white/5 bg-[#1c1b1b]/90 backdrop-blur-md transition-all duration-150 h-16">
      <div className="flex items-center justify-between px-4 md:px-12 h-full w-full max-w-[1280px] mx-auto">
        {/* Left icon / Mode Switcher */}
        <div 
          onClick={() => onSelectView(isAdmin ? 'lobby' : 'admin')}
          className="flex items-center gap-2 cursor-pointer hover:bg-[#353534] transition-colors rounded-full p-2 -ml-2 group"
          title={isAdmin ? "Switch to Player Lobby" : "Switch to Compliance Officer Admin"}
        >
          <span className={`material-symbols-outlined transition-colors ${isAdmin ? 'text-[#ffb4ab]' : 'text-[#f2ca50] group-hover:text-[#d4af37]'}`}>
            {isAdmin ? 'admin_panel_settings' : 'shield_person'}
          </span>
          <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider text-[#d0c5af] group-hover:text-[#e5e2e1]">
            {isAdmin ? 'Admin Mode' : 'VIP Member'}
          </span>
        </div>

        {/* Brand Logo */}
        <div 
          onClick={() => onSelectView('lobby')}
          className="font-display text-xl md:text-2xl text-[#d4af37] tracking-tighter uppercase font-bold text-center truncate cursor-pointer hover:opacity-90 transition-opacity px-2"
        >
          VALOR CASINO
        </div>

        {/* Right Balance Pill */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenDeposit}
            className="font-display font-semibold text-sm md:text-base text-[#f2ca50] bg-[#131313]/60 px-3.5 py-1.5 rounded-full border border-[#d4af37]/30 hover:bg-[#353534] hover:border-[#d4af37] transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px] text-[#d4af37]">add_circle</span>
            <span>${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
