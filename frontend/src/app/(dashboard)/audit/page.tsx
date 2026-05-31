'use client';

import { FileSearch, Filter, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

const auditRecords = [
  { id: 'AUD-001', time: '2025-01-15 14:32:05', action: 'TRADE', user: 'system', resource: 'Trade TRD-001', details: 'Executed LONG AAPL x50 at $195.20' },
  { id: 'AUD-002', time: '2025-01-15 14:32:03', action: 'DECISION', user: 'system', resource: 'Strategy EMA-Cross', details: 'Signal approved: confidence 78% > threshold 60%' },
  { id: 'AUD-003', time: '2025-01-15 14:30:00', action: 'FORECAST', user: 'system', resource: 'AAPL 24H', details: 'Forecast generated: Bullish $203.50 (58% conf)' },
  { id: 'AUD-004', time: '2025-01-15 10:00:00', action: 'PARAMETER_CHANGE', user: 'admin', resource: 'Risk Profile', details: 'Max drawdown limit changed: -8% → -10%' },
  { id: 'AUD-005', time: '2025-01-14 22:00:00', action: 'STRATEGY_CHANGE', user: 'system', resource: 'ATR Breakout', details: 'Strategy demoted: 3 consecutive losing weeks' },
  { id: 'AUD-006', time: '2025-01-14 09:15:00', action: 'TRADE', user: 'system', resource: 'Trade TRD-004', details: 'Closed SHORT ETH/USDT at $3,847 — PnL: +$146' },
  { id: 'AUD-007', time: '2025-01-13 18:00:00', action: 'DEPLOYMENT', user: 'admin', resource: 'Backend v0.1.2', details: 'Deployed backend update — added Bollinger strategy' },
  { id: 'AUD-008', time: '2025-01-13 12:00:00', action: 'SYSTEM_EVENT', user: 'system', resource: 'Self-Healing', details: 'Auto-recovered Binance WebSocket connection' },
];

const actionColors: Record<string, string> = {
  TRADE: 'badge-profit', DECISION: 'badge-info', FORECAST: 'badge-info',
  PARAMETER_CHANGE: 'badge-warning', STRATEGY_CHANGE: 'badge-warning',
  DEPLOYMENT: 'badge-neutral', SYSTEM_EVENT: 'badge-neutral',
};

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight">Audit Trail</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Immutable record of every decision, trade, and system event</p></div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm hover:border-[var(--color-border-bright)] transition-colors"><Filter className="w-4 h-4" /> Filter</button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm hover:border-[var(--color-border-bright)] transition-colors"><Download className="w-4 h-4" /> Export</button>
        </div>
      </div>

      <div className="glass-panel p-3 flex items-start gap-3">
        <FileSearch className="w-4 h-4 text-[var(--color-accent)] flex-shrink-0 mt-0.5" />
        <p className="text-xs text-[var(--color-text-muted)]">
          All audit records are <strong className="text-[var(--color-text-secondary)]">immutable</strong>. Records cannot be modified or deleted after creation. This ensures complete regulatory compliance and traceability.
        </p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
              {['ID', 'Timestamp', 'Action', 'User', 'Resource', 'Details'].map(h => <th key={h} className="p-3 stat-label text-left">{h}</th>)}
            </tr></thead>
            <tbody>{auditRecords.map((r) => (
              <tr key={r.id} className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)] transition-colors">
                <td className="p-3 font-mono text-xs text-[var(--color-accent)]">{r.id}</td>
                <td className="p-3 text-xs font-mono text-[var(--color-text-muted)]">{r.time}</td>
                <td className="p-3"><span className={cn('badge', actionColors[r.action])}>{r.action}</span></td>
                <td className="p-3 text-[var(--color-text-secondary)]">{r.user}</td>
                <td className="p-3 font-medium">{r.resource}</td>
                <td className="p-3 text-[var(--color-text-secondary)] max-w-xs truncate">{r.details}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
