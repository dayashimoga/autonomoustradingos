'use client';

import { History, Play, Pause, SkipBack, SkipForward, FastForward } from 'lucide-react';

export default function HistoricalReplayPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Historical Replay</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Replay market conditions, signals, trades, and risk calculations</p></div>

      {/* Replay Controls */}
      <div className="card">
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <div><p className="stat-label">Replay Period</p><p className="text-sm font-semibold">Jan 1, 2025 — Jan 31, 2025</p></div>
            <div className="flex items-center gap-2">
              <span className="badge badge-info">Event Replay</span>
              <span className="text-xs text-[var(--color-text-muted)]">1x Speed</span>
            </div>
          </div>
          {/* Timeline */}
          <div className="w-full h-2 rounded-full bg-[var(--color-bg-tertiary)] mb-4 relative cursor-pointer">
            <div className="h-full rounded-full bg-[var(--color-accent)] w-[35%]" />
            <div className="absolute top-1/2 left-[35%] -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--color-accent)] border-2 border-[var(--color-bg-secondary)] shadow-lg" />
          </div>
          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            {[SkipBack, Pause, Play, SkipForward, FastForward].map((Icon, i) => (
              <button key={i} className="p-2.5 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-accent-glow)] border border-[var(--color-border)] hover:border-[var(--color-border-bright)] transition-all">
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Replay Events */}
      <div className="card">
        <div className="card-header flex items-center gap-2"><History className="w-4 h-4 text-[var(--color-accent)]" /><h3 className="text-sm font-semibold">Replay Events</h3></div>
        <div className="card-body space-y-3">
          {[
            { time: '09:30:00', type: 'MARKET', event: 'Market opened — SPY gap up +0.45%' },
            { time: '09:31:15', type: 'SIGNAL', event: 'EMA crossover signal on AAPL — Bullish' },
            { time: '09:31:18', type: 'RISK', event: 'Risk check passed — position size: 50 shares' },
            { time: '09:31:20', type: 'TRADE', event: 'LONG AAPL executed at $195.20' },
            { time: '10:45:00', type: 'REGIME', event: 'Market regime shift detected: RANGING → TRENDING_BULLISH' },
            { time: '14:30:00', type: 'RISK', event: 'Portfolio drawdown: -1.2% — within limits' },
          ].map((e, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-bg-card-hover)] transition-colors">
              <span className="text-xs font-mono text-[var(--color-text-muted)] w-16">{e.time}</span>
              <span className={`badge ${e.type === 'TRADE' ? 'badge-profit' : e.type === 'RISK' ? 'badge-warning' : e.type === 'SIGNAL' ? 'badge-info' : 'badge-neutral'}`}>{e.type}</span>
              <span className="text-sm text-[var(--color-text-secondary)]">{e.event}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
