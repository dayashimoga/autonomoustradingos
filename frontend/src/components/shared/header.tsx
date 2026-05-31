'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '../providers/theme-provider';
import {
  Sun,
  Moon,
  Bell,
  Search,
  Radio,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/ui-store';

const modeColors: Record<string, string> = {
  RESEARCH: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  BACKTEST: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  PAPER: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  SIMULATION: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  LIVE: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
};

export function Header() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { tradingMode, sidebarCollapsed } = useUIStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-16',
        'flex items-center justify-between px-6',
        'bg-[var(--color-bg-secondary)]/80 backdrop-blur-xl',
        'border-b border-[var(--color-border)]',
        'transition-all duration-300',
        sidebarCollapsed ? 'left-[68px]' : 'left-[240px]',
      )}
    >
      {/* Left: Search */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-muted)] text-sm hover:border-[var(--color-border-bright)] transition-colors">
          <Search className="w-4 h-4" />
          <span className="hidden md:inline">Search...</span>
          <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[var(--color-bg-primary)] text-[10px] font-mono text-[var(--color-text-muted)]">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Center: System Status */}
      <div className="hidden lg:flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="pulse-dot pulse-dot-green" />
          <span className="text-xs text-[var(--color-text-muted)]">System Healthy</span>
        </div>
        <div className="w-px h-4 bg-[var(--color-border)]" />
        <div className="flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-xs text-[var(--color-text-muted)]">Markets Open</span>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-3">
        {/* Trading Mode Badge */}
        <div
          className={cn(
            'flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border',
            'uppercase tracking-wider',
            modeColors[tradingMode] || modeColors.PAPER,
          )}
        >
          <div
            className={cn(
              'w-1.5 h-1.5 rounded-full',
              tradingMode === 'LIVE' ? 'bg-emerald-400 animate-pulse' : 'bg-current opacity-60',
            )}
          />
          {tradingMode}
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-accent)] rounded-full" />
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
        >
          {!mounted ? (
            <div className="w-4 h-4" />
          ) : theme === 'dark' ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </button>
      </div>
    </header>
  );
}
