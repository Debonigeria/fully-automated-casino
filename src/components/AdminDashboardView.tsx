import React, { useState } from 'react';
import { RiskAlert, SystemHealthItem } from '../types';
import { ADMIN_AVATAR } from '../data/mockData';

interface AdminDashboardViewProps {
  alerts: RiskAlert[];
  systemHealth: SystemHealthItem[];
  onReviewAlert: (alert: RiskAlert) => void;
  onExitAdmin: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  alerts,
  systemHealth,
  onReviewAlert,
  onExitAdmin
}) => {
  const [activeTab, setActiveTab] = useState<'alerts' | 'players' | 'kyc' | 'financials' | 'health'>('alerts');

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#131313] text-[#e5e2e1] pb-24 md:pb-12">
      {/* Admin Top Banner */}
      <div className="bg-[#1c1b1b] border-b border-white/10 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ffb4ab]">admin_panel_settings</span>
            <h1 className="font-display font-bold text-xl text-[#f2ca50]">Compliance Officer Dashboard</h1>
          </div>
          <p className="text-xs text-[#d0c5af]">Real-time AML, Responsible Gaming & Risk Mitigation Engine</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-[#201f1f] px-3.5 py-1.5 rounded-full border border-white/5">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#d4af37]/30">
              <img src={ADMIN_AVATAR} alt="Admin J. Doe" className="w-full h-full object-cover" />
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#d0c5af] uppercase block">Logged in as</span>
              <span className="text-xs font-bold text-[#e5e2e1]">Admin J. Doe</span>
            </div>
          </div>

          <button 
            onClick={onExitAdmin}
            className="bg-[#2a2a2a] text-[#e5e2e1] border border-white/10 hover:border-[#d4af37] px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            Exit Admin
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-[1280px] w-full mx-auto p-4 md:p-8 space-y-8">
        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stat 1 */}
          <div className="bg-[#1c1b1b] border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-[#d4af37]/30 transition-colors shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-medium text-[#d0c5af]">24h Revenue</h3>
              <span className="material-symbols-outlined text-[#d4af37]">payments</span>
            </div>
            <p className="font-display font-bold text-3xl text-[#e5e2e1]">$1,245,890</p>
            <div className="flex items-center gap-1 mt-2 text-[#f2ca50] text-xs font-semibold">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span>+4.2% vs yesterday</span>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="bg-[#1c1b1b] border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-[#d4af37]/30 transition-colors shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-medium text-[#d0c5af]">Active Players</h3>
              <span className="material-symbols-outlined text-[#d0c5af]">group</span>
            </div>
            <p className="font-display font-bold text-3xl text-[#e5e2e1]">14,203</p>
            <div className="flex items-center gap-1 mt-2 text-[#d0c5af] text-xs">
              <span className="material-symbols-outlined text-sm">trending_flat</span>
              <span>Stable concurrent session</span>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="bg-[#1c1b1b] border border-[#ffb4ab]/30 rounded-xl p-6 relative overflow-hidden shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-medium text-[#ffb4ab]">Active RG Alerts</h3>
              <span className="material-symbols-outlined text-[#ffb4ab]">warning</span>
            </div>
            <p className="font-display font-bold text-3xl text-[#ffb4ab]">{alerts.length}</p>
            <div className="flex items-center gap-1 mt-2 text-[#ffb4ab] text-xs font-bold">
              <span className="material-symbols-outlined text-sm">priority_high</span>
              <span>Requires Immediate Review</span>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="bg-[#1c1b1b] border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-[#d4af37]/30 transition-colors shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-medium text-[#d0c5af]">Pending KYC</h3>
              <span className="material-symbols-outlined text-[#d0c5af]">fact_check</span>
            </div>
            <p className="font-display font-bold text-3xl text-[#e5e2e1]">42</p>
            <div className="flex items-center gap-1 mt-2 text-[#d4af37] text-xs">
              <span className="material-symbols-outlined text-sm">schedule</span>
              <span>Avg review time: 1.2h</span>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Risk Queue Table (Spans 2 cols) */}
          <div className="lg:col-span-2 bg-[#1c1b1b] border border-white/10 rounded-xl p-6 shadow-2xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="font-display font-bold text-xl text-[#e5e2e1] mb-1">Risk Queue</h2>
                <p className="text-xs text-[#d0c5af]">High-priority risk triggers requiring officer sign-off.</p>
              </div>

              <div className="flex gap-2">
                <span className="bg-[#ffb4ab]/10 text-[#ffb4ab] border border-[#ffb4ab]/20 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">shield</span>
                  {alerts.filter(a => a.status === 'pending').length} Pending
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[#d0c5af] text-xs uppercase tracking-wider font-semibold">
                    <th className="py-3 px-3">Alert ID / Time</th>
                    <th className="py-3 px-3">Player ID</th>
                    <th className="py-3 px-3">Trigger Event</th>
                    <th className="py-3 px-3">Risk Level</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {alerts.map((alert) => (
                    <tr key={alert.id} className="hover:bg-[#201f1f] transition-colors">
                      <td className="py-4 px-3">
                        <div className="font-mono text-xs text-[#d4af37] font-bold">{alert.id}</div>
                        <div className="text-[11px] text-[#d0c5af]">{alert.timeAgo}</div>
                      </td>
                      <td className="py-4 px-3">
                        <div className="flex items-center gap-1.5 font-mono text-xs text-[#e5e2e1]">
                          <span className="material-symbols-outlined text-sm text-[#d0c5af]">person</span>
                          {alert.playerId}
                        </div>
                      </td>
                      <td className="py-4 px-3">
                        <span className="font-semibold text-[#e5e2e1] block">{alert.triggerEvent}</span>
                        <span className="text-xs text-[#d0c5af] line-clamp-1">{alert.details}</span>
                      </td>
                      <td className="py-4 px-3">
                        <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
                          alert.riskLevel === 'CRITICAL' ? 'bg-[#ffb4ab]/10 text-[#ffb4ab] border border-[#ffb4ab]/30' :
                          alert.riskLevel === 'HIGH' ? 'bg-[#ffbf00]/10 text-[#ffbf00] border border-[#ffbf00]/30' :
                          'bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30'
                        }`}>
                          {alert.riskLevel}
                        </span>
                      </td>
                      <td className="py-4 px-3 text-right">
                        <button 
                          onClick={() => onReviewAlert(alert)}
                          className="bg-[#d4af37] text-[#131313] font-bold text-xs px-3.5 py-1.5 rounded-md hover:bg-[#f2ca50] transition-colors active:scale-95 shadow-sm"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: System Health & Live Activity */}
          <div className="space-y-8">
            {/* System Health */}
            <div className="bg-[#1c1b1b] border border-white/10 rounded-xl p-6 shadow-2xl">
              <h2 className="font-display font-bold text-lg text-[#e5e2e1] mb-4 flex items-center justify-between">
                <span>System Health</span>
                <span className="material-symbols-outlined text-[#d4af37]">monitor_heart</span>
              </h2>

              <div className="space-y-3">
                {systemHealth.map((item) => (
                  <div key={item.name} className="flex justify-between items-center p-3 rounded-lg bg-[#201f1f] border border-white/5">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#d4af37]">{item.icon}</span>
                      <span className="text-sm font-medium text-[#e5e2e1]">{item.name}</span>
                    </div>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded font-bold ${
                      item.status === 'Operational' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                      item.status === 'Degraded' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-red-500/10 text-red-400'
                    }`}>
                      {item.metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Activity GGR Chart */}
            <div className="bg-[#1c1b1b] border border-white/10 rounded-xl p-6 shadow-2xl flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-display font-bold text-lg text-[#e5e2e1]">Live Activity (GGR)</h2>
                <span className="text-xs text-[#d4af37] font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  Live
                </span>
              </div>

              {/* Simulated Chart Bars */}
              <div className="h-40 flex items-end justify-between gap-2 border-b border-white/10 pt-4 pb-2">
                {[
                  { hour: '18:00', height: '40%', val: '$31k' },
                  { hour: '19:00', height: '60%', val: '$38k' },
                  { hour: '20:00', height: '35%', val: '$29k' },
                  { hour: '21:00', height: '90%', val: '$52k', peak: true },
                  { hour: '22:00', height: '50%', val: '$34k' },
                  { hour: '23:00', height: '65%', val: '$41k' }
                ].map((bar) => (
                  <div key={bar.hour} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                    <div 
                      className={`w-full rounded-t-sm transition-all duration-300 ${
                        bar.peak ? 'bg-[#d4af37]' : 'bg-[#353534] group-hover:bg-[#d4af37]/70'
                      }`}
                      style={{ height: bar.height }}
                    />
                    <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity bg-[#131313] text-[#f2ca50] text-[10px] font-bold px-1.5 py-0.5 rounded border border-white/10 whitespace-nowrap z-10 pointer-events-none">
                      {bar.val}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[11px] text-[#d0c5af] mt-2 font-mono">
                <span>18:00</span>
                <span>19:00</span>
                <span>20:00</span>
                <span>21:00</span>
                <span>22:00</span>
                <span>23:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
