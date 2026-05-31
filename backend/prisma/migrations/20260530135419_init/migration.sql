-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'TRADER', 'ANALYST', 'VIEWER');

-- CreateEnum
CREATE TYPE "AssetClass" AS ENUM ('STOCK', 'ETF', 'CRYPTO', 'FOREX', 'COMMODITY');

-- CreateEnum
CREATE TYPE "StrategyType" AS ENUM ('TREND_FOLLOWING', 'MEAN_REVERSION', 'VOLATILITY', 'STATISTICAL', 'PORTFOLIO');

-- CreateEnum
CREATE TYPE "StrategyStatus" AS ENUM ('ACTIVE', 'PAUSED', 'RETIRED', 'BACKTESTING', 'PROMOTED', 'DEMOTED');

-- CreateEnum
CREATE TYPE "TradeDirection" AS ENUM ('LONG', 'SHORT');

-- CreateEnum
CREATE TYPE "TradeLifecycleState" AS ENUM ('DETECTED', 'VALIDATED', 'APPROVED', 'EXECUTED', 'MANAGED', 'CLOSED', 'REVIEWED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "TradingMode" AS ENUM ('RESEARCH', 'BACKTEST', 'PAPER', 'SIMULATION', 'LIVE');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'VIEWER',
    "mfa_enabled" BOOLEAN NOT NULL DEFAULT false,
    "mfa_secret" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "last_login_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "refresh_token" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "assets" (
    "id" TEXT NOT NULL,
    "ticker" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "asset_class" "AssetClass" NOT NULL,
    "exchange" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ohlcv_data" (
    "id" TEXT NOT NULL,
    "asset_id" TEXT NOT NULL,
    "timeframe" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,
    "open" DOUBLE PRECISION NOT NULL,
    "high" DOUBLE PRECISION NOT NULL,
    "low" DOUBLE PRECISION NOT NULL,
    "close" DOUBLE PRECISION NOT NULL,
    "volume" DOUBLE PRECISION NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'primary',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ohlcv_data_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "market_regime_records" (
    "id" TEXT NOT NULL,
    "ticker" TEXT NOT NULL,
    "regime" TEXT NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "trend_strength" DOUBLE PRECISION,
    "volatility" DOUBLE PRECISION,
    "evidence" JSONB NOT NULL,
    "detected_at" TIMESTAMP(3) NOT NULL,
    "ended_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "market_regime_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "strategies" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "StrategyType" NOT NULL,
    "description" TEXT,
    "parameters" JSONB NOT NULL,
    "status" "StrategyStatus" NOT NULL DEFAULT 'BACKTESTING',
    "capital_alloc" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "health_score" DOUBLE PRECISION NOT NULL DEFAULT 100,
    "enabled_reason" TEXT,
    "disabled_reason" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "strategies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "strategy_metrics" (
    "id" TEXT NOT NULL,
    "strategy_id" TEXT NOT NULL,
    "period" TEXT NOT NULL,
    "sharpe_ratio" DOUBLE PRECISION NOT NULL,
    "sortino_ratio" DOUBLE PRECISION NOT NULL,
    "win_rate" DOUBLE PRECISION NOT NULL,
    "profit_factor" DOUBLE PRECISION NOT NULL,
    "max_drawdown" DOUBLE PRECISION NOT NULL,
    "total_trades" INTEGER NOT NULL,
    "total_pnl" DOUBLE PRECISION NOT NULL,
    "consistency" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "stability" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "recorded_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "strategy_metrics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "signals" (
    "id" TEXT NOT NULL,
    "strategy_id" TEXT NOT NULL,
    "asset_id" TEXT NOT NULL,
    "direction" "TradeDirection" NOT NULL,
    "strength" DOUBLE PRECISION NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "indicators" JSONB NOT NULL,
    "reasoning" TEXT,
    "generated_at" TIMESTAMP(3) NOT NULL,
    "expires_at" TIMESTAMP(3),
    "consumed" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "signals_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trades" (
    "id" TEXT NOT NULL,
    "asset_id" TEXT NOT NULL,
    "strategy_id" TEXT,
    "user_id" TEXT,
    "direction" "TradeDirection" NOT NULL,
    "lifecycle_state" "TradeLifecycleState" NOT NULL DEFAULT 'DETECTED',
    "quantity" DOUBLE PRECISION NOT NULL,
    "entry_price" DOUBLE PRECISION,
    "exit_price" DOUBLE PRECISION,
    "stop_loss" DOUBLE PRECISION,
    "take_profit" DOUBLE PRECISION,
    "commission" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "slippage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "pnl" DOUBLE PRECISION,
    "pnl_percentage" DOUBLE PRECISION,
    "confidence" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "risk_score" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "trading_mode" "TradingMode" NOT NULL DEFAULT 'PAPER',
    "entry_reason" TEXT,
    "exit_reason" TEXT,
    "metadata" JSONB,
    "detected_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "executed_at" TIMESTAMP(3),
    "closed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "trades_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trade_lifecycle_events" (
    "id" TEXT NOT NULL,
    "trade_id" TEXT NOT NULL,
    "from_state" "TradeLifecycleState" NOT NULL,
    "to_state" "TradeLifecycleState" NOT NULL,
    "reason" TEXT NOT NULL,
    "metadata" JSONB,
    "occurred_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trade_lifecycle_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "portfolios" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "initial_capital" DOUBLE PRECISION NOT NULL,
    "current_equity" DOUBLE PRECISION NOT NULL,
    "available_capital" DOUBLE PRECISION NOT NULL,
    "total_exposure" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "trading_mode" "TradingMode" NOT NULL DEFAULT 'PAPER',
    "is_default" BOOLEAN NOT NULL DEFAULT false,
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "portfolios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "positions" (
    "id" TEXT NOT NULL,
    "portfolio_id" TEXT NOT NULL,
    "ticker" TEXT NOT NULL,
    "direction" "TradeDirection" NOT NULL,
    "quantity" DOUBLE PRECISION NOT NULL,
    "avg_entry_price" DOUBLE PRECISION NOT NULL,
    "current_price" DOUBLE PRECISION NOT NULL,
    "unrealized_pnl" DOUBLE PRECISION NOT NULL,
    "risk_contrib" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "opened_at" TIMESTAMP(3) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "positions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "portfolio_snapshots" (
    "id" TEXT NOT NULL,
    "portfolio_id" TEXT NOT NULL,
    "equity" DOUBLE PRECISION NOT NULL,
    "cash" DOUBLE PRECISION NOT NULL,
    "exposure" DOUBLE PRECISION NOT NULL,
    "drawdown" DOUBLE PRECISION NOT NULL,
    "daily_pnl" DOUBLE PRECISION NOT NULL,
    "sharpe_ratio" DOUBLE PRECISION,
    "sortino_ratio" DOUBLE PRECISION,
    "snapshot_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "portfolio_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "risk_profiles" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "max_position_size" DOUBLE PRECISION NOT NULL,
    "max_exposure" DOUBLE PRECISION NOT NULL,
    "max_drawdown" DOUBLE PRECISION NOT NULL,
    "daily_loss_limit" DOUBLE PRECISION NOT NULL,
    "weekly_loss_limit" DOUBLE PRECISION NOT NULL,
    "monthly_loss_limit" DOUBLE PRECISION NOT NULL,
    "circuit_breaker_state" TEXT NOT NULL DEFAULT 'CLOSED',
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "risk_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "risk_events" (
    "id" TEXT NOT NULL,
    "risk_profile_id" TEXT,
    "event_type" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "limit_type" TEXT,
    "current_value" DOUBLE PRECISION,
    "limit_value" DOUBLE PRECISION,
    "action" TEXT NOT NULL,
    "details" JSONB,
    "resolved_at" TIMESTAMP(3),
    "occurred_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "risk_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "forecasts" (
    "id" TEXT NOT NULL,
    "asset_id" TEXT NOT NULL,
    "horizon" TEXT NOT NULL,
    "bullish_target" DOUBLE PRECISION NOT NULL,
    "bullish_probability" DOUBLE PRECISION NOT NULL,
    "neutral_target" DOUBLE PRECISION NOT NULL,
    "neutral_probability" DOUBLE PRECISION NOT NULL,
    "bearish_target" DOUBLE PRECISION NOT NULL,
    "bearish_probability" DOUBLE PRECISION NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "probability_dist" JSONB NOT NULL,
    "supporting_evidence" JSONB NOT NULL,
    "assumptions" JSONB NOT NULL,
    "risk_factors" JSONB NOT NULL,
    "historical_accuracy" DOUBLE PRECISION,
    "actual_outcome" DOUBLE PRECISION,
    "outcome_recorded_at" TIMESTAMP(3),
    "generated_at" TIMESTAMP(3) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "forecasts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "decision_trails" (
    "id" TEXT NOT NULL,
    "trade_id" TEXT,
    "decision_type" TEXT NOT NULL,
    "decision" TEXT NOT NULL,
    "inputs" JSONB NOT NULL,
    "signals" JSONB NOT NULL,
    "reasoning" TEXT NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "risk_analysis" TEXT NOT NULL,
    "alternatives_considered" JSONB NOT NULL,
    "weights" JSONB NOT NULL,
    "outcome" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "decision_trails_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_records" (
    "id" TEXT NOT NULL,
    "user_id" TEXT,
    "action" TEXT NOT NULL,
    "resource_type" TEXT NOT NULL,
    "resource_id" TEXT,
    "previous_value" JSONB,
    "new_value" JSONB,
    "details" JSONB,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "correlation_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_health_records" (
    "id" TEXT NOT NULL,
    "service" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "cpu" DOUBLE PRECISION,
    "memory" DOUBLE PRECISION,
    "latency" DOUBLE PRECISION,
    "details" JSONB,
    "recorded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "system_health_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "self_healing_records" (
    "id" TEXT NOT NULL,
    "failure_type" TEXT NOT NULL,
    "service" TEXT NOT NULL,
    "recovery_action" TEXT NOT NULL,
    "success" BOOLEAN NOT NULL,
    "details" TEXT,
    "duration_ms" INTEGER,
    "occurred_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "self_healing_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "backtest_runs" (
    "id" TEXT NOT NULL,
    "strategy_id" TEXT,
    "ticker" TEXT NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "initial_capital" DOUBLE PRECISION NOT NULL,
    "final_equity" DOUBLE PRECISION,
    "total_return" DOUBLE PRECISION,
    "sharpe_ratio" DOUBLE PRECISION,
    "sortino_ratio" DOUBLE PRECISION,
    "max_drawdown" DOUBLE PRECISION,
    "win_rate" DOUBLE PRECISION,
    "profit_factor" DOUBLE PRECISION,
    "total_trades" INTEGER,
    "parameters" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "result_data" JSONB,
    "error_message" TEXT,
    "started_at" TIMESTAMP(3),
    "completed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "backtest_runs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_token_key" ON "sessions"("token");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_refresh_token_key" ON "sessions"("refresh_token");

-- CreateIndex
CREATE INDEX "sessions_user_id_idx" ON "sessions"("user_id");

-- CreateIndex
CREATE INDEX "sessions_expires_at_idx" ON "sessions"("expires_at");

-- CreateIndex
CREATE UNIQUE INDEX "assets_ticker_key" ON "assets"("ticker");

-- CreateIndex
CREATE INDEX "ohlcv_data_asset_id_timeframe_timestamp_idx" ON "ohlcv_data"("asset_id", "timeframe", "timestamp");

-- CreateIndex
CREATE INDEX "ohlcv_data_timestamp_idx" ON "ohlcv_data"("timestamp");

-- CreateIndex
CREATE UNIQUE INDEX "ohlcv_data_asset_id_timeframe_timestamp_key" ON "ohlcv_data"("asset_id", "timeframe", "timestamp");

-- CreateIndex
CREATE INDEX "market_regime_records_ticker_detected_at_idx" ON "market_regime_records"("ticker", "detected_at");

-- CreateIndex
CREATE UNIQUE INDEX "strategies_name_key" ON "strategies"("name");

-- CreateIndex
CREATE INDEX "strategy_metrics_strategy_id_recorded_at_idx" ON "strategy_metrics"("strategy_id", "recorded_at");

-- CreateIndex
CREATE INDEX "signals_strategy_id_generated_at_idx" ON "signals"("strategy_id", "generated_at");

-- CreateIndex
CREATE INDEX "signals_asset_id_generated_at_idx" ON "signals"("asset_id", "generated_at");

-- CreateIndex
CREATE INDEX "trades_asset_id_created_at_idx" ON "trades"("asset_id", "created_at");

-- CreateIndex
CREATE INDEX "trades_strategy_id_created_at_idx" ON "trades"("strategy_id", "created_at");

-- CreateIndex
CREATE INDEX "trades_lifecycle_state_idx" ON "trades"("lifecycle_state");

-- CreateIndex
CREATE INDEX "trades_trading_mode_created_at_idx" ON "trades"("trading_mode", "created_at");

-- CreateIndex
CREATE INDEX "trade_lifecycle_events_trade_id_occurred_at_idx" ON "trade_lifecycle_events"("trade_id", "occurred_at");

-- CreateIndex
CREATE UNIQUE INDEX "portfolios_name_key" ON "portfolios"("name");

-- CreateIndex
CREATE UNIQUE INDEX "positions_portfolio_id_ticker_direction_key" ON "positions"("portfolio_id", "ticker", "direction");

-- CreateIndex
CREATE INDEX "portfolio_snapshots_portfolio_id_snapshot_at_idx" ON "portfolio_snapshots"("portfolio_id", "snapshot_at");

-- CreateIndex
CREATE UNIQUE INDEX "risk_profiles_name_key" ON "risk_profiles"("name");

-- CreateIndex
CREATE INDEX "risk_events_event_type_occurred_at_idx" ON "risk_events"("event_type", "occurred_at");

-- CreateIndex
CREATE INDEX "risk_events_severity_idx" ON "risk_events"("severity");

-- CreateIndex
CREATE INDEX "forecasts_asset_id_horizon_generated_at_idx" ON "forecasts"("asset_id", "horizon", "generated_at");

-- CreateIndex
CREATE INDEX "forecasts_generated_at_idx" ON "forecasts"("generated_at");

-- CreateIndex
CREATE INDEX "decision_trails_trade_id_idx" ON "decision_trails"("trade_id");

-- CreateIndex
CREATE INDEX "decision_trails_decision_type_created_at_idx" ON "decision_trails"("decision_type", "created_at");

-- CreateIndex
CREATE INDEX "audit_records_user_id_created_at_idx" ON "audit_records"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_records_action_created_at_idx" ON "audit_records"("action", "created_at");

-- CreateIndex
CREATE INDEX "audit_records_resource_type_resource_id_idx" ON "audit_records"("resource_type", "resource_id");

-- CreateIndex
CREATE INDEX "audit_records_correlation_id_idx" ON "audit_records"("correlation_id");

-- CreateIndex
CREATE INDEX "system_health_records_service_recorded_at_idx" ON "system_health_records"("service", "recorded_at");

-- CreateIndex
CREATE INDEX "self_healing_records_service_occurred_at_idx" ON "self_healing_records"("service", "occurred_at");

-- CreateIndex
CREATE INDEX "self_healing_records_failure_type_idx" ON "self_healing_records"("failure_type");

-- CreateIndex
CREATE INDEX "backtest_runs_strategy_id_created_at_idx" ON "backtest_runs"("strategy_id", "created_at");

-- CreateIndex
CREATE INDEX "backtest_runs_status_idx" ON "backtest_runs"("status");

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ohlcv_data" ADD CONSTRAINT "ohlcv_data_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "strategy_metrics" ADD CONSTRAINT "strategy_metrics_strategy_id_fkey" FOREIGN KEY ("strategy_id") REFERENCES "strategies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "signals" ADD CONSTRAINT "signals_strategy_id_fkey" FOREIGN KEY ("strategy_id") REFERENCES "strategies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "signals" ADD CONSTRAINT "signals_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trades" ADD CONSTRAINT "trades_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trades" ADD CONSTRAINT "trades_strategy_id_fkey" FOREIGN KEY ("strategy_id") REFERENCES "strategies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trades" ADD CONSTRAINT "trades_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trade_lifecycle_events" ADD CONSTRAINT "trade_lifecycle_events_trade_id_fkey" FOREIGN KEY ("trade_id") REFERENCES "trades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "positions" ADD CONSTRAINT "positions_portfolio_id_fkey" FOREIGN KEY ("portfolio_id") REFERENCES "portfolios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "portfolio_snapshots" ADD CONSTRAINT "portfolio_snapshots_portfolio_id_fkey" FOREIGN KEY ("portfolio_id") REFERENCES "portfolios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "risk_events" ADD CONSTRAINT "risk_events_risk_profile_id_fkey" FOREIGN KEY ("risk_profile_id") REFERENCES "risk_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forecasts" ADD CONSTRAINT "forecasts_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "decision_trails" ADD CONSTRAINT "decision_trails_trade_id_fkey" FOREIGN KEY ("trade_id") REFERENCES "trades"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_records" ADD CONSTRAINT "audit_records_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
