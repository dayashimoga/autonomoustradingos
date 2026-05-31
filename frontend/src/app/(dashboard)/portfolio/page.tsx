'use client';

import { PieChart as PieIcon } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const allocations = [
  { name: 'AAPL', value: 18, color: '#6366f1' },
  { name: 'BTC/USDT', value: 15, color: '#8b5cf6' },
  { name: 'SPY', value: 22, color: '#34d399' },
  { name: 'ETH/USDT', value: 10, color: '#60a5fa' },
  { name: 'MSFT', value: 12, color: '#fbbf24' },
  { name: 'Cash', value: 23, color: '#3f3f46' },
];

const positions = [
  { ticker: 'AAPL', direction: 'LONG', qty: 50, entry: 195.20, current: 198.45, pnl: 162.50, risk: 4.2 },
  { ticker: 'BTC/USDT', direction: 'LONG', qty: 0.15, entry: 65800, current: 67234, pnl: 215.10, risk: 6.1 },
  { ticker: 'SPY', direction: 'LONG', qty: 20, entry: 530.50, current: 532.78, pnl: 45.60, risk: 3.8 },
  { ticker: 'ETH/USDT', direction: 'LONG', qty: 2.0, entry: 3780, current: 3847, pnl: 134.00, risk: 5.2 },
  { ticker: 'MSFT', direction: 'LONG', qty: 10, entry: 442.30, current: 445.12, pnl: 28.20, risk: 2.9 },
];

export default function PortfolioPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Portfolio Intelligence</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Allocation, exposure, and risk contribution analysis</p></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Allocation Pie */}
        <div className="card">
          <div className="card-header flex items-center gap-2"><PieIcon className="w-4 h-4 text-[var(--color-accent)]" /><h3 className="text-sm font-semibold">Portfolio Allocation</h3></div>
          <div className="card-body flex items-center justify-center">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={allocations} cx="50%" cy="50%" outerRadius={100} innerRadius={60} dataKey="value" paddingAngle={2} strokeWidth={0}>
                  {allocations.map((entry) => (<Cell key={entry.name} fill={entry.color} />))}
                </Pie>
                <Tooltip contentStyle={{ background: 'rgba(24,24,27,0.95)', border: '1px solid rgba(63,63,70,0.5)', borderRadius: 8, fontSize: 12, color: '#fafafa' }} formatter={(v) => [`${Number(v)}%`, 'Allocation']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="px-5 pb-4 flex flex-wrap gap-3 justify-center">
            {allocations.map((a) => (
              <div key={a.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: a.color }} />
                <span className="text-xs text-[var(--color-text-secondary)]">{a.name} {a.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Summary */}
        <div className="card">
          <div className="card-header"><h3 className="text-sm font-semibold">Portfolio Summary</h3></div>
          <div className="card-body space-y-4">
            {[
              { label: 'Total Equity', value: '$112,847' },
              { label: 'Available Cash', value: '$25,955' },
              { label: 'Invested', value: '$86,892' },
              { label: 'Unrealized PnL', value: '+$585.40', profit: true },
              { label: 'Expected Return (30d)', value: '+3.2%', profit: true },
              { label: 'Expected Drawdown', value: '-5.1%', profit: false },
            ].map((m) => (
              <div key={m.label} className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">{m.label}</span>
                <span className={`text-sm font-semibold ${m.profit === true ? 'text-emerald-400' : m.profit === false ? 'text-red-400' : ''}`}>{m.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Positions Table */}
      <div className="card overflow-hidden">
        <div className="card-header"><h3 className="text-sm font-semibold">Open Positions</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
              {['Ticker', 'Direction', 'Qty', 'Entry', 'Current', 'Unrealized PnL', 'Risk Contrib'].map(h => <th key={h} className="p-3 stat-label text-left">{h}</th>)}
            </tr></thead>
            <tbody>{positions.map((p) => (
              <tr key={p.ticker} className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)] transition-colors">
                <td className="p-3 font-semibold">{p.ticker}</td>
                <td className="p-3"><span className="badge badge-profit">{p.direction}</span></td>
                <td className="p-3 font-mono">{p.qty}</td>
                <td className="p-3 font-mono">${p.entry.toLocaleString()}</td>
                <td className="p-3 font-mono">${p.current.toLocaleString()}</td>
                <td className={`p-3 font-semibold ${p.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>+${p.pnl.toFixed(2)}</td>
                <td className="p-3">{p.risk}%</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
