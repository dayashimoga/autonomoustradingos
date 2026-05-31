// ============================================================
// ATIOS Shared Types — Core Domain Types
// ============================================================

// ---- Primitives ----

export type UUID = string;
export type ISO8601 = string;
export type Ticker = string;

// ---- Enums ----

export enum TradingMode {
  RESEARCH = 'RESEARCH',
  BACKTEST = 'BACKTEST',
  PAPER = 'PAPER',
  SIMULATION = 'SIMULATION',
  LIVE = 'LIVE',
}

export enum AssetClass {
  STOCK = 'STOCK',
  ETF = 'ETF',
  CRYPTO = 'CRYPTO',
  FOREX = 'FOREX',
  COMMODITY = 'COMMODITY',
}

export enum TradeDirection {
  LONG = 'LONG',
  SHORT = 'SHORT',
}

export enum TradeLifecycleState {
  DETECTED = 'DETECTED',
  VALIDATED = 'VALIDATED',
  APPROVED = 'APPROVED',
  EXECUTED = 'EXECUTED',
  MANAGED = 'MANAGED',
  CLOSED = 'CLOSED',
  REVIEWED = 'REVIEWED',
  ARCHIVED = 'ARCHIVED',
}

export enum MarketRegime {
  TRENDING_BULLISH = 'TRENDING_BULLISH',
  TRENDING_BEARISH = 'TRENDING_BEARISH',
  RANGING = 'RANGING',
  HIGH_VOLATILITY = 'HIGH_VOLATILITY',
  LOW_VOLATILITY = 'LOW_VOLATILITY',
  CRISIS = 'CRISIS',
}

export enum StrategyType {
  TREND_FOLLOWING = 'TREND_FOLLOWING',
  MEAN_REVERSION = 'MEAN_REVERSION',
  VOLATILITY = 'VOLATILITY',
  STATISTICAL = 'STATISTICAL',
  PORTFOLIO = 'PORTFOLIO',
}

export enum StrategyStatus {
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  RETIRED = 'RETIRED',
  BACKTESTING = 'BACKTESTING',
  PROMOTED = 'PROMOTED',
  DEMOTED = 'DEMOTED',
}

export enum TimeHorizon {
  ONE_HOUR = '1H',
  FOUR_HOURS = '4H',
  TWENTY_FOUR_HOURS = '24H',
  WEEKLY = '1W',
  MONTHLY = '1M',
}

export enum ForecastScenario {
  BULLISH = 'BULLISH',
  NEUTRAL = 'NEUTRAL',
  BEARISH = 'BEARISH',
}

export enum RiskLevel {
  MINIMAL = 'MINIMAL',
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export enum CircuitBreakerState {
  CLOSED = 'CLOSED', // Normal operation
  OPEN = 'OPEN', // Trading halted
  HALF_OPEN = 'HALF_OPEN', // Testing recovery
}

export enum FailureCategory {
  SIGNAL_FAILURE = 'SIGNAL_FAILURE',
  REGIME_SHIFT = 'REGIME_SHIFT',
  EXECUTION_FAILURE = 'EXECUTION_FAILURE',
  LIQUIDITY_ISSUE = 'LIQUIDITY_ISSUE',
  RISK_MISCALCULATION = 'RISK_MISCALCULATION',
  EXTERNAL_EVENT = 'EXTERNAL_EVENT',
}

export enum UserRole {
  ADMIN = 'ADMIN',
  TRADER = 'TRADER',
  ANALYST = 'ANALYST',
  VIEWER = 'VIEWER',
}

export enum AuditAction {
  DECISION = 'DECISION',
  TRADE = 'TRADE',
  FORECAST = 'FORECAST',
  PARAMETER_CHANGE = 'PARAMETER_CHANGE',
  DEPLOYMENT = 'DEPLOYMENT',
  STRATEGY_CHANGE = 'STRATEGY_CHANGE',
  RISK_OVERRIDE = 'RISK_OVERRIDE',
  SYSTEM_EVENT = 'SYSTEM_EVENT',
}

// ---- Value Objects ----

export interface Money {
  amount: number;
  currency: string;
}

export interface Percentage {
  value: number; // 0-100
}

export interface Confidence {
  score: number; // 0-1
  label: 'VERY_LOW' | 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';
}

export interface ProbabilityDistribution {
  mean: number;
  median: number;
  stdDev: number;
  percentiles: {
    p5: number;
    p25: number;
    p50: number;
    p75: number;
    p95: number;
  };
}

export interface HealthScore {
  score: number; // 0-100
  status: 'HEALTHY' | 'DEGRADED' | 'UNHEALTHY' | 'CRITICAL';
  lastChecked: ISO8601;
}

// ---- Market Data ----

export interface OHLCV {
  ticker: Ticker;
  timestamp: ISO8601;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface OrderBookEntry {
  price: number;
  quantity: number;
  orders: number;
}

export interface OrderBook {
  ticker: Ticker;
  timestamp: ISO8601;
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
  spread: number;
}

// ---- Performance Metrics ----

export interface PerformanceMetrics {
  totalReturn: number;
  dailyPnl: number;
  weeklyPnl: number;
  monthlyPnl: number;
  lifetimePnl: number;
  sharpeRatio: number;
  sortinoRatio: number;
  maxDrawdown: number;
  currentDrawdown: number;
  winRate: number;
  profitFactor: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
}

// ---- Forecast ----

export interface ForecastResult {
  id: UUID;
  ticker: Ticker;
  horizon: TimeHorizon;
  generatedAt: ISO8601;
  scenarios: {
    scenario: ForecastScenario;
    targetPrice: number;
    probability: number;
    confidence: Confidence;
    supportingFactors: string[];
    riskFactors: string[];
    assumptions: string[];
  }[];
  probabilityDistribution: ProbabilityDistribution;
  historicalAccuracy: number;
}

// ---- Explainability ----

export interface DecisionExplanation {
  id: UUID;
  decision: string;
  timestamp: ISO8601;
  inputs: { name: string; value: string | number; weight: number }[];
  signals: { name: string; value: string | number; direction: string }[];
  reasoning: string;
  confidence: Confidence;
  riskAnalysis: string;
  alternativesConsidered: {
    alternative: string;
    reason: string;
    rejectionReason: string;
  }[];
  outcome?: {
    result: string;
    variance: number;
    timestamp: ISO8601;
  };
}

// ---- System Health ----

export interface SystemHealth {
  cpu: number;
  memory: number;
  latency: number;
  database: HealthScore;
  exchange: HealthScore;
  queue: HealthScore;
  api: HealthScore;
  overall: HealthScore;
}

// ---- API Response Wrappers ----

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
    timestamp: ISO8601;
  };
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta: {
    timestamp: ISO8601;
    requestId: UUID;
  };
}
