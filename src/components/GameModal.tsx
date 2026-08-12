import React, { useState } from 'react';
import { GameId } from '../types';
import { GAMES_DATA } from '../data/mockData';

interface GameModalProps {
  gameId: GameId;
  balance: number;
  onUpdateBalance: (newBalance: number, txDetails: { type: 'win' | 'bet'; amount: number; method: string }) => void;
  onClose: () => void;
}

export const GameModal: React.FC<GameModalProps> = ({
  gameId,
  balance,
  onUpdateBalance,
  onClose
}) => {
  const game = GAMES_DATA.find(g => g.id === gameId) || GAMES_DATA[0];
  const [betAmount, setBetAmount] = useState<number>(game.minBet);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [gameResult, setGameResult] = useState<string | null>(null);

  // Slots State
  const [reels, setReels] = useState<string[]>(['🎰', 'Vault', '777']);
  const slotSymbols = ['💰', '💎', '777', '👑', 'Vault', 'BAR'];

  // Roulette State
  const [selectedBetType, setSelectedBetType] = useState<'red' | 'black' | 'even' | 'odd'>('red');
  const [rouletteNumber, setRouletteNumber] = useState<number | null>(null);

  // Blackjack State
  const [playerCards, setPlayerCards] = useState<number[]>([]);
  const [dealerCards, setDealerCards] = useState<number[]>([]);
  const [inHand, setInHand] = useState<boolean>(false);

  // Spin Slots
  const handlePlaySlots = () => {
    if (balance < betAmount) {
      alert('Insufficient balance for this bet!');
      return;
    }

    setIsSpinning(true);
    setGameResult(null);

    // Deduct bet initial
    onUpdateBalance(balance - betAmount, { type: 'bet', amount: betAmount, method: game.title });

    let spins = 0;
    const interval = setInterval(() => {
      setReels([
        slotSymbols[Math.floor(Math.random() * slotSymbols.length)],
        slotSymbols[Math.floor(Math.random() * slotSymbols.length)],
        slotSymbols[Math.floor(Math.random() * slotSymbols.length)]
      ]);
      spins++;

      if (spins > 12) {
        clearInterval(interval);
        setIsSpinning(false);

        const finalReels = [
          slotSymbols[Math.floor(Math.random() * slotSymbols.length)],
          slotSymbols[Math.floor(Math.random() * slotSymbols.length)],
          slotSymbols[Math.floor(Math.random() * slotSymbols.length)]
        ];
        setReels(finalReels);

        // Check payout
        if (finalReels[0] === finalReels[1] && finalReels[1] === finalReels[2]) {
          const winAmount = betAmount * 15;
          setGameResult(`🎉 JACKPOT! 3x ${finalReels[0]} - Won $${winAmount.toLocaleString()}!`);
          onUpdateBalance(balance - betAmount + winAmount, { type: 'win', amount: winAmount, method: game.title });
        } else if (finalReels[0] === finalReels[1] || finalReels[1] === finalReels[2] || finalReels[0] === finalReels[2]) {
          const winAmount = betAmount * 3;
          setGameResult(`✨ Multiplier Match! Won $${winAmount.toLocaleString()}!`);
          onUpdateBalance(balance - betAmount + winAmount, { type: 'win', amount: winAmount, method: game.title });
        } else {
          setGameResult(`No match this spin. Try again!`);
        }
      }
    }, 100);
  };

  // Spin Roulette
  const handleSpinRoulette = () => {
    if (balance < betAmount) {
      alert('Insufficient balance!');
      return;
    }

    setIsSpinning(true);
    setGameResult(null);

    onUpdateBalance(balance - betAmount, { type: 'bet', amount: betAmount, method: game.title });

    setTimeout(() => {
      const landedNum = Math.floor(Math.random() * 37); // 0-36
      setRouletteNumber(landedNum);
      setIsSpinning(false);

      const isRed = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(landedNum);
      const isEven = landedNum !== 0 && landedNum % 2 === 0;

      let won = false;
      if (selectedBetType === 'red' && isRed) won = true;
      if (selectedBetType === 'black' && !isRed && landedNum !== 0) won = true;
      if (selectedBetType === 'even' && isEven) won = true;
      if (selectedBetType === 'odd' && !isEven && landedNum !== 0) won = true;

      if (won) {
        const winAmount = betAmount * 2;
        setGameResult(`🎯 Landed on ${landedNum} (${isRed ? 'RED' : landedNum === 0 ? 'GREEN 0' : 'BLACK'})! You Won $${winAmount.toLocaleString()}!`);
        onUpdateBalance(balance - betAmount + winAmount, { type: 'win', amount: winAmount, method: game.title });
      } else {
        setGameResult(`Landed on ${landedNum} (${isRed ? 'RED' : landedNum === 0 ? 'GREEN 0' : 'BLACK'}). Bet lost.`);
      }
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#1c1b1b] border border-[#d4af37]/40 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col relative">
        {/* Modal Header */}
        <div className="bg-[#131313] p-4 px-6 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#f2ca50]">casino</span>
            <div>
              <h2 className="font-display font-bold text-lg text-[#e5e2e1]">{game.title}</h2>
              <span className="text-xs text-[#d0c5af]">RTP: {game.rtp} | Min Bet: ${game.minBet}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-[#d0c5af] block uppercase">Live Balance</span>
              <span className="font-mono font-bold text-sm text-[#f2ca50]">${balance.toLocaleString()}</span>
            </div>
            <button 
              onClick={onClose}
              className="text-[#d0c5af] hover:text-[#e5e2e1] bg-[#353534] p-2 rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>
        </div>

        {/* Modal Main Game Stage */}
        <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-6 bg-gradient-to-b from-[#1c1b1b] to-[#131313]">
          {/* Game specifics */}
          {game.id === 'slots' && (
            <div className="w-full flex flex-col items-center gap-6">
              <div className="flex justify-center gap-4 bg-[#0e0e0e] border-2 border-[#d4af37] p-6 rounded-2xl shadow-inner w-full max-w-md">
                {reels.map((sym, idx) => (
                  <div key={idx} className="flex-1 bg-[#201f1f] border border-white/10 rounded-xl py-8 text-4xl sm:text-5xl flex items-center justify-center shadow-lg font-bold">
                    {sym}
                  </div>
                ))}
              </div>

              {gameResult && (
                <div className={`p-3 px-6 rounded-xl text-sm font-bold border ${
                  gameResult.includes('Won') ? 'bg-green-500/20 border-green-500 text-green-300' : 'bg-red-500/10 border-red-500/30 text-red-300'
                }`}>
                  {gameResult}
                </div>
              )}

              <button
                disabled={isSpinning}
                onClick={handlePlaySlots}
                className="w-full max-w-md bg-[#d4af37] text-[#131313] font-bold text-lg py-4 rounded-xl hover:bg-[#f2ca50] transition-all disabled:opacity-50 shadow-xl active:scale-98"
              >
                {isSpinning ? 'Vault Spinning...' : `SPIN VAULT ($${betAmount})`}
              </button>
            </div>
          )}

          {game.id === 'roulette' && (
            <div className="w-full flex flex-col items-center gap-6">
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-[#d4af37] bg-[#201f1f] flex items-center justify-center shadow-2xl overflow-hidden">
                <div className={`text-5xl font-bold font-mono transition-all duration-300 ${isSpinning ? 'animate-spin' : ''}`}>
                  {rouletteNumber !== null ? rouletteNumber : '🎲'}
                </div>
              </div>

              <div className="flex gap-3 w-full max-w-md justify-center">
                {(['red', 'black', 'even', 'odd'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedBetType(type)}
                    className={`flex-1 py-2.5 rounded-lg font-bold uppercase text-xs border transition-all ${
                      selectedBetType === type 
                        ? 'bg-[#d4af37] text-[#131313] border-[#d4af37]' 
                        : 'bg-[#2a2a2a] text-[#e5e2e1] border-white/10 hover:border-[#d4af37]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {gameResult && (
                <div className={`p-3 px-6 rounded-xl text-sm font-bold border ${
                  gameResult.includes('Won') ? 'bg-green-500/20 border-green-500 text-green-300' : 'bg-red-500/10 border-red-500/30 text-red-300'
                }`}>
                  {gameResult}
                </div>
              )}

              <button
                disabled={isSpinning}
                onClick={handleSpinRoulette}
                className="w-full max-w-md bg-[#d4af37] text-[#131313] font-bold text-lg py-4 rounded-xl hover:bg-[#f2ca50] transition-all disabled:opacity-50 shadow-xl"
              >
                {isSpinning ? 'Roulette Wheel Spinning...' : `SPIN ROULETTE ($${betAmount})`}
              </button>
            </div>
          )}

          {/* Default fallback table gameplay */}
          {game.id !== 'slots' && game.id !== 'roulette' && (
            <div className="w-full flex flex-col items-center gap-6">
              <div className="p-8 bg-[#0e0e0e] border border-[#d4af37]/30 rounded-2xl w-full max-w-md text-center">
                <span className="material-symbols-outlined text-5xl text-[#d4af37] mb-2">style</span>
                <h3 className="font-display font-bold text-xl text-[#e5e2e1]">{game.title} VIP Room</h3>
                <p className="text-xs text-[#d0c5af] mt-2">Private table connected to live dealer stream.</p>
              </div>

              <button
                onClick={() => {
                  if (balance < betAmount) { alert('Insufficient balance!'); return; }
                  onUpdateBalance(balance - betAmount, { type: 'bet', amount: betAmount, method: game.title });
                  setTimeout(() => {
                    const win = Math.random() > 0.4;
                    if (win) {
                      const amount = betAmount * 2;
                      setGameResult(`Hand Won! Payout: $${amount}`);
                      onUpdateBalance(balance + betAmount, { type: 'win', amount, method: game.title });
                    } else {
                      setGameResult(`Dealer takes hand. Better luck next deal!`);
                    }
                  }, 1200);
                }}
                className="w-full max-w-md bg-[#d4af37] text-[#131313] font-bold text-lg py-4 rounded-xl hover:bg-[#f2ca50]"
              >
                PLACE HAND BET (${betAmount})
              </button>

              {gameResult && (
                <div className="p-3 px-6 rounded-xl text-sm font-bold bg-white/5 border border-white/10 text-[#f2ca50]">
                  {gameResult}
                </div>
              )}
            </div>
          )}

          {/* Bet Amount Selector Controls */}
          <div className="w-full max-w-md pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#d0c5af]">Bet Size</span>
            <div className="flex gap-2">
              {[10, 50, 100, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setBetAmount(amt)}
                  className={`px-3 py-1 rounded text-xs font-bold border transition-colors ${
                    betAmount === amt 
                      ? 'bg-[#d4af37] text-[#131313] border-[#d4af37]' 
                      : 'bg-[#2a2a2a] text-[#d0c5af] border-white/5 hover:border-[#d4af37]'
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
