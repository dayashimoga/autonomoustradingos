'use client';

import { ArrowLeftRight, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

const trades = [
  { id: 'TRD-001', ticker: 'AAPL', direction: 'LONG', size: 50, entry: 195.20, exit: 198.45, pnl: 162.50, pnlPct: 1.66, confidence: 0.78, risk: 0.23, status: 'CLOSED' },
  { id: 'TRD-002', ticker: 'BTC/USDT', direction: 'LONG', size: 0.15, entry: 65800, exit: 67234, pnl: 215.10, pnlPct: 2.18, confidence: 0.65, risk: 0.45, status: 'MANAGED' },
  { id: 'TRD-003', ticker: 'SPY', direction: 'LONG', size: 20, entry: 530.50, exit: null, pnl: null, pnlPct: null, confidence: 0.72, risk: 0.18, status: 'EXECUTED' },
  { id: 'TRD-004', ticker: 'ETH/USDT', direction: 'SHORT', size: 2.0, entry: 3920, exit: 3847, pnl: 146.00, pnlPct: 1.86, confidence: 0.82, risk: 0.38, status: 'CLOSED' },
  { id: 'TRD-005', ticker: 'MSFT', direction: 'LONG', size: 10, entry: 442.30, exit: 445.12, pnl: 28.20, pnlPct: 0.64, confidence: 0.55, risk: 0.15, status: 'REVIEWED' },
  { id: 'TRD-006', ticker: 'GOOGL', direction: 'LONG', size: 30, entry: 176.50, exit: null, pnl: null, pnlPct: null, confidence: 0.61, risk: 0.22, status: 'DETECTED' },
];

const statusColors: Record<string, string> = {
  DETECTED: 'badge-info', VALIDATED: 'badge-info', APPROVED: 'badge-warning',
  EXECUTED: 'badge-warning', MANAGED: 'badge-profit', CLOSED: 'badge-neutral',
  REVIEWED: 'badge-neutral', ARCHIVED: 'badge-neutral',
};

export default function TradesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Trade Intelligence</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Active and historical trades with decision trails</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm hover:border-[var(--color-border-bright)] transition-colors">
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                {['Trade ID', 'Asset', 'Direction', 'Size', 'Entry', 'Exit', 'PnL', 'Confidence', 'Risk', 'Status'].map((h) => (
                  <th key={h} className="p-3 stat-label font-semibold text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trades.map((t) => (
                <tr key={t.id} className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer">
                  <td className="p-3 font-mono text-xs text-[var(--color-accent)]">{t.id}</td>
                  <td className="p-3 font-semibold">{t.ticker}</td>
                  <td className="p-3"><span className={cn('badge', t.direction === 'LONG' ? 'badge-profit' : 'badge-loss')}>{t.direction}</span></td>
                  <td className="p-3 font-mono">{t.size}</td>
                  <td className="p-3 font-mono">${t.entry.toLocaleString()}</td>
                  <td className="p-3 font-mono">{t.exit ? `$${t.exit.toLocaleString()}` : '—'}</td>
                  <td className={cn('p-3 font-semibold', t.pnl !== null ? (t.pnl >= 0 ? 'text-emerald-400' : 'text-red-400') : 'text-[var(--color-text-muted)]')}>
                    {t.pnl !== null ? `${t.pnl >= 0 ? '+' : ''}$${t.pnl.toFixed(2)} (${t.pnlPct! >= 0 ? '+' : ''}${t.pnlPct!.toFixed(2)}%)` : '—'}
                  </td>
                  <td className="p-3">
                    <div className="w-12 h-1.5 rounded-full bg-[var(--color-bg-primary)] overflow-hidden">
                      <div className="h-full rounded-full bg-[var(--color-accent)]" style={{ width: `${t.confidence * 100}%` }} />
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="w-12 h-1.5 rounded-full bg-[var(--color-bg-primary)] overflow-hidden">
                      <div className={cn('h-full rounded-full', t.risk > 0.3 ? 'bg-red-400' : 'bg-emerald-400')} style={{ width: `${t.risk * 100}%` }} />
                    </div>
                  </td>
                  <td className="p-3"><span className={cn('badge', statusColors[t.status])}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
