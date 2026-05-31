// ============================================================
// ATIOS Shared Events — Domain Event Contracts
// ============================================================

import type { UUID, ISO8601, Ticker, Confidence } from '../types';

// ---- Base Event ----

export interface DomainEvent {
  eventId: UUID;
  eventType: string;
  timestamp: ISO8601;
  source: string;
  correlationId: UUID;
  causationId?: UUID;
  payload: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

// ---- Market Events ----

export interface MarketDataReceivedEvent extends DomainEvent {
  eventType: 'market.data.received';
  payload: {
    ticker: Ticker;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    timestamp: ISO8601;
  };
}

export interface MarketRegimeChangedEvent extends DomainEvent {
  eventType: 'market.regime.changed';
  payload: {
    ticker: Ticker;
    previousRegime: string;
    newRegime: string;
    confidence: Confidence;
    evidence: string[];
  };
}

// ---- Trade Events ----

export interface TradeSignalGeneratedEvent extends DomainEvent {
  eventType: 'trade.signal.generated';
  payload: {
    ticker: Ticker;
    direction: 'LONG' | 'SHORT';
    strategyId: UUID;
    confidence: Confidence;
    signals: { name: string; value: number }[];
  };
}

export interface TradeExecutedEvent extends DomainEvent {
  eventType: 'trade.executed';
  payload: {
    tradeId: UUID;
    ticker: Ticker;
    direction: 'LONG' | 'SHORT';
    quantity: number;
    price: number;
    commission: number;
    timestamp: ISO8601;
  };
}

export interface TradeClosedEvent extends DomainEvent {
  eventType: 'trade.closed';
  payload: {
    tradeId: UUID;
    ticker: Ticker;
    entryPrice: number;
    exitPrice: number;
    pnl: number;
    pnlPercentage: number;
    holdingPeriod: number;
    closeReason: string;
  };
}

// ---- Strategy Events ----

export interface StrategyPromotedEvent extends DomainEvent {
  eventType: 'strategy.promoted';
  payload: {
    strategyId: UUID;
    strategyName: string;
    reason: string;
    metrics: Record<string, number>;
  };
}

export interface StrategyRetiredEvent extends DomainEvent {
  eventType: 'strategy.retired';
  payload: {
    strategyId: UUID;
    strategyName: string;
    reason: string;
    finalMetrics: Record<string, number>;
  };
}

// ---- Risk Events ----

export interface RiskLimitBreachedEvent extends DomainEvent {
  eventType: 'risk.limit.breached';
  payload: {
    limitType: string;
    currentValue: number;
    limitValue: number;
    severity: 'WARNING' | 'CRITICAL';
    action: string;
  };
}

export interface CircuitBreakerTriggeredEvent extends DomainEvent {
  eventType: 'risk.circuit_breaker.triggered';
  payload: {
    reason: string;
    previousState: string;
    newState: string;
    affectedStrategies: UUID[];
    requiredAction: string;
  };
}

// ---- Forecast Events ----

export interface ForecastGeneratedEvent extends DomainEvent {
  eventType: 'forecast.generated';
  payload: {
    forecastId: UUID;
    ticker: Ticker;
    horizon: string;
    confidence: Confidence;
    bullishTarget: number;
    bearishTarget: number;
    neutralTarget: number;
  };
}

// ---- System Events ----

export interface SystemHealthChangedEvent extends DomainEvent {
  eventType: 'system.health.changed';
  payload: {
    service: string;
    previousStatus: string;
    newStatus: string;
    details: string;
  };
}

export interface SelfHealingActionEvent extends DomainEvent {
  eventType: 'system.self_healing.action';
  payload: {
    failureType: string;
    recoveryAction: string;
    success: boolean;
    details: string;
  };
}

// ---- Audit Events ----

export interface AuditRecordCreatedEvent extends DomainEvent {
  eventType: 'audit.record.created';
  payload: {
    auditId: UUID;
    action: string;
    userId: UUID;
    resourceType: string;
    resourceId: UUID;
    details: Record<string, unknown>;
  };
}

// ---- NATS Subject Constants ----

export const NATS_SUBJECTS = {
  // Market data
  MARKET_DATA: 'atios.market.data',
  MARKET_DATA_TICKER: (ticker: string) => `atios.market.data.${ticker}`,
  MARKET_REGIME: 'atios.market.regime',

  // Trade lifecycle
  TRADE_SIGNAL: 'atios.trade.signal',
  TRADE_EXECUTED: 'atios.trade.executed',
  TRADE_CLOSED: 'atios.trade.closed',
  TRADE_LIFECYCLE: 'atios.trade.lifecycle',

  // Strategy
  STRATEGY_UPDATE: 'atios.strategy.update',
  STRATEGY_METRICS: 'atios.strategy.metrics',

  // Risk
  RISK_ALERT: 'atios.risk.alert',
  RISK_CIRCUIT_BREAKER: 'atios.risk.circuit_breaker',

  // Forecast
  FORECAST_GENERATED: 'atios.forecast.generated',
  FORECAST_REQUEST: 'atios.forecast.request',

  // Analytics
  ANALYTICS_BACKTEST_REQUEST: 'atios.analytics.backtest.request',
  ANALYTICS_BACKTEST_RESULT: 'atios.analytics.backtest.result',
  ANALYTICS_STRESS_TEST: 'atios.analytics.stress_test',

  // System
  SYSTEM_HEALTH: 'atios.system.health',
  SYSTEM_SELF_HEALING: 'atios.system.self_healing',

  // Audit
  AUDIT_RECORD: 'atios.audit.record',
} as const;
