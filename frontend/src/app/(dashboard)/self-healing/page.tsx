'use client';

import { HeartPulse, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

const healingEvents = [
  { time: '14:32:00', type: 'CONNECTION_RETRY', service: 'Binance WS', action: 'Auto-reconnected WebSocket after timeout', success: true, duration: '1.2s' },
  { time: '12:15:30', type: 'ENDPOINT_SWITCH', service: 'Market Data', action: 'Switched from primary to fallback data source (Yahoo → Alpha Vantage)', success: true, duration: '0.8s' },
  { time: '09:45:12', type: 'SERVICE_RESTART', service: 'Analytics', action: 'Restarted analytics service after memory threshold exceeded', success: true, duration: '3.4s' },
  { time: '08:20:00', type: 'DATA_CORRECTION', service: 'Market Data', action: 'Detected and corrected stale price data for ETH/USDT from CoinGecko', success: true, duration: '0.3s' },
  { time: '03:10:45', type: 'RATE_LIMIT', service: 'Alpha Vantage', action: 'Rate limit hit — queued requests, switched to Yahoo Finance backup', success: true, duration: '0.1s' },
];

const stats = [
  { label: 'Total Recoveries', value: '47', period: 'Last 30 days' },
  { label: 'Success Rate', value: '97.8%', period: 'All time' },
  { label: 'Avg Recovery Time', value: '1.4s', period: 'Last 30 days' },
  { label: 'Uptime', value: '99.97%', period: 'Last 90 days' },
];

export default function SelfHealingPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Self-Healing Monitor</h1><p className="text-sm text-[var(--color-text-muted)] mt-1">Automatic failure recovery, data source rotation, and service health</p></div>
      <div className="dashboard-grid">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <div className="card-body">
              <p className="stat-label">{s.label}</p>
              <p className="stat-value text-xl mt-1">{s.value}</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">{s.period}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-header flex items-center gap-2"><HeartPulse className="w-4 h-4 text-emerald-400" /><h3 className="text-sm font-semibold">Recovery Actions</h3></div>
        <div className="card-body space-y-3">
          {healingEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-[var(--color-bg-tertiary)]">
              {e.success ? <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="badge badge-info">{e.type.replace('_', ' ')}</span>
                  <span className="text-xs text-[var(--color-text-muted)]">{e.service}</span>
                  <span className="text-xs font-mono text-[var(--color-text-muted)] ml-auto">{e.time} · {e.duration}</span>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)]">{e.action}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
