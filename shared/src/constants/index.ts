// ============================================================
// ATIOS Shared Constants
// ============================================================

export const APP_NAME = 'ATIOS';
export const APP_DESCRIPTION = 'Autonomous Trading Intelligence Operating System';
export const APP_VERSION = '0.1.0';

// ---- API ----
export const API_PREFIX = '/api/v1';
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ---- Risk Limits (Defaults) ----
export const DEFAULT_RISK_LIMITS = {
  maxPositionSize: 0.05, // 5% of portfolio per position
  maxExposure: 0.80, // 80% total exposure
  maxDrawdown: 0.10, // 10% max drawdown
  dailyLossLimit: 0.02, // 2% daily loss limit
  weeklyLossLimit: 0.05, // 5% weekly loss limit
  monthlyLossLimit: 0.10, // 10% monthly loss limit
  maxCorrelation: 0.70, // 70% max correlation between positions
  maxConcentration: 0.25, // 25% max in a single sector
} as const;

// ---- Timeframes ----
export const TIMEFRAMES = {
  '1m': 60,
  '5m': 300,
  '15m': 900,
  '1h': 3600,
  '4h': 14400,
  '1d': 86400,
  '1w': 604800,
} as const;

// ---- WebSocket Events ----
export const WS_EVENTS = {
  // Client → Server
  SUBSCRIBE_TICKER: 'subscribe:ticker',
  UNSUBSCRIBE_TICKER: 'unsubscribe:ticker',
  SUBSCRIBE_PORTFOLIO: 'subscribe:portfolio',
  SUBSCRIBE_SYSTEM: 'subscribe:system',

  // Server → Client
  PRICE_UPDATE: 'price:update',
  TRADE_UPDATE: 'trade:update',
  PORTFOLIO_UPDATE: 'portfolio:update',
  RISK_ALERT: 'risk:alert',
  SYSTEM_HEALTH: 'system:health',
  FORECAST_UPDATE: 'forecast:update',
  NOTIFICATION: 'notification',
} as const;

// ---- Health Check ----
export const HEALTH_CHECK_INTERVAL_MS = 30_000; // 30 seconds
export const HEALTH_CHECK_TIMEOUT_MS = 5_000; // 5 seconds

// ---- Disclaimer ----
export const RISK_DISCLAIMER = `
ATIOS does NOT guarantee profits, accuracy, successful predictions, or returns.
All forecasts contain uncertainty and are probabilistic in nature.
Past performance is not indicative of future results.
Trading involves substantial risk of loss. Only trade with capital you can afford to lose.
`.trim();
