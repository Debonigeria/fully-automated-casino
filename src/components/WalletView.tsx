import React, { useState } from 'react';
import { Transaction } from '../types';

interface WalletViewProps {
  balance: number;
  transactions: Transaction[];
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
}

export const WalletView: React.FC<WalletViewProps> = ({
  balance,
  transactions,
  onOpenDeposit,
  onOpenWithdraw
}) => {
  const [filter, setFilter] = useState<'all' | 'deposit' | 'withdrawal' | 'win'>('all');

  const filteredTx = transactions.filter(tx => filter === 'all' || tx.type === filter);

  return (
    <div className="flex flex-col gap-8 w-full max-w-[1280px] mx-auto pb-24 md:pb-12">
      {/* Wallet Header & Balance Panel */}
      <section className="glass-panel rounded-xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-2xl">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

        <div className="z-10">
          <h1 className="font-display text-xl md:text-2xl text-[#e5e2e1] mb-3">Total Balance</h1>
          <div className="font-display font-bold text-3xl md:text-5xl text-[#d4af37] tabular-nums border-l-4 border-[#d4af37] pl-4">
            ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-2 mt-4 text-[#d0c5af] text-sm">
            <span className="material-symbols-outlined text-base text-[#d4af37]">verified_user</span>
            <span>Identity verified. Jurisdiction confirmed.</span>
          </div>
        </div>

        <div className="flex gap-4 z-10 w-full md:w-auto">
          <button 
            onClick={onOpenDeposit}
            className="flex-1 md:flex-none bg-[#d4af37] text-[#554300] font-bold text-base py-3.5 px-8 rounded-lg hover:bg-[#f2ca50] transition-colors flex items-center justify-center gap-2 shadow-lg active:scale-95"
          >
            <span className="material-symbols-outlined">add_circle</span>
            Deposit
          </button>

          <button 
            onClick={onOpenWithdraw}
            className="flex-1 md:flex-none border border-[#d4af37] text-[#d4af37] font-bold text-base py-3.5 px-8 rounded-lg hover:bg-[#d4af37]/10 transition-colors flex items-center justify-center gap-2 active:scale-95"
          >
            <span className="material-symbols-outlined">account_balance</span>
            Withdraw
          </button>
        </div>
      </section>

      {/* Transaction History & Payment Accounts */}
      <section className="bg-[#1c1b1b] border border-white/5 rounded-xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="font-display font-bold text-xl text-[#e5e2e1]">Transaction History</h2>
            <p className="text-sm text-[#d0c5af]">Real-time audit log of deposits, payouts, and game winnings.</p>
          </div>

          <div className="flex gap-2 overflow-x-auto hide-scrollbar w-full sm:w-auto">
            {(['all', 'deposit', 'withdrawal', 'win'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
                  filter === type
                    ? 'bg-[#d4af37] text-[#131313]'
                    : 'bg-[#2a2a2a] text-[#d0c5af] hover:text-[#e5e2e1]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[#d0c5af] text-xs uppercase tracking-wider font-semibold">
                <th className="py-3 px-3">Transaction ID</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Method / Game</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3 text-right">Amount</th>
                <th className="py-3 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredTx.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#201f1f] transition-colors">
                  <td className="py-4 px-3 font-mono text-xs text-[#d4af37]">{tx.id}</td>
                  <td className="py-4 px-3 capitalize font-medium">
                    <span className={`inline-flex items-center gap-1.5 ${
                      tx.type === 'deposit' ? 'text-green-400' :
                      tx.type === 'win' ? 'text-[#f2ca50]' :
                      tx.type === 'withdrawal' ? 'text-amber-400' : 'text-gray-300'
                    }`}>
                      <span className="material-symbols-outlined text-base">
                        {tx.type === 'deposit' ? 'download' :
                         tx.type === 'win' ? 'emoji_events' :
                         tx.type === 'withdrawal' ? 'upload' : 'casino'}
                      </span>
                      {tx.type}
                    </span>
                  </td>
                  <td className="py-4 px-3 text-[#d0c5af]">{tx.method || 'Internal Wallet'}</td>
                  <td className="py-4 px-3 text-xs text-[#d0c5af]">{tx.date}</td>
                  <td className={`py-4 px-3 text-right font-bold font-mono ${
                    tx.type === 'withdrawal' || tx.type === 'bet' ? 'text-red-400' : 'text-green-400'
                  }`}>
                    {tx.type === 'withdrawal' || tx.type === 'bet' ? '-' : '+'}${tx.amount.toLocaleString()}
                  </td>
                  <td className="py-4 px-3 text-right">
                    <span className="bg-green-500/10 text-green-400 border border-green-500/20 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
