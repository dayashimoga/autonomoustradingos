'use client';

import { Shield, AlertTriangle, Gauge } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { cn } from '@/lib/utils';

const riskMetrics = [
  { label: 'Total Exposure', value: '40.5%', limit: '80%', usage: 50.6, ok: true },
  { label: 'Max Drawdown', value: '-4.2%', limit: '-10%', usage: 42, ok: true },
  { label: 'Daily Loss', value: '-0.3%', limit: '-2%', usage: 15, ok: true },
  { label: 'Weekly Loss', value: '-1.1%', limit: '-5%', usage: 22, ok: true },
  { label: 'Monthly Loss', value: '+2.8%', limit: '-10%', usage: 0, ok: true },
  { label: 'VaR (95%)', value: '$2,340', limit: '$5,000', usage: 46.8, ok: true },
  { label: 'Expected Shortfall', value: '$3,120', limit: '$7,500', usage: 41.6, ok: true },
  { label: 'Concentration', value: '18.2%', limit: '25%', usage: 72.8, ok: true },
];

const drawdownData = Array.from({ length: 60 }, (_, i) => ({
  day: i + 1,
  current: -(Math.sin(i * 0.1) * 3 + Math.random() * 1.5),
  predicted: -(Math.sin(i * 0.1) * 3.5 + 1),
}));

export default function RiskPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Risk Dashboard</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Real-time risk monitoring with circuit breakers</p></div>

      {/* Circuit Breaker Status */}
      <div className="card" style={{ borderColor: 'rgba(52, 211, 153, 0.3)' }}>
        <div className="card-body flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10"><Shield className="w-6 h-6 text-emerald-400" /></div>
          <div><p className="stat-label">Circuit Breaker</p><p className="text-lg font-bold text-emerald-400">CLOSED — Normal Operations</p></div>
        </div>
      </div>

      {/* Risk Gauges */}
      <div className="dashboard-grid">
        {riskMetrics.map((r) => (
          <div key={r.label} className="card">
            <div className="card-body">
              <p className="stat-label">{r.label}</p>
              <div className="flex items-end justify-between mt-2">
                <p className="stat-value text-lg">{r.value}</p>
                <p className="text-xs text-[var(--color-text-muted)]">Limit: {r.limit}</p>
              </div>
              <div className="mt-3 w-full h-2 rounded-full bg-[var(--color-bg-tertiary)] overflow-hidden">
                <div className={cn('h-full rounded-full transition-all', r.usage > 80 ? 'bg-red-400' : r.usage > 60 ? 'bg-amber-400' : 'bg-emerald-400')} style={{ width: `${Math.min(r.usage, 100)}%` }} />
              </div>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">{r.usage.toFixed(1)}% of limit used</p>
            </div>
          </div>
        ))}
      </div>

      {/* Drawdown Chart */}
      <div className="card">
        <div className="card-header flex items-center gap-2"><Gauge className="w-4 h-4 text-red-400" /><h3 className="text-sm font-semibold">Drawdown — Current vs Predicted</h3></div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={drawdownData}>
              <defs>
                <linearGradient id="ddCurrent" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f87171" stopOpacity={0.3} /><stop offset="100%" stopColor="#f87171" stopOpacity={0} /></linearGradient>
                <linearGradient id="ddPredicted" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fbbf24" stopOpacity={0.2} /><stop offset="100%" stopColor="#fbbf24" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(63,63,70,0.3)" />
              <XAxis dataKey="day" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v.toFixed(1)}%`} />
              <Tooltip contentStyle={{ background: 'rgba(24,24,27,0.95)', border: '1px solid rgba(63,63,70,0.5)', borderRadius: 8, fontSize: 12, color: '#fafafa' }} />
              <Area type="monotone" dataKey="current" stroke="#f87171" fill="url(#ddCurrent)" strokeWidth={2} name="Current" />
              <Area type="monotone" dataKey="predicted" stroke="#fbbf24" fill="url(#ddPredicted)" strokeWidth={1.5} strokeDasharray="4 4" name="Predicted" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
