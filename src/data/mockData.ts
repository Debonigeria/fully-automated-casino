import { GameItem, RiskAlert, Transaction, SystemHealthItem, RGLimits } from '../types';

export const GAMES_DATA: GameItem[] = [
  {
    id: 'roulette',
    title: 'Grand Roulette Royale',
    category: 'Table Games',
    badge: 'HOT',
    hot: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQ8mdmHQoueBjuha11XO3tbevXOUHwjyM0MvRqQPZ9cQJshHDmCa7RmUuxgyhdN_pWHap1MF6hMkA41X60VA8MS13PxUWtqsN3gsrsi8F2rpbfeYLrD5bam7hEY2DsPhz9nO3bKAx6j7-ojZUjuXgd-vVCAfxJS5HuInvwZ009DQTG1EJMAguIE5QF8VxDXl1FLZBQkywRfEXX0TAf--AscGxqMWs1jf0aQkNJUfR9-6iHHeqPBYiF7Q',
    description: 'Experience the ultimate high-roller table with luxury European roulette rules and live physics.',
    minBet: 10,
    maxBet: 50000,
    rtp: '97.3%'
  },
  {
    id: 'slots',
    title: 'Golden Vault Slots',
    category: 'Slots',
    badge: 'VIP',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxNhmVOBVV20sojRxDyIFY7ElkKnxHB-TRqDplm6-UlDQm5WHW8AryAYXRQU0IszS5OvjZ-Y1xadH41jqjgQJ1fpr5P5VlKvAmGkdKdWR4Quo_N1XNChp_ohFtJaBn0LDYvffk6AJDHmD7Jbx59bRFbyrGzTPEloUnZUFKvHIDG_mJWYshkbePqYLpWp9mNJFRnZW1yhzg7N_fE3yfH92s82PMIErARclrECJSx0re86rU6RVoAuSoIQ',
    description: 'High volatility 5x3 obsidian reels with multiplier wild symbols and progressive gold vault feature.',
    minBet: 5,
    maxBet: 2500,
    rtp: '96.8%'
  },
  {
    id: 'blackjack',
    title: 'Live Blackjack VIP',
    category: 'Live Dealer',
    badge: 'LIVE',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCAL8YOyeEaNbQTZ_SWaH2yqyN2g2hpj-54Q_imNtG_WHgKhfp_4JxcxMDvKbhELVlJz3euODA47X8HIVznYZXFz3EWMdClo1b5SB7MJxM5pwzXQ2cv25LLuxH6PP2eyKMNFaeEnQPenVtx2rEyDof3zqSK7yNYQVtlfmYyetfuKQm0-fVm-gYNir-g2Qq6KAKPp1Csq4mO9f5UJBhnATtekvDCB5GUUgpZeDEJ1urXxVPu5PK9P2ZDw',
    description: 'Private 1-on-1 VIP table dealt by elite croupiers with perfect pairs and 21+3 side bets.',
    minBet: 50,
    maxBet: 100000,
    rtp: '99.5%'
  },
  {
    id: 'baccarat',
    title: 'Baccarat Noir',
    category: 'Table Games',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADa9C5TpU-umw6u2OQE6w27yd7CIQQlaASKonM0coMzn9hnettVSSEjMviSo1KPyEZXh1nDQQjZo_hwCf6QEJkbD0xdmpnGq0eb5tyXrzQxoAAUWJk-t7OVu0M_XrWTMqeU7Gfr0OSF4c6fByDgzXatwIK95FH7gyMrmsoiXd4y5SHZzorDvjAo0Y2E45KVVLAMNIAzrppwFUa05knPZKC67TSqezJf5yg1u8jqf5BDYbMXU1mfqJIig',
    description: 'High-stakes Punto Banco with no-commission options, dragon bonus, and real-time squeeze cards.',
    minBet: 100,
    maxBet: 250000,
    rtp: '98.9%'
  },
  {
    id: 'craps',
    title: 'High Roller Craps',
    category: 'Table Games',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFn0ga4bRb0gJ0mrNr4Z0ycFLGbYCxy7p58RNio8iwTRiwzCR39EhOzvtwUmMRP_qrzbt4Y44jj60djpKCHn6i6iQ3hzpTI9QPO0TKVDVOLAmhfNT10erNdnK6IOkq4iVEghTZo7UdBNg0T8B8XX0LqHpdjYF5gHEm1ZlwnN7kbVgO7Kpw7cbtFgq0ZXe-jv0T_HrepT-CiGI7_M8QeQQwr7qafbhHS8Hi4XBtqX0QBYK902eU2Gqv3Q',
    description: 'Fast-paced precision dice table featuring odds up to 100x and live roll analytics.',
    minBet: 25,
    maxBet: 50000,
    rtp: '98.6%'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'TX-9021', type: 'deposit', amount: 5000, status: 'completed', date: 'Today, 14:22', method: 'Instant Bank Wire' },
  { id: 'TX-9018', type: 'win', amount: 12400, status: 'completed', date: 'Yesterday, 22:15', method: 'Grand Roulette' },
  { id: 'TX-8994', type: 'withdrawal', amount: 2000, status: 'completed', date: 'Aug 10, 2026', method: 'Crypto (USDT)' },
  { id: 'TX-8910', type: 'deposit', amount: 10000, status: 'completed', date: 'Aug 08, 2026', method: 'VIP Platinum Card' },
  { id: 'TX-8845', type: 'win', amount: 8900, status: 'completed', date: 'Aug 05, 2026', method: 'Live Blackjack' },
];

