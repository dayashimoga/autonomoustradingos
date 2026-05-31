'use client';

import { GitBranch, CheckCircle2, Circle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const lifecycleStates = ['DETECTED', 'VALIDATED', 'APPROVED', 'EXECUTED', 'MANAGED', 'CLOSED', 'REVIEWED', 'ARCHIVED'];

const tradeLifecycles = [
  {
    id: 'TRD-001', ticker: 'AAPL', currentState: 'REVIEWED',
    events: [
      { state: 'DETECTED', time: '14:30:00', reason: 'EMA crossover signal detected' },
      { state: 'VALIDATED', time: '14:30:02', reason: 'Risk checks passed, position size within limits' },
      { state: 'APPROVED', time: '14:30:03', reason: 'Auto-approved: confidence 78% > threshold 60%' },
      { state: 'EXECUTED', time: '14:30:05', reason: 'Market order filled at $195.20, slippage: $0.02' },
      { state: 'MANAGED', time: '14:30:06', reason: 'Stop loss set at $191.50, take profit at $203.00' },
      { state: 'CLOSED', time: '16:45:12', reason: 'Take profit hit at $198.45' },
      { state: 'REVIEWED', time: '16:50:00', reason: 'PnL: +$162.50 (+1.66%). Signal quality: HIGH' },
    ],
  },
];

function StateIcon({ state, current, completed }: { state: string; current: boolean; completed: boolean }) {
  if (completed) return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
  if (current) return <Clock className="w-5 h-5 text-[var(--color-accent)] animate-pulse" />;
  return <Circle className="w-5 h-5 text-[var(--color-text-muted)]" />;
}

export default function TradeLifecyclePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Trade Lifecycle</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Complete state machine tracking from detection to archive</p>
      </div>

      {/* Pipeline visualization */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-[var(--color-accent)]" />
          <h3 className="text-sm font-semibold">Lifecycle Pipeline</h3>
        </div>
        <div className="card-body">
          <div className="flex items-center justify-between overflow-x-auto pb-2">
            {lifecycleStates.map((s, i) => {
              const stateIndex = lifecycleStates.indexOf(tradeLifecycles[0].currentState);
              const completed = i <= stateIndex;
              const current = i === stateIndex;
              return (
                <div key={s} className="flex items-center">
                  <div className={cn('flex flex-col items-center gap-1.5 px-2', current && 'scale-110')}>
                    <StateIcon state={s} current={current} completed={completed} />
                    <span className={cn('text-[10px] font-semibold uppercase tracking-wider', completed ? 'text-emerald-400' : 'text-[var(--color-text-muted)]')}>{s}</span>
                  </div>
                  {i < lifecycleStates.length - 1 && (
                    <div className={cn('w-8 h-0.5 mx-1', completed ? 'bg-emerald-400' : 'bg-[var(--color-border)]')} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lifecycle Events */}
      {tradeLifecycles.map((t) => (
        <div key={t.id} className="card">
          <div className="card-header">
            <h3 className="text-sm font-bold">{t.id} — {t.ticker}</h3>
          </div>
          <div className="card-body">
            <div className="relative pl-6 space-y-4">
              <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-[var(--color-border)]" />
              {t.events.map((e, i) => (
                <div key={i} className="relative flex gap-4">
                  <div className="absolute left-[-18px] w-3 h-3 rounded-full bg-emerald-400 border-2 border-[var(--color-bg-secondary)]" />
                  <div className="flex-1 p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="badge badge-profit text-[9px]">{e.state}</span>
                      <span className="text-xs text-[var(--color-text-muted)] font-mono">{e.time}</span>
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)]">{e.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
