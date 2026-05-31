'use client';

import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  Target,
  Shield,
  BarChart3,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { cn } from '@/lib/utils';

// --- Demo Data ---
const equityCurve = Array.from({ length: 90 }, (_, i) => {
  const base = 100000;
  const trend = i * 120;
  const noise = Math.sin(i * 0.3) * 2000 + Math.cos(i * 0.7) * 1500;
  return {
    date: new Date(2025, 0, i + 1).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    equity: Math.round(base + trend + noise),
  };
});

const pnlData = Array.from({ length: 30 }, (_, i) => ({
  date: `Day ${i + 1}`,
  pnl: Math.round((Math.random() - 0.42) * 3000),
}));

const stats = [
  { label: 'Equity', value: '$112,847', change: '+12.85%', positive: true, icon: DollarSign },
  { label: 'Available Capital', value: '$67,203', change: '59.5%', positive: true, icon: Activity },
  { label: 'Total Exposure', value: '$45,644', change: '40.5%', positive: true, icon: Target },
  { label: 'Daily PnL', value: '+$1,284', change: '+1.14%', positive: true, icon: TrendingUp },
];

const performanceMetrics = [
  { label: 'Weekly PnL', value: '+$4,291', positive: true },
  { label: 'Monthly PnL', value: '+$11,847', positive: true },
  { label: 'Lifetime PnL', value: '+$12,847', positive: true },
  { label: 'Max Drawdown', value: '-4.2%', positive: false },
  { label: 'Sharpe Ratio', value: '1.87', positive: true },
  { label: 'Sortino Ratio', value: '2.41', positive: true },
  { label: 'Win Rate', value: '63.2%', positive: true },
  { label: 'Profit Factor', value: '1.94', positive: true },
];

const systemStatus = [
  { service: 'Database', status: 'healthy', latency: '2ms' },
  { service: 'Exchange API', status: 'healthy', latency: '45ms' },
  { service: 'NATS Queue', status: 'healthy', latency: '1ms' },
  { service: 'Analytics', status: 'healthy', latency: '12ms' },
  { service: 'Risk Engine', status: 'healthy', latency: '3ms' },
];

const recentTrades = [
  { ticker: 'AAPL', direction: 'LONG', pnl: 847, pnlPct: 2.1, status: 'CLOSED' },
  { ticker: 'BTC/USDT', direction: 'LONG', pnl: -234, pnlPct: -0.8, status: 'CLOSED' },
  { ticker: 'SPY', direction: 'LONG', pnl: 1203, pnlPct: 1.5, status: 'MANAGED' },
  { ticker: 'ETH/USDT', direction: 'SHORT', pnl: 562, pnlPct: 3.2, status: 'CLOSED' },
  { ticker: 'MSFT', direction: 'LONG', pnl: null, pnlPct: null, status: 'EXECUTED' },
];

