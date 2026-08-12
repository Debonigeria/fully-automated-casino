export type ViewMode = 'lobby' | 'wallet' | 'promos' | 'support' | 'admin';

export type GameId = 'roulette' | 'slots' | 'blackjack' | 'baccarat' | 'craps';

export interface GameItem {
  id: GameId;
  title: string;
  category: 'Slots' | 'Table Games' | 'Live Dealer';
  badge?: string;
  image: string;
  description: string;
  minBet: number;
  maxBet: number;
  rtp: string;
  hot?: boolean;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'win' | 'bet' | 'bonus';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  method?: string;
}

export interface RiskAlert {
  id: string;
  playerId: string;
  triggerEvent: string;
  details: string;
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  timeAgo: string;
  status: 'pending' | 'reviewed' | 'escalated' | 'dismissed';
}

export interface SystemHealthItem {
  name: string;
  icon: string;
  status: 'Operational' | 'Degraded' | 'Offline';
  metric: string;
}

export interface RGLimits {
  dailyDepositLimit: number;
  depositLimitActive: boolean;
  sessionLimitMinutes: number;
  sessionLimitActive: boolean;
  timePlayedTodayMinutes: number;
  netDeposit7Days: number;
  riskStatus: 'Safe & Balanced' | 'Moderate Attention' | 'High Risk';
  selfExclusionActive: boolean;
}