export const INITIAL_RISK_ALERTS: RiskAlert[] = [
  {
    id: '#RQ-0921',
    playerId: 'U-88201A',
    triggerEvent: 'Potential Multi-Account Detected',
    details: 'IP match with blocked user account (IP: 192.168.1.104). Rapid succession bet attempt on high-tier table.',
    riskLevel: 'CRITICAL',
    timeAgo: '2 mins ago',
    status: 'pending'
  },
  {
    id: '#RQ-0920',
    playerId: 'U-992B1C',
    triggerEvent: 'Erratic Betting Pattern',
    details: '10x average stake increase in 5m window ($500 -> $5,000 per hand). Loss streak trigger active.',
    riskLevel: 'HIGH',
    timeAgo: '15 mins ago',
    status: 'pending'
  },
  {
    id: '#RQ-0919',
    playerId: 'U-110A4D',
    triggerEvent: 'Unusual Withdrawal Request',
    details: 'First withdrawal > $10,000 requested within 1 hour of registration and deposit.',
    riskLevel: 'MEDIUM',
    timeAgo: '42 mins ago',
    status: 'pending'
  }
];

export const INITIAL_SYSTEM_HEALTH: SystemHealthItem[] = [
  { name: 'Game Servers', icon: 'dns', status: 'Operational', metric: '99.99% Uptime' },
  { name: 'Payment Gateway', icon: 'account_balance_wallet', status: 'Operational', metric: 'Operational' },
  { name: 'KYC Provider API', icon: 'api', status: 'Degraded', metric: 'Degraded (Lat: 420ms)' }
];

export const INITIAL_RG_LIMITS: RGLimits = {
  dailyDepositLimit: 1000,
  depositLimitActive: true,
  sessionLimitMinutes: 60,
  sessionLimitActive: false,
  timePlayedTodayMinutes: 45,
  netDeposit7Days: 450,
  riskStatus: 'Safe & Balanced',
  selfExclusionActive: false
};

export const USER_AVATAR = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2iUQ3k96RDLGMxH9WICIFmlQKkFoVPce3zLv-L1-2ZX13VPKH1_-OGFfunA09jDmIG8unGKG2ifHPpki7i_msMl46BDgg0m63GY7M8u_IU-gzAC7SJdLEbZk6K2jXTRF0SAFSwD4dmBvjmZCmLFlO3xn1e7mGl0OI2vML-GeV7wbvGAJ-aQ7xVdBEKsVmtFqims2M_gtdPklKspvRYEmFU-QRH9U0lSjSzAPq-kkrCWkdk3mm1p15OQ';

export const ADMIN_AVATAR = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzqwQcjeuZvhNO1S4GWqp--hMZDhO7hknouVS_8P_Bq7IWNAd0JE5hw0lgoi_OrE9ILRqN0d7toawCj3fIf48rsjMbKM5RIpNCUTYYCadcmODEnBEvXMDg9tV8sflo8VMKfS5lMrcbAm0ESKMu1JNBHYWz6akr1eP9YRSleOME1bIH3V0eLCQIYoUBbpeVdOioDwWFzOehGabG4GJVBXRGCXqLMUD0ynYjfrXjOENucZqqFJIHyxF_Qg';

export const RG_BG_PATTERN = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1NuPNaR-4IdvcdAng2AcQEz8PKddtEV0bfHexPdC8HjAzR71Y5SCoWqJKEqdOHMs-yED7MqMZXyFVBQZncDEIiAu4yQFKND85aUkh5s1DH2WGVPy7BE-TvZ-7A6eUP3zOldzVp1rnKIpFoWn0YO5i5t0YW28OzJH4S5wmk6eMo5RGIDqtt855HkI5y0WY9T_D4iOlmzeiXxxGblRMCwsRWRHpgz28SpRzgug0u5cwxcmRqkQLMtoCZg';