function StatCard({ label, value, change, positive, icon: Icon }: typeof stats[number]) {
  return (
    <div className="card">
      <div className="card-body flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="stat-label">{label}</span>
          <div
            className={cn(
              'p-1.5 rounded-lg',
              positive ? 'bg-emerald-500/10' : 'bg-red-500/10',
            )}
          >
            <Icon className={cn('w-4 h-4', positive ? 'text-emerald-400' : 'text-red-400')} />
          </div>
        </div>
        <p className="stat-value">{value}</p>
        <div className="flex items-center gap-1">
          {positive ? (
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
          )}
          <span
            className={cn(
              'text-xs font-semibold',
              positive ? 'text-emerald-400' : 'text-red-400',
            )}
          >
            {change}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ExecutiveDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Intelligence Command Center
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Executive overview · Paper Trading Mode
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-info">
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            Live Data
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">
            Updated 3s ago
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="dashboard-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Equity Curve + Daily PnL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Equity Curve — 2/3 width */}
        <div className="card lg:col-span-2">
          <div className="card-header flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[var(--color-accent)]" />
              <h3 className="text-sm font-semibold">Equity Curve</h3>
            </div>
            <span className="badge badge-profit">+12.85%</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={equityCurve}>
                <defs>
                  <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(63,63,70,0.3)" />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  domain={['auto', 'auto']}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(24,24,27,0.95)',
                    border: '1px solid rgba(63,63,70,0.5)',
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#fafafa',
                  }}
                  formatter={(v) => [`$${Number(v).toLocaleString()}`, 'Equity']}
                />
                <Area
                  type="monotone"
                  dataKey="equity"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#equityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily PnL — 1/3 width */}
        <div className="card">
          <div className="card-header flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[var(--color-accent)]" />
            <h3 className="text-sm font-semibold">Daily PnL</h3>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={pnlData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(63,63,70,0.3)" />
                <XAxis dataKey="date" hide />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(24,24,27,0.95)',
                    border: '1px solid rgba(63,63,70,0.5)',
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#fafafa',
                  }}
                  formatter={(v) => [`$${Number(v).toLocaleString()}`, 'PnL']}
                />
                <Bar
                  dataKey="pnl"
                  radius={[2, 2, 0, 0]}
                  fill="#6366f1"
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  shape={(props: any) => {
                    const { x, y, width, height, payload } = props;
                    const fill = payload.pnl >= 0 ? '#34d399' : '#f87171';
                    return (
                      <rect
                        x={x}
                        y={payload.pnl >= 0 ? y : y}
                        width={width}
                        height={Math.abs(height)}
                        fill={fill}
                        rx={2}
                      />
                    );
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Performance Metrics + System Status + Recent Trades */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Performance Metrics */}
        <div className="card">
          <div className="card-header flex items-center gap-2">
            <Target className="w-4 h-4 text-[var(--color-accent)]" />
            <h3 className="text-sm font-semibold">Performance Metrics</h3>
          </div>
          <div className="card-body space-y-3">
            {performanceMetrics.map((m) => (
              <div key={m.label} className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">{m.label}</span>
                <span
                  className={cn(
                    'text-sm font-semibold',
                    m.positive ? 'text-emerald-400' : 'text-red-400',
                  )}
                >
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Health */}
        <div className="card">
          <div className="card-header flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold">System Health</h3>
          </div>
          <div className="card-body space-y-3">
            {systemStatus.map((s) => (
              <div key={s.service} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="pulse-dot pulse-dot-green" />
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    {s.service}
                  </span>
                </div>
                <span className="text-xs text-[var(--color-text-muted)] font-mono">
                  {s.latency}
                </span>
              </div>
            ))}
            <div className="pt-2 border-t border-[var(--color-border)]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--color-text-muted)]">Overall</span>
                <span className="badge badge-profit">Operational</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Trades */}
        <div className="card">
          <div className="card-header flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold">Recent Trades</h3>
          </div>
          <div className="card-body space-y-3">
            {recentTrades.map((t, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{t.ticker}</span>
                  <span
                    className={cn(
                      'badge',
                      t.direction === 'LONG' ? 'badge-profit' : 'badge-loss',
                    )}
                  >
                    {t.direction}
                  </span>
                </div>
                <div className="text-right">
                  {t.pnl !== null ? (
                    <span
                      className={cn(
                        'text-sm font-semibold',
                        t.pnl >= 0 ? 'text-emerald-400' : 'text-red-400',
                      )}
                    >
                      {t.pnl >= 0 ? '+' : ''}${t.pnl}
                    </span>
                  ) : (
                    <span className="badge badge-info">{t.status}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Disclaimer */}
      <div className="glass-panel p-4 text-center">
        <p className="text-xs text-[var(--color-text-muted)]">
          ⚠️ ATIOS does NOT guarantee profits, accuracy, successful predictions, or returns.
          All forecasts are probabilistic. Past performance is not indicative of future results.
          Trading involves substantial risk of loss.
        </p>
      </div>
    </div>
  );
}
