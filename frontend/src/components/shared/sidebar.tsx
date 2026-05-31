'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  Brain,
  ArrowLeftRight,
  GitBranch,
  History,
  AlertTriangle,
  Shield,
  PieChart,
  Cpu,
  Activity,
  HeartPulse,
  FileSearch,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/ui-store';

const navItems = [
  {
    section: 'INTELLIGENCE',
    items: [
      { href: '/executive', label: 'Executive', icon: LayoutDashboard },
      { href: '/market-intelligence', label: 'Market Intel', icon: BarChart3 },
      { href: '/forecasts', label: 'Forecasts', icon: TrendingUp },
      { href: '/explainability', label: 'Explainability', icon: Brain },
    ],
  },
  {
    section: 'TRADING',
    items: [
      { href: '/trades', label: 'Trades', icon: ArrowLeftRight },
      { href: '/trade-lifecycle', label: 'Lifecycle', icon: GitBranch },
      { href: '/strategies', label: 'Strategies', icon: Zap },
      { href: '/historical-replay', label: 'Replay', icon: History },
      { href: '/failure-analysis', label: 'Failures', icon: AlertTriangle },
    ],
  },
  {
    section: 'RISK & PORTFOLIO',
    items: [
      { href: '/risk', label: 'Risk', icon: Shield },
      { href: '/portfolio', label: 'Portfolio', icon: PieChart },
    ],
  },
  {
    section: 'OPERATIONS',
    items: [
      { href: '/system', label: 'System', icon: Cpu },
      { href: '/self-healing', label: 'Self-Healing', icon: HeartPulse },
      { href: '/audit', label: 'Audit', icon: FileSearch },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen flex flex-col',
        'bg-[var(--color-bg-secondary)] border-r border-[var(--color-border)]',
        'transition-all duration-300 ease-in-out',
        sidebarCollapsed ? 'w-[68px]' : 'w-[240px]',
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-[var(--color-border)]">
        <div
          className="flex items-center justify-center w-9 h-9 rounded-lg"
          style={{ background: 'var(--gradient-accent)' }}
        >
          <Activity className="w-5 h-5 text-white" />
        </div>
        {!sidebarCollapsed && (
          <div className="animate-fade-in">
            <h1 className="text-sm font-bold tracking-tight">ATIOS</h1>
            <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest">
              Command Center
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {navItems.map((section) => (
          <div key={section.section}>
            {!sidebarCollapsed && (
              <p className="px-3 mb-2 text-[10px] font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
                {section.section}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium',
                      'transition-all duration-150',
                      isActive
                        ? 'bg-[var(--color-accent-glow)] text-[var(--color-accent-hover)] border border-[var(--color-border-bright)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]',
                      sidebarCollapsed && 'justify-center px-2',
                    )}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <Icon
                      className={cn(
                        'w-[18px] h-[18px] flex-shrink-0',
                        isActive && 'text-[var(--color-accent)]',
                      )}
                    />
                    {!sidebarCollapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                    {isActive && !sidebarCollapsed && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-[var(--color-border)] p-2">
        <button
          onClick={toggleSidebar}
          className="flex items-center justify-center w-full py-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>
    </aside>
  );
}
