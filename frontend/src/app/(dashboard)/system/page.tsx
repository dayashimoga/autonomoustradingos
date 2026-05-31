'use client';

import { Cpu, HardDrive, Clock, Database, Radio, Server, Wifi } from 'lucide-react';
import { cn } from '@/lib/utils';

function MetricGauge({ label, value, max, unit, icon: Icon }: { label: string; value: number; max: number; unit: string; icon: typeof Cpu }) {
  const pct = (value / max) * 100;
  const color = pct > 80 ? 'text-red-400' : pct > 60 ? 'text-amber-400' : 'text-emerald-400';
  const barColor = pct > 80 ? 'bg-red-400' : pct > 60 ? 'bg-amber-400' : 'bg-emerald-400';
  return (
    <div className="card">
      <div className="card-body">
        <div className="flex items-center gap-2 mb-3"><Icon className={cn('w-4 h-4', color)} /><span className="stat-label">{label}</span></div>
        <p className={cn('stat-value text-2xl', color)}>{value}<span className="text-sm text-[var(--color-text-muted)] ml-1">{unit}</span></p>
        <div className="mt-3 w-full h-2 rounded-full bg-[var(--color-bg-tertiary)] overflow-hidden">
          <div className={cn('h-full rounded-full transition-all', barColor)} style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

const services = [
  { name: 'NestJS Backend', status: 'healthy', uptime: '99.99%', latency: '3ms', icon: Server },
  { name: 'PostgreSQL', status: 'healthy', uptime: '99.99%', latency: '2ms', icon: Database },
  { name: 'Redis Cache', status: 'healthy', uptime: '99.99%', latency: '1ms', icon: HardDrive },
  { name: 'NATS Queue', status: 'healthy', uptime: '99.99%', latency: '1ms', icon: Radio },
  { name: 'Analytics Service', status: 'healthy', uptime: '99.95%', latency: '12ms', icon: Cpu },
  { name: 'Exchange WebSocket', status: 'healthy', uptime: '99.90%', latency: '45ms', icon: Wifi },
];

export default function SystemPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">System Intelligence</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Infrastructure monitoring and observability</p></div>
      <div className="dashboard-grid">
        <MetricGauge label="CPU Usage" value={23} max={100} unit="%" icon={Cpu} />
        <MetricGauge label="Memory" value={1.8} max={4} unit="GB" icon={HardDrive} />
        <MetricGauge label="API Latency" value={12} max={100} unit="ms" icon={Clock} />
        <MetricGauge label="DB Connections" value={8} max={20} unit="" icon={Database} />
      </div>
      <div className="card">
        <div className="card-header"><h3 className="text-sm font-semibold">Service Health</h3></div>
        <div className="card-body space-y-3">
          {services.map((s) => (
            <div key={s.name} className="flex items-center justify-between p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
              <div className="flex items-center gap-3">
                <s.icon className="w-4 h-4 text-[var(--color-text-muted)]" />
                <span className="text-sm font-medium">{s.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-[var(--color-text-muted)]">Uptime: {s.uptime}</span>
                <span className="text-xs font-mono text-[var(--color-text-muted)]">{s.latency}</span>
                <div className="pulse-dot pulse-dot-green" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
