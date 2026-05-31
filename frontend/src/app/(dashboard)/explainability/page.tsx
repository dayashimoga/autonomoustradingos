'use client';

import { Brain, ChevronRight, Scale, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

const decisions = [
  {
    id: 'DEC-001', decision: 'Enter LONG position on AAPL', timestamp: '2025-01-15T14:32:00Z',
    confidence: 0.78, outcome: 'PROFITABLE',
    inputs: [
      { name: 'EMA Crossover', value: 'Bullish', weight: 0.35 },
      { name: 'RSI(14)', value: '58.2', weight: 0.2 },
      { name: 'Volume Surge', value: '+45%', weight: 0.25 },
      { name: 'Market Regime', value: 'Bullish', weight: 0.2 },
    ],
    reasoning: 'EMA(20) crossed above EMA(50) with above-average volume confirming bullish momentum. RSI in neutral zone with room to run. Market regime supports long positions.',
    alternatives: [
      { alt: 'Wait for pullback to EMA(20)', rejection: 'Strong momentum may not pull back — opportunity cost too high' },
      { alt: 'Enter with half position', rejection: 'Signal strength warrants full position per sizing rules' },
    ],
    risk: 'Max loss capped at 2% of portfolio. Stop loss at EMA(50). Correlation with existing SPY position: 0.72',
  },
  {
    id: 'DEC-002', decision: 'Close SHORT on ETH/USDT', timestamp: '2025-01-14T09:15:00Z',
    confidence: 0.82, outcome: 'PROFITABLE',
    inputs: [
      { name: 'Support Level', value: '$3,800', weight: 0.3 },
      { name: 'RSI Divergence', value: 'Bullish', weight: 0.3 },
      { name: 'Funding Rate', value: '-0.02%', weight: 0.2 },
      { name: 'Volume Profile', value: 'Buyer DOM', weight: 0.2 },
    ],
    reasoning: 'Price approaching strong support at $3,800 with bullish RSI divergence. Negative funding rates indicate crowded shorts — squeeze risk elevated.',
    alternatives: [
      { alt: 'Hold and tighten stop', rejection: 'Support level confluence too strong — risk/reward favors exit' },
    ],
    risk: 'Exiting at +3.2% realized gain. Remaining bearish thesis invalidated by on-chain metrics.',
  },
];

export default function ExplainabilityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Explainability Engine</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Complete decision trail — every action is transparent and traceable
        </p>
      </div>

      {decisions.map((d) => (
        <div key={d.id} className="card">
          <div className="card-header flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Brain className="w-4 h-4 text-[var(--color-accent)]" />
              <div>
                <h3 className="text-sm font-bold">{d.decision}</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  {d.id} · {new Date(d.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={cn('badge', d.outcome === 'PROFITABLE' ? 'badge-profit' : 'badge-loss')}>
                {d.outcome}
              </span>
              <span className="badge badge-info">{(d.confidence * 100).toFixed(0)}% conf</span>
            </div>
          </div>

          <div className="card-body space-y-5">
            {/* Inputs & Weights */}
            <div>
              <p className="stat-label mb-3 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" /> Input Signals & Weights
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {d.inputs.map((inp) => (
                  <div key={inp.name} className="flex items-center justify-between p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
                    <div>
                      <span className="text-sm font-medium">{inp.name}</span>
                      <span className="ml-2 text-sm text-[var(--color-accent)]">{inp.value}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-[var(--color-bg-primary)] overflow-hidden">
                        <div className="h-full rounded-full bg-[var(--color-accent)]" style={{ width: `${inp.weight * 100}%` }} />
                      </div>
                      <span className="text-xs text-[var(--color-text-muted)] font-mono">{(inp.weight * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reasoning */}
            <div>
              <p className="stat-label mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" /> Reasoning
              </p>
              <p className="text-sm text-[var(--color-text-secondary)] p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
                {d.reasoning}
              </p>
            </div>

            {/* Alternatives Considered */}
            <div>
              <p className="stat-label mb-2">Alternatives Considered & Rejected</p>
              <div className="space-y-2">
                {d.alternatives.map((a, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
                    <ChevronRight className="w-4 h-4 text-[var(--color-text-muted)] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{a.alt}</p>
                      <p className="text-xs text-red-400 mt-1">Rejected: {a.rejection}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk Analysis */}
            <div>
              <p className="stat-label mb-2">Risk Analysis</p>
              <p className="text-sm text-[var(--color-text-secondary)] p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
                {d.risk}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
