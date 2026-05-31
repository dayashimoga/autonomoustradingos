import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  sidebarCollapsed: boolean;
  activeDashboard: string;
  commandPaletteOpen: boolean;
  tradingMode: 'RESEARCH' | 'BACKTEST' | 'PAPER' | 'SIMULATION' | 'LIVE';
  theme: 'dark' | 'light' | 'system';

  // Actions
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setActiveDashboard: (dashboard: string) => void;
  toggleCommandPalette: () => void;
  setTradingMode: (mode: UIState['tradingMode']) => void;
  setTheme: (theme: UIState['theme']) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      activeDashboard: 'executive',
      commandPaletteOpen: false,
      tradingMode: 'PAPER',
      theme: 'dark',

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) =>
        set({ sidebarCollapsed: collapsed }),
      setActiveDashboard: (dashboard) =>
        set({ activeDashboard: dashboard }),
      toggleCommandPalette: () =>
        set((state) => ({
          commandPaletteOpen: !state.commandPaletteOpen,
        })),
      setTradingMode: (mode) => set({ tradingMode: mode }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'atios-ui-state',
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        tradingMode: state.tradingMode,
        theme: state.theme,
      }),
    },
  ),
);
