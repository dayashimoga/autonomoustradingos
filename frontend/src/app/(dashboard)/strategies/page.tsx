'use client';

import { Zap, TrendingUp, Pause, Play, Archive } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { cn } from '@/lib/utils';

const strategies = [
  { name: 'EMA Crossover', type: 'TREND_FOLLOWING', status: 'ACTIVE', health: 87, winRate: 63.2, pf: 1.94, sharpe: 1.87, dd: -4.2, capital: 25, reason: 'Consistent performance across market regimes, positive Sharpe ratio sustained for 60+ days' },
  { name: 'Bollinger Mean Rev', type: 'MEAN_REVERSION', status: 'ACTIVE', health: 74, winRate: 58.1, pf: 1.52, sharpe: 1.34, dd: -6.1, capital: 20, reason: 'Strong performance in ranging markets, current regime shifting — monitoring closely' },
  { name: 'ATR Breakout', type: 'VOLATILITY', status: 'PAUSED', health: 45, winRate: 41.2, pf: 0.89, sharpe: 0.42, dd: -12.3, capital: 0, reason: 'Demoted due to 3 consecutive losing weeks. Will re-evaluate after regime change.' },
  { name: 'Pair Trading', type: 'STATISTICAL', status: 'BACKTESTING', health: 0, winRate: 0, pf: 0, sharpe: 0, dd: 0, capital: 0, reason: 'Running backtest on AAPL/MSFT cointegration — awaiting results' },
  { name: 'Risk Parity', type: 'PORTFOLIO', status: 'ACTIVE', health: 82, winRate: 71.5, pf: 2.10, sharpe: 2.01, dd: -3.1, capital: 55, reason: 'Best risk-adjusted returns. Core allocation strategy for portfolio construction.' },
];

const statusIcons: Record<string, typeof Play> = { ACTIVE: Play, PAUSED: Pause, BACKTESTING: TrendingUp, RETIRED: Archive };
const statusBadge: Record<string, string> = { ACTIVE: 'badge-profit', PAUSED: 'badge-warning', BACKTESTING: 'badge-info', RETIRED: 'badge-loss' };

const capitalData = strategies.filter(s => s.capital > 0).map(s => ({ name: s.name.split(' ')[0], capital: s.capital }));

export default function StrategiesPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Strategy Intelligence</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Meta-strategy engine — ranking, allocation, promotion, retirement</p></div>

      {/* Capital Allocation Chart */}
      <div className="card">
        <div className="card-header flex items-center gap-2"><Zap className="w-4 h-4 text-amber-400" /><h3 className="text-sm font-semibold">Capital Allocation</h3></div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={capitalData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(63,63,70,0.3)" />
              <XAxis type="number" tick={{ fill: '#71717a', fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#a1a1aa', fontSize: 12 }} width={80} />
              <Tooltip contentStyle={{ background: 'rgba(24,24,27,0.95)', border: '1px solid rgba(63,63,70,0.5)', borderRadius: 8, fontSize: 12, color: '#fafafa' }} formatter={(v) => [`${Number(v)}%`, 'Allocation']} />
              <Bar dataKey="capital" fill="#6366f1" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Strategy Cards */}
      <div className="dashboard-grid-3">
        {strategies.map((s) => {
          const Icon = statusIcons[s.status] || Play;
          return (
            <div key={s.name} className="card">
              <div className="card-header flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[var(--color-text-muted)]" />
                  <h3 className="text-sm font-bold">{s.name}</h3>
                </div>
                <span className={cn('badge', statusBadge[s.status])}>{s.status}</span>
              </div>
              <div className="card-body space-y-3">
                <span className="badge badge-neutral">{s.type.replace('_', ' ')}</span>
                {s.status !== 'BACKTESTING' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div><p className="stat-label">Health</p><p className={cn('text-lg font-bold', s.health >= 70 ? 'text-emerald-400' : s.health >= 40 ? 'text-amber-400' : 'text-red-400')}>{s.health}</p></div>
                      <div><p className="stat-label">Win Rate</p><p className="text-lg font-bold">{s.winRate}%</p></div>
                      <div><p className="stat-label">Sharpe</p><p className="text-lg font-bold">{s.sharpe}</p></div>
                      <div><p className="stat-label">Drawdown</p><p className="text-lg font-bold text-red-400">{s.dd}%</p></div>
                    </div>
                    <div className="flex items-center justify-between"><span className="stat-label">Capital</span><span className="text-sm font-semibold">{s.capital}%</span></div>
                  </>
                )}
                <details className="text-xs text-[var(--color-text-muted)]">
                  <summary className="cursor-pointer hover:text-[var(--color-text-secondary)]">Why this status?</summary>
                  <p className="mt-2 p-2 rounded bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]">{s.reason}</p>
                </details>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
