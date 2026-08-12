import React, { useState } from 'react';

interface WithdrawModalProps {
  balance: number;
  onWithdraw: (amount: number, method: string) => void;
  onClose: () => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({
  balance,
  onWithdraw,
  onClose
}) => {
  const [amount, setAmount] = useState<number>(Math.min(1000, balance));
  const [method, setMethod] = useState<string>('Crypto Wallet (USDT-TRC20)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0 || amount > balance) return;
    onWithdraw(amount, method);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#1c1b1b] border border-[#d4af37]/40 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="bg-[#131313] p-4 px-6 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2 text-[#d4af37]">
            <span className="material-symbols-outlined">account_balance</span>
            <h2 className="font-display font-bold text-lg text-[#e5e2e1]">Withdraw Payout</h2>
          </div>
          <button onClick={onClose} className="text-[#d0c5af] hover:text-[#e5e2e1] bg-[#353534] p-1.5 rounded-full">
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#d0c5af] mb-2">
              Select Payout Method
            </label>
            <div className="space-y-2">
              {[
                { name: 'Crypto Wallet (USDT-TRC20)', desc: 'Instant automated settlement' },
                { name: 'Express VIP Wire Transfer', desc: '1-3 business hours' },
                { name: 'Original Payment Card', desc: '1-2 business days' }
              ].map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setMethod(m.name)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    method === m.name 
                      ? 'bg-[#d4af37]/10 border-[#d4af37] text-[#f2ca50]' 
                      : 'bg-[#201f1f] border-white/5 text-[#d0c5af] hover:border-[#d4af37]/50'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">{m.name}</span>
                    <span className="text-[10px] text-[#d0c5af]">{m.desc}</span>
                  </div>
                  {method === m.name && (
                    <span className="material-symbols-outlined text-sm text-[#d4af37]">check_circle</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <label className="font-bold uppercase tracking-wider text-[#d0c5af]">Withdrawal Amount ($)</label>
              <span className="text-[#d4af37]">Available: ${balance.toLocaleString()}</span>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d0c5af] font-bold text-lg">$</span>
              <input
                type="number"
                min="50"
                max={balance}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-[#131313] border border-white/10 focus:border-[#d4af37] text-[#e5e2e1] font-bold rounded-xl pl-9 pr-4 py-3.5 text-xl"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={amount > balance || amount <= 0}
            className="w-full bg-[#d4af37] text-[#131313] font-bold text-base py-3.5 rounded-xl hover:bg-[#f2ca50] transition-colors shadow-lg disabled:opacity-50"
          >
            REQUEST WITHDRAWAL (${amount.toLocaleString()})
          </button>
        </form>
      </div>
    </div>
  );
};
