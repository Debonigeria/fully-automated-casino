import React, { useState } from 'react';
import { ViewMode, GameId, Transaction, RiskAlert, RGLimits } from './types';
import { 
  INITIAL_TRANSACTIONS, 
  INITIAL_RISK_ALERTS, 
  INITIAL_SYSTEM_HEALTH, 
  INITIAL_RG_LIMITS 
} from './data/mockData';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { LobbyView } from './components/LobbyView';
import { WalletView } from './components/WalletView';
import { ResponsibleGamingView } from './components/ResponsibleGamingView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { GameModal } from './components/GameModal';
import { DepositModal } from './components/DepositModal';
import { WithdrawModal } from './components/WithdrawModal';
import { RiskReviewModal } from './components/RiskReviewModal';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('lobby');
  const [balance, setBalance] = useState<number>(24500.00);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [riskAlerts, setRiskAlerts] = useState<RiskAlert[]>(INITIAL_RISK_ALERTS);
  const [systemHealth] = useState(INITIAL_SYSTEM_HEALTH);
  const [rgLimits, setRgLimits] = useState<RGLimits>(INITIAL_RG_LIMITS);

  // Modals state
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [depositOpen, setDepositOpen] = useState<boolean>(false);
  const [withdrawOpen, setWithdrawOpen] = useState<boolean>(false);
  const [reviewAlert, setReviewAlert] = useState<RiskAlert | null>(null);

  // Handle live balance updates from game wins/bets
  const handleUpdateBalanceFromGame = (
    newBalance: number, 
    txDetails: { type: 'win' | 'bet'; amount: number; method: string }
  ) => {
    setBalance(newBalance);
    const newTx: Transaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: txDetails.type,
      amount: txDetails.amount,
      status: 'completed',
      date: 'Just Now',
      method: txDetails.method
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Handle deposit
  const handleDeposit = (amount: number, method: string) => {
    setBalance(prev => prev + amount);
    setRgLimits(prev => ({
      ...prev,
      netDeposit7Days: prev.netDeposit7Days + amount
    }));
    const newTx: Transaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'deposit',
      amount,
      status: 'completed',
      date: 'Just Now',
      method
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Handle withdrawal
  const handleWithdraw = (amount: number, method: string) => {
    setBalance(prev => Math.max(0, prev - amount));
    const newTx: Transaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'withdrawal',
      amount,
      status: 'completed',
      date: 'Just Now',
      method
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Handle risk alert resolution
  const handleResolveAlert = (alertId: string, action: 'approved' | 'frozen' | 'dismissed') => {
    setRiskAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-sans antialiased flex flex-col selection:bg-[#d4af37]/30 selection:text-[#f2ca50]">
      {/* Top AppBar */}
      <Header 
        balance={balance}
        currentView={currentView}
        onSelectView={setCurrentView}
        onOpenDeposit={() => setDepositOpen(true)}
      />

      {/* Main App Body with Sidebar on Desktop */}
      <div className="flex-1 flex pt-16">
        {/* Persistent Desktop Navigation Sidebar */}
        <Sidebar 
          currentView={currentView}
          onSelectView={setCurrentView}
          riskAlertCount={riskAlerts.length}
        />

        {/* Content Canvas */}
        <main className="flex-1 px-4 md:px-8 md:pl-[350px] pt-6 transition-all duration-200">
          {currentView === 'lobby' && (
            <LobbyView 
              onPlayGame={(gameId) => setActiveGameId(gameId)}
              onManageLimits={() => setCurrentView('promos')}
            />
          )}

          {currentView === 'wallet' && (
            <WalletView 
              balance={balance}
              transactions={transactions}
              onOpenDeposit={() => setDepositOpen(true)}
              onOpenWithdraw={() => setWithdrawOpen(true)}
            />
          )}

          {(currentView === 'promos' || currentView === 'support') && (
            <ResponsibleGamingView 
              limits={rgLimits}
              onUpdateLimits={(newLimits) => setRgLimits(prev => ({ ...prev, ...newLimits }))}
            />
          )}

          {currentView === 'admin' && (
            <AdminDashboardView 
              alerts={riskAlerts}
              systemHealth={systemHealth}
              onReviewAlert={(alert) => setReviewAlert(alert)}
              onExitAdmin={() => setCurrentView('lobby')}
            />
          )}
        </main>
      </div>

      {/* Persistent Mobile Bottom Navigation Shell */}
      <BottomNav 
        currentView={currentView}
        onSelectView={setCurrentView}
      />

      {/* Modals */}
      {activeGameId && (
        <GameModal 
          gameId={activeGameId}
          balance={balance}
          onUpdateBalance={handleUpdateBalanceFromGame}
          onClose={() => setActiveGameId(null)}
        />
      )}

      {depositOpen && (
        <DepositModal 
          balance={balance}
          dailyLimit={rgLimits.dailyDepositLimit}
          onDeposit={handleDeposit}
          onClose={() => setDepositOpen(false)}
        />
      )}

      {withdrawOpen && (
        <WithdrawModal 
          balance={balance}
          onWithdraw={handleWithdraw}
          onClose={() => setWithdrawOpen(false)}
        />
      )}

      {reviewAlert && (
        <RiskReviewModal 
          alert={reviewAlert}
          onResolve={handleResolveAlert}
          onClose={() => setReviewAlert(null)}
        />
      )}
    </div>
  );
}
