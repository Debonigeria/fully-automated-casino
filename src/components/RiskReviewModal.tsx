import React, { useState } from 'react';
import { RiskAlert } from '../types';

interface RiskReviewModalProps {
  alert: RiskAlert;
  onResolve: (alertId: string, action: 'approved' | 'frozen' | 'dismissed') => void;
  onClose: () => void;
}

export const RiskReviewModal: React.FC<RiskReviewModalProps> = ({
  alert,
  onResolve,
  onClose
}) => {
  const [notes, setNotes] = useState<string>('');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-[#1c1b1b] border border-[#ffb4ab]/40 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-[#131313] p-4 px-6 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2 text-[#ffb4ab]">
            <span className="material-symbols-outlined">warning</span>
            <h2 className="font-display font-bold text-lg text-[#e5e2e1]">Compliance Risk Audit</h2>
          </div>
          <button onClick={onClose} className="text-[#d0c5af] hover:text-[#e5e2e1] bg-[#353534] p-1.5 rounded-full">
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-sm">
          <div className="grid grid-cols-2 gap-4 bg-[#131313] p-4 rounded-xl border border-white/5">
            <div>
              <span className="text-xs text-[#d0c5af] block">Alert ID</span>
              <span className="font-mono font-bold text-[#d4af37]">{alert.id}</span>
            </div>
            <div>
              <span className="text-xs text-[#d0c5af] block">Player Subject</span>
              <span className="font-mono font-bold text-[#e5e2e1]">{alert.playerId}</span>
            </div>
            <div>
              <span className="text-xs text-[#d0c5af] block">Severity</span>
              <span className="font-bold text-[#ffb4ab]">{alert.riskLevel}</span>
            </div>
            <div>
              <span className="text-xs text-[#d0c5af] block">Triggered</span>
              <span className="text-[#e5e2e1]">{alert.timeAgo}</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[#e5e2e1] mb-1">Trigger Event: {alert.triggerEvent}</h4>
            <p className="text-xs text-[#d0c5af] bg-[#201f1f] p-3 rounded-lg border border-white/5 leading-relaxed">
              {alert.details}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#d0c5af] uppercase mb-2">Compliance Officer Notes</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add audit justification notes (optional)..."
              className="w-full bg-[#131313] border border-white/10 focus:border-[#d4af37] text-[#e5e2e1] rounded-lg p-3 text-xs"
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => { onResolve(alert.id, 'dismissed'); onClose(); }}
              className="flex-1 bg-[#353534] hover:bg-[#2a2a2a] text-[#e5e2e1] font-bold py-3 rounded-xl text-xs"
            >
              Dismiss (False Positive)
            </button>
            <button
              onClick={() => { onResolve(alert.id, 'approved'); onClose(); }}
              className="flex-1 bg-[#d4af37] hover:bg-[#f2ca50] text-[#131313] font-bold py-3 rounded-xl text-xs"
            >
              Clear & Approve
            </button>
            <button
              onClick={() => { onResolve(alert.id, 'frozen'); onClose(); }}
              className="flex-1 bg-[#ffb4ab] hover:bg-red-300 text-[#690005] font-bold py-3 rounded-xl text-xs"
            >
              Freeze Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
