import React from 'react';
import { ViewMode } from '../types';

interface BottomNavProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onSelectView
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center py-2 px-3 z-50 rounded-t-xl bg-[#0e0e0e]/95 backdrop-blur-xl border-t border-white/10 shadow-2xl">
      <button 
        onClick={() => onSelectView('lobby')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all ${
          currentView === 'lobby' 
            ? 'text-[#d4af37] bg-[#2a2a2a]' 
            : 'text-[#d0c5af] hover:text-[#f2ca50]'
        }`}
      >
        <span className={`material-symbols-outlined text-xl ${currentView === 'lobby' ? 'icon-fill' : ''}`}>casino</span>
        <span className="text-[11px] font-semibold tracking-wider uppercase mt-0.5">Lobby</span>
      </button>

      <button 
        onClick={() => onSelectView('wallet')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all ${
          currentView === 'wallet' 
            ? 'text-[#d4af37] bg-[#2a2a2a]' 
            : 'text-[#d0c5af] hover:text-[#f2ca50]'
        }`}
      >
        <span className={`material-symbols-outlined text-xl ${currentView === 'wallet' ? 'icon-fill' : ''}`}>account_balance_wallet</span>
        <span className="text-[11px] font-semibold tracking-wider uppercase mt-0.5">Wallet</span>
      </button>

      <button 
        onClick={() => onSelectView('promos')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all ${
          currentView === 'promos' 
            ? 'text-[#d4af37] bg-[#2a2a2a]' 
            : 'text-[#d0c5af] hover:text-[#f2ca50]'
        }`}
      >
        <span className={`material-symbols-outlined text-xl ${currentView === 'promos' ? 'icon-fill' : ''}`}>card_giftcard</span>
        <span className="text-[11px] font-semibold tracking-wider uppercase mt-0.5">Promos</span>
      </button>

      <button 
        onClick={() => onSelectView('support')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all ${
          currentView === 'support' 
            ? 'text-[#d4af37] bg-[#2a2a2a]' 
            : 'text-[#d0c5af] hover:text-[#f2ca50]'
        }`}
      >
        <span className={`material-symbols-outlined text-xl ${currentView === 'support' ? 'icon-fill' : ''}`}>support_agent</span>
        <span className="text-[11px] font-semibold tracking-wider uppercase mt-0.5">Support</span>
      </button>
    </nav>
  );
};
