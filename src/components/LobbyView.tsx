import React, { useState } from 'react';
import { GameId, GameItem } from '../types';
import { GAMES_DATA } from '../data/mockData';

interface LobbyViewProps {
  onPlayGame: (gameId: GameId) => void;
  onManageLimits: () => void;
}

export const LobbyView: React.FC<LobbyViewProps> = ({
  onPlayGame,
  onManageLimits
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Games');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All Games', 'Slots', 'Table Games', 'Live Dealer'];

  const filteredGames = GAMES_DATA.filter(game => {
    const matchesCategory = selectedCategory === 'All Games' || game.category === selectedCategory;
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredGame = GAMES_DATA.find(g => g.id === 'roulette') || GAMES_DATA[0];
  const standardGames = filteredGames.filter(g => g.id !== 'roulette');

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1280px] mx-auto pb-24 md:pb-12">
      {/* Responsible Gambling Active Banner */}
      <section className="w-full bg-[#2a2a2a] border border-[#4d4635] rounded-xl p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#ffdfa0] text-2xl">health_and_safety</span>
          <div className="flex flex-col">
            <span className="font-semibold text-lg text-[#e5e2e1]">Safe Play Limits Active</span>
            <span className="text-sm text-[#d0c5af]/80">You have set a daily deposit limit.</span>
          </div>
        </div>
        <button 
          onClick={onManageLimits}
          className="bg-transparent border border-[#d4af37] text-[#d4af37] font-semibold text-sm px-4 py-2 rounded-lg hover:bg-[#d4af37]/10 transition-colors"
        >
          Manage
        </button>
      </section>

      {/* Search and Filter Section */}
      <section className="flex flex-col md:flex-row gap-4 items-center justify-between w-full">
        {/* Search Bar */}
        <div className="relative w-full md:max-w-md">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#d0c5af]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search games..."
            className="w-full bg-[#1c1b1b] border border-[#4d4635] rounded-full py-3 pl-11 pr-4 text-[#e5e2e1] text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] placeholder:text-[#d0c5af]/50 shadow-inner"
          />
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all shadow-md ${
                selectedCategory === cat
                  ? 'bg-[#d4af37] text-[#131313] font-bold'
                  : 'bg-[#1c1b1b] border border-[#4d4635] text-[#e5e2e1] hover:border-[#d4af37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Popular Games Header */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <h2 className="font-display font-bold text-xl md:text-2xl text-[#e5e2e1]">Popular Games</h2>
          <button 
            onClick={() => { setSelectedCategory('All Games'); setSearchQuery(''); }} 
            className="text-sm font-medium text-[#d4af37] hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Large Feature Card (Roulette) - only show if matches search/category */}
          {(selectedCategory === 'All Games' || selectedCategory === 'Table Games') && !searchQuery && (
            <div 
              onClick={() => onPlayGame(featuredGame.id)}
              className="col-span-2 row-span-2 group relative rounded-xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#d4af37] transition-all duration-300 bg-[#201f1f] min-h-[300px] md:min-h-[360px] shadow-2xl"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                style={{ backgroundImage: `url('${featuredGame.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/40 to-transparent" />
              
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className="bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 font-bold text-xs px-2.5 py-1 rounded backdrop-blur-md">
                  HOT
                </span>
                <span className="bg-[#131313]/80 text-[#e5e2e1] border border-white/10 text-xs px-2.5 py-1 rounded backdrop-blur-md">
                  RTP {featuredGame.rtp}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 p-6 flex flex-col gap-2 z-10 w-full">
                <h3 className="font-display font-bold text-xl md:text-2xl text-[#e5e2e1]">
                  {featuredGame.title}
                </h3>
                <p className="text-sm text-[#d0c5af] line-clamp-2 max-w-xl">
                  {featuredGame.description}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-[#d4af37] font-semibold">
                    Min Bet: ${featuredGame.minBet} | Max Bet: ${featuredGame.maxBet.toLocaleString()}
                  </span>
                  <button className="bg-[#d4af37] text-[#131313] font-bold text-xs px-4 py-2 rounded-lg group-hover:bg-[#f2ca50] transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">play_arrow</span>
                    Play Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Standard Game Cards */}
          {standardGames.map((game) => (
            <div
              key={game.id}
              onClick={() => onPlayGame(game.id)}
              className="col-span-1 row-span-1 group relative rounded-xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#d4af37] transition-all duration-300 bg-[#201f1f] aspect-square shadow-lg flex flex-col justify-end"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
                style={{ backgroundImage: `url('${game.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              
              {game.badge && (
                <div className="absolute top-2.5 left-2.5 z-10">
                  <span className="bg-[#131313]/80 text-[#d4af37] border border-[#d4af37]/30 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-md uppercase">
                    {game.badge}
                  </span>
                </div>
              )}

              <div className="relative z-10 p-4">
                <h3 className="font-display font-semibold text-base md:text-lg text-[#e5e2e1] leading-tight group-hover:text-[#f2ca50] transition-colors">
                  {game.title}
                </h3>
                <div className="mt-1 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[11px] text-[#d0c5af]">RTP {game.rtp}</span>
                  <span className="text-xs text-[#d4af37] font-bold flex items-center">
                    Play <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
