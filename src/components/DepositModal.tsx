import React, { useState } from 'react';

interface DepositModalProps {
  onDeposit: (amount: number, method: string) => void;
  onClose: () => void;
  dailyLimit: number;
}

export const DepositModal: React.FC<DepositModalProps> = ({
  onDeposit,
  onClose,
  dailyLimit
}) => {
  const [amount, setAmount] = useState<number>(1000);
  const [method, setMethod] = useState<string>('Instant Bank Wire');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;
    onDeposit(amount, method);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#1c1b1b] border border-[#d4af37]/40 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="bg-[#131313] p-4 px-6 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2 text-[#d4af37]">
            <span className="material-symbols-outlined">add_circle</span>
            <h2 className="font-display font-bold text-lg text-[#e5e2e1]">Deposit Funds</h2>
          </div>
          <button onClick={onClose} className="text-[#d0c5af] hover:text-[#e5e2e1] bg-[#353534] p-1.5 rounded-full">
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#d0c5af] mb-2">
              Select Deposit Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'Instant Bank Wire', icon: 'account_balance' },
                { name: 'Crypto (USDT / BTC)', icon: 'currency_bitcoin' },
                { name: 'VIP Platinum Card', icon: 'credit_card' },
                { name: 'Apple / Google Pay', icon: 'smartphone' }
              ].map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setMethod(m.name)}
                  className={`p-3 rounded-xl border text-left flex flex-col gap-2 transition-all ${
                    method === m.name 
                      ? 'bg-[#d4af37]/10 border-[#d4af37] text-[#f2ca50]' 
                      : 'bg-[#201f1f] border-white/5 text-[#d0c5af] hover:border-[#d4af37]/50'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl text-[#d4af37]">{m.icon}</span>
                  <span className="text-xs font-bold leading-tight">{m.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <label className="font-bold uppercase tracking-wider text-[#d0c5af]">Deposit Amount ($)</label>
              <span className="text-[#d4af37]">Daily Limit: ${dailyLimit.toLocaleString()}</span>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d0c5af] font-bold text-lg">$</span>
              <input
                type="number"
                min="10"
                max={dailyLimit}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-[#131313] border border-white/10 focus:border-[#d4af37] text-[#e5e2e1] font-bold rounded-xl pl-9 pr-4 py-3.5 text-xl"
              />
            </div>
          </div>

          <div className="flex gap-2">
            {[500, 1000, 2500, 5000].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => setAmount(quick)}
                className="flex-1 py-1.5 bg-[#2a2a2a] hover:bg-[#353534] border border-white/5 rounded text-xs font-bold text-[#e5e2e1]"
              >
                +${quick}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-[#d4af37] text-[#131313] font-bold text-base py-3.5 rounded-xl hover:bg-[#f2ca50] transition-colors shadow-lg active:scale-98"
          >
            CONFIRM DEPOSIT (${amount.toLocaleString()})
          </button>
        </form>
      </div>
    </div>
  );
};
