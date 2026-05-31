'use client';

import { TrendingUp, Clock, AlertCircle } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { cn } from '@/lib/utils';

const forecasts = [
  {
    ticker: 'AAPL', currentPrice: 198.45,
    horizons: [
      { horizon: '1H', bull: 199.10, neutral: 198.50, bear: 197.80, confidence: 0.72 },
      { horizon: '4H', bull: 200.20, neutral: 198.80, bear: 196.90, confidence: 0.65 },
      { horizon: '24H', bull: 203.50, neutral: 199.00, bear: 194.50, confidence: 0.58 },
      { horizon: '1W', bull: 210.00, neutral: 200.00, bear: 190.00, confidence: 0.42 },
      { horizon: '1M', bull: 225.00, neutral: 205.00, bear: 180.00, confidence: 0.31 },
    ],
  },
  {
    ticker: 'BTC/USDT', currentPrice: 67234,
    horizons: [
      { horizon: '1H', bull: 67500, neutral: 67200, bear: 66800, confidence: 0.68 },
      { horizon: '4H', bull: 68200, neutral: 67100, bear: 65800, confidence: 0.55 },
      { horizon: '24H', bull: 70000, neutral: 67500, bear: 64000, confidence: 0.48 },
      { horizon: '1W', bull: 75000, neutral: 68000, bear: 60000, confidence: 0.35 },
      { horizon: '1M', bull: 85000, neutral: 70000, bear: 55000, confidence: 0.25 },
    ],
  },
];

function ConfidenceBar({ value }: { value: number }) {
  const color =
    value >= 0.7 ? 'bg-emerald-400' :
    value >= 0.5 ? 'bg-amber-400' :
    value >= 0.3 ? 'bg-orange-400' : 'bg-red-400';
  return (
    <div className="flex items-center gap-2">
      <div className="w-full h-2 rounded-full bg-[var(--color-bg-tertiary)] overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', color)} style={{ width: `${value * 100}%` }} />
      </div>
      <span className="text-xs font-mono text-[var(--color-text-muted)] w-10">{(value * 100).toFixed(0)}%</span>
    </div>
  );
}

const distData = Array.from({ length: 50 }, (_, i) => {
  const x = 180 + i * 1.2;
  const mean = 203;
  const std = 8;
  const y = Math.exp(-0.5 * ((x - mean) / std) ** 2);
  return { price: x.toFixed(0), probability: +y.toFixed(4) };
});

export default function ForecastsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Forecast Dashboard</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Multi-horizon probabilistic forecasts · No guaranteed predictions
        </p>
      </div>

      {/* Disclaimer */}
      <div className="glass-panel p-3 flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-[var(--color-text-muted)]">
          All forecasts are <strong className="text-[var(--color-text-secondary)]">probabilistic</strong> and contain uncertainty.
          Confidence decreases with longer time horizons. No forecast guarantees any outcome.
        </p>
      </div>

      {/* Probability Distribution */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[var(--color-accent)]" />
          <h3 className="text-sm font-semibold">AAPL — 24H Price Distribution</h3>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={distData}>
              <defs>
                <linearGradient id="distGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(63,63,70,0.3)" />
              <XAxis dataKey="price" tick={{ fill: '#71717a', fontSize: 10 }} interval={4} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: 'rgba(24,24,27,0.95)', border: '1px solid rgba(63,63,70,0.5)', borderRadius: 8, fontSize: 12, color: '#fafafa' }} />
              <Area type="monotone" dataKey="probability" stroke="#8b5cf6" strokeWidth={2} fill="url(#distGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forecast Cards */}
      {forecasts.map((f) => (
        <div key={f.ticker} className="card">
          <div className="card-header flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-sm font-bold">{f.ticker}</h3>
              <span className="text-sm font-mono text-[var(--color-text-secondary)]">
                ${f.currentPrice.toLocaleString()}
              </span>
            </div>
            <Clock className="w-4 h-4 text-[var(--color-text-muted)]" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left p-3 stat-label">Horizon</th>
                  <th className="text-right p-3 stat-label">Bullish</th>
                  <th className="text-right p-3 stat-label">Neutral</th>
                  <th className="text-right p-3 stat-label">Bearish</th>
                  <th className="p-3 stat-label w-40">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {f.horizons.map((h) => (
                  <tr key={h.horizon} className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)] transition-colors">
                    <td className="p-3 font-semibold">{h.horizon}</td>
                    <td className="p-3 text-right text-emerald-400 font-mono">${h.bull.toLocaleString()}</td>
                    <td className="p-3 text-right text-[var(--color-text-secondary)] font-mono">${h.neutral.toLocaleString()}</td>
                    <td className="p-3 text-right text-red-400 font-mono">${h.bear.toLocaleString()}</td>
                    <td className="p-3"><ConfidenceBar value={h.confidence} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 pb-3">
            <details className="text-xs text-[var(--color-text-muted)]">
              <summary className="cursor-pointer hover:text-[var(--color-text-secondary)]">
                Supporting Evidence & Assumptions
              </summary>
              <div className="mt-2 p-3 rounded-lg bg-[var(--color-bg-tertiary)] space-y-1">
                <p><strong>Evidence:</strong> Strong earnings beat, sector momentum positive, institutional buying detected</p>
                <p><strong>Assumptions:</strong> No major macro event, normal market liquidity, current trend persists</p>
                <p><strong>Risk Factors:</strong> Fed rate decision upcoming, options expiration Friday, geopolitical uncertainty</p>
              </div>
            </details>
          </div>
        </div>
      ))}
    </div>
  );
}
