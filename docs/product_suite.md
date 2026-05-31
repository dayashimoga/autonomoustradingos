# ATIOS Enterprise Documentation — Product & Business Requirements Suite
**Version**: 1.0.0  
**Author**: ATIOS Product Management & Business Analysis Team  
**Last Updated**: 2026-05-30  
**Status**: APPROVED  

---

## 📋 1. Product Requirements Document (PRD)

### Vision
To empower trading institutions and independent quantitative operators with a self-healing, deterministic, and 100% explainable autonomous trading system that functions with zero data-feed subscription overhead.

### Objectives
* Achieve 24/7 continuous autonomous market monitoring across Crypto, Stocks, ETFs, and Forex.
* Ensure a response latency of < 50ms from signal validation to order routing.
* Eradicate "black-box" risk by forcing deterministic evidence links on all automated executions.
* Deliver highly secure, local-first operational tooling with multi-factor authentication and append-only audits.

### Scope
* **In-Scope**:
  - Ingestion from Binance public streams and Yahoo Finance scrapers.
  - Multi-horizon probabilistic forecasting and trend analysis modules.
  - 14 interactive Next.js dashboards.
  - Position concentration checks, risk drawdown circuit breakers, and safe-mode state overrides.
  - State machine order tracking with 8 rigid transitions.
* **Out-of-Scope**:
  - High-Frequency Trading (HFT) sub-millisecond execution.
  - Direct execution integration with traditional stock brokers other than Alpaca.
  - Multi-tenant cloud-hosted SaaS operations (ATIOS is designed as a secure private instance).

### Functional Requirements
1. **Real-time Price Harvesting**: The system must stream BTC/ETH prices with a latency < 200ms and poll equities at customizable intervals (default 3m) using rotating user-agents.
2. **Deterministic State Locking**: When a trade signal is detected, the system must lock its state as `DETECTED` and store it in PostgreSQL before evaluating entry.
3. **Emergency Halt**: Admin users must be able to toggle a manual circuit breaker to `OPEN` state, immediately stopping all automated execution routes.
4. **Audit Query Trail**: Every state transition must insert a line into the immutable `AuditRecord` table with zero update/delete permissions.

### Non-Functional Requirements
* **Reliability**: Maintain a 99.9% uptime for WebSocket ingestion using auto-recovery reconnect loops.
* **Explainability**: Decision logs must serialize all contributing indicator values (e.g. RSI, EMA) and weight structures at the exact millisecond of signal evaluation.
* **Security**: Support JWT session tokens with a 15-minute expiry, matching secure HttpOnly cookies, and optional TOTP MFA keys.
* **Performance**: Redis hot-cache queries must resolve in < 5ms to feed live frontend charts without clogging database connection pools.

### User Stories & Acceptance Criteria

#### User Story 1: Emergency System Halt
*As a Quantitative Risk Manager, I want to immediately halt all active trading strategies with a single click, so that I can protect capital during sudden global market crashes.*
* **Acceptance Criteria**:
  - Clicking the "Emergency Halt" button in the Risk Dashboard updates the circuit breaker state to `OPEN`.
  - The NestJS database transaction successfully writes the manual override event to the `AuditRecord` table.
  - The UI updates globally in less than 500ms to show the safe-mode active state.
  - Any subsequent incoming trade signals are auto-rejected with an `AUDIT_REJECTED` code.

#### User Story 2: Trace Executed Trade Reasoning
*As a Regulatory Auditor, I want to trace a completed trade back to the exact indicators and statistical forecasts that triggered it, so that I can verify compliance.*
* **Acceptance Criteria**:
  - Every trade details modal exposes a "Decision Trail" reference ID.
  - Clicking the reference ID queries `/api/v1/explainability/trails` and loads the exact inputs, weights, and alternative choices considered at the entry moment.
  - Values are read directly from read-only Postgres schemas, ensuring no historical editing can occur.

---

## 📈 2. Business Requirements Document (BRD)

### Business Objectives
* **Capital Protection**: Limit maximum drawdown of active funds to a strict 5.0% threshold.
* **Cost Efficiency**: Minimize operational data and infrastructure costs to $0.00/month by utilizing scraping and free API tiers.
* **Regulatory Proofing**: Maintain complete, tamper-proof logs to ensure SOC2 and ISO 27001 readiness for future institutional funding rounds.

### Key Stakeholders
* **Chief Investment Officer (CIO)**: Oversees strategy allocations and portfolio risk.
* **Head of Risk Management**: Configures circuit breakers, position thresholds, and emergency safeguards.
* **Lead Architect**: Ensures system performance, database integrity, and high-frequency ws routing.
* **Compliance Auditor**: Inspects evidence trails and immutable logs.

### Compliance Requirements
* **Immutable Audit Trail**: Database writes to the `audit_records` table must use a database user account restricted from executing SQL `UPDATE` or `DELETE` statements on that schema.
* **Data Privacy**: No API keys or credentials may be written to console outputs or standard log files. All keys must be loaded via secure environmental variables (`.env`).

---
*End of Product & Business Requirements Suite*
