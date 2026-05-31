'use client';

import { BarChart3, TrendingUp, Waves, Radar, Radio, Activity } from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar as RechartsRadar,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { cn } from '@/lib/utils';

const regimeData = {
  current: 'TRENDING_BULLISH',
  confidence: 0.78,
  trendStrength: 72,
  volatility: 'MODERATE',
  momentum: 'POSITIVE',
};

const marketMetrics = [
  { subject: 'Trend', value: 78, fullMark: 100 },
  { subject: 'Momentum', value: 65, fullMark: 100 },
  { subject: 'Volatility', value: 45, fullMark: 100 },
  { subject: 'Liquidity', value: 82, fullMark: 100 },
  { subject: 'Sentiment', value: 61, fullMark: 100 },
  { subject: 'Correlation', value: 38, fullMark: 100 },
];

const volatilityData = Array.from({ length: 60 }, (_, i) => ({
  time: `${i}m`,
  value: 15 + Math.sin(i * 0.15) * 8 + Math.random() * 4,
}));

const assets = [
  { ticker: 'AAPL', price: 198.45, change: 2.34, regime: 'TRENDING_BULLISH', trend: 82 },
  { ticker: 'MSFT', price: 445.12, change: -0.87, regime: 'RANGING', trend: 45 },
  { ticker: 'BTC/USDT', price: 67234, change: 4.21, regime: 'TRENDING_BULLISH', trend: 91 },
  { ticker: 'ETH/USDT', price: 3847, change: 3.14, regime: 'TRENDING_BULLISH', trend: 78 },
  { ticker: 'SPY', price: 532.78, change: 0.45, regime: 'RANGING', trend: 52 },
  { ticker: 'GOOGL', price: 178.23, change: 1.23, regime: 'TRENDING_BULLISH', trend: 67 },
];

const regimeColors: Record<string, string> = {
  TRENDING_BULLISH: 'badge-profit',
  TRENDING_BEARISH: 'badge-loss',
  RANGING: 'badge-neutral',
  HIGH_VOLATILITY: 'badge-warning',
};

export default function MarketIntelligencePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Market Intelligence</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Real-time market analysis with explainability
        </p>
      </div>

      {/* Market Regime Banner */}
      <div className="card" style={{ borderColor: 'rgba(52, 211, 153, 0.3)' }}>
        <div className="card-body flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/10">
              <Radio className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="stat-label">Current Market Regime</p>
              <p className="text-xl font-bold text-emerald-400 mt-0.5">Trending Bullish</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">
                Confidence: {(regimeData.confidence * 100).toFixed(0)}% · Trend Strength: {regimeData.trendStrength}/100
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-center px-4">
              <p className="stat-label">Volatility</p>
              <p className="text-sm font-semibold text-amber-400">{regimeData.volatility}</p>
            </div>
            <div className="w-px h-8 bg-[var(--color-border)]" />
            <div className="text-center px-4">
              <p className="stat-label">Momentum</p>
              <p className="text-sm font-semibold text-emerald-400">{regimeData.momentum}</p>
            </div>
          </div>
        </div>
        <div className="px-5 pb-4">
          <details className="text-xs text-[var(--color-text-muted)]">
            <summary className="cursor-pointer hover:text-[var(--color-text-secondary)] transition-colors">
              Why this regime? (Explainability)
            </summary>
            <div className="mt-2 p-3 rounded-lg bg-[var(--color-bg-tertiary)] space-y-1">
              <p>• EMA(20) {'>'} EMA(50) {'>'} EMA(200) — strong bullish alignment across 85% of tracked assets</p>
              <p>• RSI(14) averaging 62.3 across major indices — bullish but not overbought</p>
              <p>• Volume increasing on up days, decreasing on down days — healthy confirmation</p>
              <p>• VIX at 15.2 — below historical average, low fear in markets</p>
            </div>
          </details>
        </div>
      </div>

      {/* Radar + Volatility */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <div className="card-header flex items-center gap-2">
            <Radar className="w-4 h-4 text-[var(--color-accent)]" />
            <h3 className="text-sm font-semibold">Market Conditions Radar</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={marketMetrics}>
                <PolarGrid stroke="rgba(63,63,70,0.4)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#a1a1aa', fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#71717a', fontSize: 10 }}
                />
                <RechartsRadar
                  name="Market"
                  dataKey="value"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header flex items-center gap-2">
            <Waves className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold">Volatility (Real-Time)</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={volatilityData}>
                <defs>
                  <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(63,63,70,0.3)" />
                <XAxis dataKey="time" hide />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(24,24,27,0.95)',
                    border: '1px solid rgba(63,63,70,0.5)',
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#fafafa',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#fbbf24"
                  strokeWidth={2}
                  fill="url(#volGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Asset Table */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <Activity className="w-4 h-4 text-[var(--color-accent)]" />
          <h3 className="text-sm font-semibold">Tracked Assets</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="text-left p-4 stat-label font-semibold">Ticker</th>
                <th className="text-right p-4 stat-label font-semibold">Price</th>
                <th className="text-right p-4 stat-label font-semibold">24h Change</th>
                <th className="text-center p-4 stat-label font-semibold">Regime</th>
                <th className="text-right p-4 stat-label font-semibold">Trend Strength</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => (
                <tr
                  key={a.ticker}
                  className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer"
                >
                  <td className="p-4 font-semibold">{a.ticker}</td>
                  <td className="p-4 text-right font-mono">
                    ${a.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td
                    className={cn(
                      'p-4 text-right font-semibold',
                      a.change >= 0 ? 'text-emerald-400' : 'text-red-400',
                    )}
                  >
                    {a.change >= 0 ? '+' : ''}{a.change.toFixed(2)}%
                  </td>
                  <td className="p-4 text-center">
                    <span className={cn('badge', regimeColors[a.regime] || 'badge-neutral')}>
                      {a.regime.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-[var(--color-bg-tertiary)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--color-accent)]"
                          style={{ width: `${a.trend}%` }}
                        />
                      </div>
                      <span className="text-xs text-[var(--color-text-muted)] font-mono w-8">
                        {a.trend}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
