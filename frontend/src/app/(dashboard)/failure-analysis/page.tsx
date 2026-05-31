'use client';

import { AlertTriangle, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const failures = [
  { id: 'TRD-009', ticker: 'BTC/USDT', expected: '+2.5%', actual: '-0.8%', variance: 3.3, category: 'REGIME_SHIFT', rootCause: 'Entered long during what appeared to be bullish continuation. Within 2 hours, unexpected Fed hawkish comments triggered macro sell-off. The strategy did not account for scheduled macro events.' },
  { id: 'TRD-014', ticker: 'AAPL', expected: '+1.2%', actual: '-1.5%', variance: 2.7, category: 'SIGNAL_FAILURE', rootCause: 'EMA crossover signal generated during low-volume pre-market hours. Signal quality degraded due to thin liquidity. Signal filters should exclude pre-market data.' },
  { id: 'TRD-021', ticker: 'ETH/USDT', expected: '+3.0%', actual: '-4.2%', variance: 7.2, category: 'LIQUIDITY_ISSUE', rootCause: 'Large position entered during Asian session low-liquidity period. Slippage was 3x expected. Position sizing should account for session-based liquidity.' },
];

const catColors: Record<string, string> = { SIGNAL_FAILURE: 'badge-warning', REGIME_SHIFT: 'badge-loss', EXECUTION_FAILURE: 'badge-loss', LIQUIDITY_ISSUE: 'badge-info', RISK_MISCALCULATION: 'badge-loss', EXTERNAL_EVENT: 'badge-neutral' };

export default function FailureAnalysisPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Failure Analysis</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Root cause analysis for every losing trade</p></div>

      {failures.map((f) => (
        <div key={f.id} className="card" style={{ borderColor: 'rgba(248, 113, 113, 0.2)' }}>
          <div className="card-header flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <div><h3 className="text-sm font-bold">{f.id} — {f.ticker}</h3></div>
            </div>
            <span className={cn('badge', catColors[f.category])}>{f.category.replace('_', ' ')}</span>
          </div>
          <div className="card-body space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] text-center">
                <p className="stat-label">Expected</p>
                <p className="text-lg font-bold text-emerald-400">{f.expected}</p>
              </div>
              <div className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] text-center">
                <p className="stat-label">Actual</p>
                <p className="text-lg font-bold text-red-400">{f.actual}</p>
              </div>
              <div className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] text-center">
                <p className="stat-label">Variance</p>
                <p className="text-lg font-bold text-amber-400">{f.variance.toFixed(1)}%</p>
              </div>
            </div>
            <div>
              <p className="stat-label mb-2 flex items-center gap-1.5"><Search className="w-3.5 h-3.5" /> Root Cause Analysis</p>
              <p className="text-sm text-[var(--color-text-secondary)] p-3 rounded-lg bg-[var(--color-bg-tertiary)]">{f.rootCause}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
