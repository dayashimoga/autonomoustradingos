# Autonomous Trading Intelligence Operating System (ATIOS) — Implementation Plan

## Overview

Build an institutional-grade, transparent, explainable, and auditable Trading Intelligence Operating System. The system covers market monitoring, analysis, forecasting, strategy evaluation, portfolio management, risk management, trade execution, continuous validation, and autonomous operations — all modes (Research, Backtest, Paper, Simulation, Live) sharing one architecture.

> [!IMPORTANT]
> This is a massive system. We will build it **incrementally across 10 phases**, each producing a working, testable increment. Each phase builds on the prior one and can be verified independently.

---

## ⚡ Truly No-Cost 24/7 Ingestion & Scraping Architecture

To support a **100% free, 24/7 continuous operation** with zero data cost and absolute resilience, the system uses a **multi-source fallback data ingestion and scraping pipeline**:

```mermaid
graph TD
    subgraph "Ingestion Manager (NestJS / python-scheduler)"
        ING["Data Orchestrator<br/>(Rate Limit & Queue Manager)"]
        CACH["Redis Hot Cache<br/>(Fast Ticks / Orderbook)"]
        PERS["PostgreSQL DB<br/>(Long-term OHLCV & Metadata)"]
    end

    subgraph "No-Cost Data Adapters"
        BIN["Binance Public WebSocket / REST<br/>(Crypto - Free, 24/7, No Key)"]
        ALP["Alpaca Market Data SDK<br/>(Stocks/ETFs - Free Tier, Paper API)"]
        YFN["Yahoo Finance / yfinance Scraper<br/>(Free Stocks/ETFs/Forex/Commodities)"]
        FVZ["Finviz / Investing.com Scraping Adapter<br/>(Macro News & Insider Sentiment)"]
    end

    subgraph "Rate-Limit & Evasion Engine"
        UA["Rotating User-Agents"]
        JIT["Jitter & Backoff Queue"]
        ROT["Dynamic IP / Endpoint Rotation"]
    end

    BIN --> ING
    ALP --> ING
    YFN --> ING
    FVZ --> ING
    
    ING --> ROT
    ROT --> UA
    ROT --> JIT
    
    ING --> CACH
    ING --> PERS
```

### 1. Ingestion Sources (100% Free)
- **Crypto (24/7)**: Direct integration with **Binance Public APIs** (REST & WebSockets) for real-time order books, trades, and OHLCV data. Completely free, no API keys or signups required.
- **Stocks & ETFs**: **Alpaca Market Data API** (free tier with standard 200 req/min limits, perfect for real-time paper trading) and **Yahoo Finance (`yfinance` / custom HTML scraper)** for unlimited historical OHLCV data across global equity markets, ETFs, commodities, and Forex.
- **Macro & News Sentiment (Websites)**:
  - **Finviz Parser**: Scrapes stock overview stats, insider transactions, and general news feed headlines.
  - **Investing.com / Reuters**: Extracts macroeconomic data and calendar events.
  - **Fear and Greed Index**: Scrapes global sentiment indicators.

### 2. Intelligent Rate-Limiting & Evasion (24/7 Stability)
- **Token-Bucket Rate Limiter**: Implemented via Redis in NestJS and `aiolimiter` in Python. Calls are automatically queued to guarantee we never breach provider limits.
- **Dynamic Failover & Rotation**: If Alpaca hits a rate limit or goes down, the system immediately switches to fetching real-time data from Yahoo Finance or Google Finance scraping interfaces.
- **Web Scraping Evasion**: Custom headers, random delayed polling (jitter), and **Rotating User-Agents** are applied to all scraper requests to ensure the system is completely indistinguishable from browser traffic, avoiding IP bans and ensuring continuous 24/7 uptime.

### 3. Continuous 24/7 Execution & Self-Healing
- **Lightweight Docker Daemon**: The entire backend (NestJS + Python FastAPI) is designed to run in highly optimized, low-memory Docker containers, making it perfect to deploy on any local machine, home server, or free cloud tier (e.g. Render free tier, Oracle Cloud Free Tier).
- **Auto-Recovery**: If a websocket connection is dropped or a scraper is blocked, the **Self-Healing Engine** automatically triggers a retry sequence, switches to a secondary data source, and updates the System Health dashboard to ensure continuous operations.

---

## User Review Required

> [!WARNING]
> **Exchange / Broker Selection**: We have integrated **Alpaca** (stocks/ETFs, free paper trading API) and **Binance** (crypto) as the starting adapters. These provide complete free market data and trading execution. We will expand to Forex/Commodities via Yahoo Finance scraping.

> [!IMPORTANT]
> **Self-Hosted Security & Authentication**: To keep the system 100% free and private, we have designed a robust **Self-Hosted Authentication System** using JWT tokens, refresh tokens in Redis, and standard Google Authenticator MFA (TOTP), rather than relying on paid services like Clerk or Auth0.

> [!IMPORTANT]
> **Database ORM**: We are using **Prisma** with a PostgreSQL database, combined with a **Redis cache** for lightning-fast hot data storage, maintaining state 24/7 without overhead.

---

## Open Questions

1. **Seeded Assets**: Which specific tickers/pairs should we seed for the initial 24/7 scraping pipeline? (Suggested: `AAPL`, `SPY`, `BTCUSDT`, `ETHUSDT`, `EURUSD=X`).
2. **Scraping Frequency**: What is the default timeframe for live data scraping? (Suggested: 1-minute real-time WebSocket for Crypto, 5-minute polling for Equities to respect free rate-limits, and hourly macro/news sentiment updates).

---

## High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend — Cloudflare Pages"
        FE["Next.js 15 App Router<br/>shadcn/ui + TailwindCSS<br/>Zustand + TanStack Query<br/>Recharts + D3.js<br/>PWA"]
    end

    subgraph "API Gateway — Cloudflare Workers / NestJS"
        GW["Edge API Gateway<br/>Auth + Rate Limiting<br/>Request Routing"]
    end

    subgraph "Backend Services — NestJS"
        direction TB
        CMD["Command Handlers<br/>(CQRS Write)"]
        QRY["Query Handlers<br/>(CQRS Read)"]
        EVT["Event Bus<br/>(Domain Events)"]
        
        subgraph "Domain Layer"
            MKT["Market Intelligence"]
            STR["Strategy Engine"]
            RSK["Risk Engine"]
            PRT["Portfolio Manager"]
            TRD["Trade Executor"]
            FRC["Forecasting Engine"]
            EXP["Explainability Engine"]
            AUD["Audit Engine"]
            SLF["Self-Healing Engine"]
            META["Meta Strategy Engine"]
            TWIN["Digital Twin"]
        end
    end

    subgraph "Analytics — Python"
        PY["FastAPI Analytics Service<br/>Pandas/Polars<br/>Backtesting Engine<br/>Statistical Models<br/>Stress Testing"]
    end

    subgraph "Infrastructure"
        PG["PostgreSQL"]
        RD["Redis"]
        NT["NATS JetStream"]
    end

    FE --> GW
    GW --> CMD
    GW --> QRY
    CMD --> EVT
    EVT --> MKT
    EVT --> STR
    EVT --> RSK
    EVT --> PRT
    EVT --> TRD
    EVT --> FRC
    EVT --> AUD
    CMD --> PG
    QRY --> PG
    QRY --> RD
    EVT --> NT
    NT --> PY
    PY --> NT
    PY --> PG
    SLF --> NT
    META --> STR
    TWIN --> PY
```

---

## Repository Structure

```
h:\autonomoustradingos\
├── .github/
│   ├── workflows/
│   │   ├── ci-pr.yml                    # PR checks: lint, type-check, test, coverage
│   │   ├── ci-main.yml                  # Main: build, test, docs, deploy
│   │   └── ci-security.yml              # Security scans
│   ├── CODEOWNERS
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── ISSUE_TEMPLATE/
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── security/
│   ├── operations/
│   ├── runbooks/
│   ├── user-guides/
│   ├── strategy-guides/
│   └── deployment/
├── frontend/                            # Next.js 15 App
│   ├── src/
│   │   ├── app/                         # App Router
│   │   │   ├── (auth)/                  # Auth routes
│   │   │   ├── (dashboard)/             # Dashboard routes
│   │   │   │   ├── executive/
│   │   │   │   ├── market-intelligence/
│   │   │   │   ├── forecasts/
│   │   │   │   ├── explainability/
│   │   │   │   ├── trades/
│   │   │   │   ├── trade-lifecycle/
│   │   │   │   ├── historical-replay/
│   │   │   │   ├── failure-analysis/
│   │   │   │   ├── risk/
│   │   │   │   ├── portfolio/
│   │   │   │   ├── strategies/
│   │   │   │   ├── system/
│   │   │   │   ├── self-healing/
│   │   │   │   └── audit/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── ui/                      # shadcn/ui components
│   │   │   ├── charts/                  # Recharts + D3 wrappers
│   │   │   ├── dashboard/              # Dashboard-specific components
│   │   │   ├── shared/                  # Sidebar, Header, etc.
│   │   │   └── providers/              # QueryClient, Theme, etc.
│   │   ├── features/                    # Feature-based modules
│   │   ├── hooks/                       # Custom hooks
│   │   ├── lib/                         # Utilities
│   │   ├── store/                       # Zustand stores
│   │   ├── types/                       # TypeScript types
│   │   └── styles/                      # Global styles
│   ├── public/
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
├── backend/                             # NestJS Monorepo
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── common/                      # Shared utilities, decorators, guards
│   │   │   ├── decorators/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── filters/
│   │   │   ├── pipes/
│   │   │   └── interfaces/
│   │   ├── config/                      # Configuration module
│   │   ├── domain/                      # Pure domain layer (no framework deps)
│   │   │   ├── market/
│   │   │   │   ├── entities/
│   │   │   │   ├── value-objects/
│   │   │   │   ├── events/
│   │   │   │   └── ports/              # Repository interfaces
│   │   │   ├── strategy/
│   │   │   ├── risk/
│   │   │   ├── portfolio/
│   │   │   ├── trade/
│   │   │   ├── forecast/
│   │   │   ├── audit/
│   │   │   └── shared/                 # Shared value objects, base classes
│   │   ├── application/                # Use cases, CQRS handlers
│   │   │   ├── commands/
│   │   │   ├── queries/
│   │   │   ├── events/
│   │   │   ├── sagas/
│   │   │   └── dtos/
│   │   ├── infrastructure/             # Adapters
│   │   │   ├── database/
│   │   │   │   ├── prisma/
│   │   │   │   └── repositories/       # Concrete repo implementations
│   │   │   ├── messaging/              # NATS adapter
│   │   │   ├── cache/                  # Redis adapter
│   │   │   ├── exchange/              # Exchange API adapters
│   │   │   ├── observability/         # Health, metrics, tracing
│   │   │   └── security/             # Auth, encryption
│   │   └── presentation/             # Controllers, Gateways
│   │       ├── http/
│   │       ├── websocket/
│   │       └── microservice/          # NATS message handlers
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── test/
│   ├── tsconfig.json
│   └── package.json
├── analytics/                          # Python Analytics Service
│   ├── src/
│   │   ├── main.py
│   │   ├── api/                        # FastAPI routes
│   │   ├── domain/
│   │   │   ├── backtesting/
│   │   │   ├── forecasting/
│   │   │   ├── indicators/
│   │   │   ├── stress_testing/
│   │   │   └── digital_twin/
│   │   ├── infrastructure/
│   │   │   ├── database/
│   │   │   ├── messaging/             # NATS client
│   │   │   └── data_providers/
│   │   └── shared/
│   ├── tests/
│   ├── requirements.txt
│   ├── pyproject.toml
│   └── Dockerfile
├── shared/                             # Shared types, contracts, constants
│   ├── types/
│   ├── events/
│   ├── constants/
│   └── package.json
├── infra/
│   ├── docker/
│   │   ├── Dockerfile.frontend
│   │   ├── Dockerfile.backend
│   │   ├── Dockerfile.analytics
│   │   └── Dockerfile.nats
│   ├── docker-compose.yml
│   ├── docker-compose.dev.yml
│   ├── docker-compose.test.yml
│   ├── cloudflare/
│   │   ├── wrangler.toml
│   │   └── workers/
│   └── scripts/
│       ├── init-db.sh
│       ├── seed-data.sh
│       └── health-check.sh
├── tests/                              # Cross-cutting integration/e2e tests
│   ├── e2e/
│   ├── integration/
│   ├── load/
│   ├── chaos/
│   └── security/
├── scripts/
│   ├── setup.sh
│   ├── dev.sh
│   ├── generate-docs.sh
│   └── run-all-tests.sh
├── .env.example
├── .gitignore
├── .prettierrc
├── .eslintrc.js
├── turbo.json                          # Turborepo config
├── package.json                        # Root workspace
├── README.md
└── LICENSE
```

---

## Phased Implementation

### Phase 1: Foundation & Project Scaffolding
**Goal**: Working monorepo with all projects scaffolded, Docker infrastructure running, and CI pipeline operational.

#### [NEW] Root Configuration
- `package.json` — npm workspaces root
- `turbo.json` — Turborepo pipeline config
- `.gitignore`, `.prettierrc`, `.eslintrc.js`
- `.env.example` — all environment variables documented
- `README.md` — project overview and setup instructions

#### [NEW] Frontend Scaffold (`frontend/`)
- Initialize Next.js 15 with App Router, TypeScript, TailwindCSS
- Install and configure shadcn/ui (dark/light theme system)
- Set up Zustand store boilerplate
- Set up TanStack Query provider
- Create root layout with theme provider
- Create placeholder `(dashboard)/layout.tsx` with sidebar skeleton

#### [NEW] Backend Scaffold (`backend/`)
- Initialize NestJS with TypeScript
- Configure CQRS module (`@nestjs/cqrs`)
- Set up Prisma with PostgreSQL connection
- Create initial `schema.prisma` with User, AuditLog tables
- Set up Redis connection module
- Set up NATS transport module
- Create health check endpoints
- Configure Swagger/OpenAPI documentation

#### [NEW] Analytics Scaffold (`analytics/`)
- Initialize Python project with FastAPI
- Set up project structure (domain, api, infrastructure)
- Create health check endpoint
- Configure NATS Python client
- Set up PostgreSQL async connection (asyncpg/SQLAlchemy)

#### [NEW] Infrastructure (`infra/`)
- `docker-compose.yml` — PostgreSQL, Redis, NATS
- `docker-compose.dev.yml` — Frontend, Backend, Analytics dev servers
- Dockerfiles for all services
- Database initialization scripts

#### [NEW] CI/CD (`.github/workflows/`)
- `ci-pr.yml` — Lint, type-check, unit tests, coverage gates
- `ci-main.yml` — Build, test, deploy
- `ci-security.yml` — Dependency audit, secret scanning

---

### Phase 2: Core Domain Layer & Database Schema
**Goal**: Complete domain model, database schema, and CQRS infrastructure.

#### [NEW] Domain Entities (`backend/src/domain/`)
- **Market**: `Asset`, `OHLCV`, `OrderBook`, `TradeFlow`, `MarketRegime`
- **Strategy**: `Strategy`, `StrategyConfig`, `Signal`, `StrategyHealth`
- **Risk**: `RiskProfile`, `RiskLimit`, `CircuitBreaker`, `Exposure`
- **Portfolio**: `Portfolio`, `Position`, `Allocation`
- **Trade**: `Trade`, `TradeLifecycle`, `ExecutionRecord`
- **Forecast**: `Forecast`, `Scenario`, `ForecastAccuracy`
- **Audit**: `AuditRecord`, `DecisionTrail`

#### [NEW] Value Objects
- `Money`, `Percentage`, `Confidence`, `ProbabilityDistribution`
- `TimeHorizon`, `RiskScore`, `HealthScore`

#### [NEW] Domain Events
- `TradeExecuted`, `TradeClosedEvent`, `ForecastGenerated`
- `RiskLimitBreached`, `CircuitBreakerTriggered`
- `StrategyPromoted`, `StrategyRetired`
- `MarketRegimeChanged`, `SystemHealthChanged`

#### [NEW] Prisma Schema (`backend/prisma/schema.prisma`)
Complete database schema for all domain entities with:
- Proper indexes for query performance
- Audit trail fields (created_at, updated_at, created_by)
- Immutable audit records
- JSONB columns for flexible metadata

#### [NEW] Repository Ports & Adapters
- Port interfaces in `domain/*/ports/`
- Prisma repository adapters in `infrastructure/database/repositories/`

---

### Phase 3: Authentication, Security & Audit Engine
**Goal**: Secure access layer with MFA, RBAC, session management, and immutable audit logging.

#### [NEW] Auth Module (`backend/src/infrastructure/security/`)
- JWT-based authentication with refresh tokens
- MFA via TOTP (authenticator app)
- RBAC with roles: `Admin`, `Trader`, `Analyst`, `Viewer`
- Session management with Redis-backed sessions
- Rate limiting middleware

#### [NEW] Audit Engine (`backend/src/domain/audit/`)
- Immutable audit record creation (append-only table)
- Capture: decisions, trades, forecasts, parameter changes, deployments
- Decision trail linking (parent → child events)
- Audit query service with filtering and pagination

#### [NEW] Frontend Auth (`frontend/src/app/(auth)/`)
- Login page with MFA support
- Registration page
- Session management hooks
- Protected route middleware
- RBAC-aware component rendering

---

### Phase 4: Market Intelligence & Data Pipeline
**Goal**: Real-time and historical market data ingestion, storage, and analysis.

#### [NEW] Exchange Adapters (`backend/src/infrastructure/exchange/`)
- Abstract `ExchangePort` interface
- Alpaca adapter (stocks/ETFs)
- Binance adapter (crypto)
- WebSocket connections for real-time data
- REST polling for historical data
- Rate limiting and error handling

#### [NEW] Market Intelligence Domain
- OHLCV data processing and storage
- Technical indicator calculations (EMA, SMA, Bollinger, ATR, RSI, MACD)
- Market regime detection (trending, ranging, volatile)
- Trend strength analysis
- Volatility analysis
- Correlation analysis
- Volume profile analysis

#### [NEW] Data Pipeline
- NATS-based event streaming for real-time market data
- Redis caching for hot market data
- PostgreSQL storage for historical data
- Data validation and corruption detection

#### [NEW] Market Intelligence Dashboard (`frontend/src/app/(dashboard)/market-intelligence/`)
- Market regime display with explainability
- Trend strength gauges
- Volatility heatmap
- Correlation matrix (D3.js)
- Volume profile charts (Recharts)
- Real-time price tickers

---

### Phase 5: Strategy Framework & Meta Strategy Engine
**Goal**: Pluggable strategy system with evaluation, ranking, and capital allocation.

#### [NEW] Strategy Framework (`backend/src/domain/strategy/`)
- `StrategyPort` interface (pluggable contract)
- Built-in strategies:
  - **Trend Following**: EMA Crossover, SMA Crossover, Momentum, Breakout
  - **Mean Reversion**: Bollinger Bands, Z-Score
  - **Volatility**: ATR-based, Volatility Expansion
  - **Statistical**: Pair Trading, Cointegration
  - **Portfolio**: Risk Parity, Equal Weight, Dynamic Allocation

#### [NEW] Meta Strategy Engine (`backend/src/domain/strategy/meta/`)
- Strategy ranking by Sharpe, Sortino, Drawdown, Stability, Consistency
- Dynamic capital allocation across strategies
- Strategy promotion / demotion / retirement logic
- Strategy health monitoring

#### [NEW] Strategy Intelligence Dashboard (`frontend/src/app/(dashboard)/strategies/`)
- Per-strategy health cards
- Win rate, profit factor, Sharpe, drawdown charts
- Capital allocation visualization
- Strategy enable/disable/promote/demote controls
- Explainability: why enabled, why disabled, why promoted, why demoted

---

### Phase 6: Risk Engine & Portfolio Management
**Goal**: Comprehensive risk management with circuit breakers and portfolio optimization.

#### [NEW] Risk Engine (`backend/src/domain/risk/`)
- Position limits
- Exposure limits (per-asset, per-sector, total)
- Drawdown limits (daily, weekly, monthly)
- Daily/Weekly/Monthly loss limits
- Circuit breakers (auto-halt trading)
- Emergency safe mode
- VaR (Value at Risk) calculation
- Expected Shortfall / CVaR
- Correlation risk analysis
- Liquidity risk assessment
- Concentration risk monitoring

#### [NEW] Portfolio Manager (`backend/src/domain/portfolio/`)
- Portfolio construction and rebalancing
- Position sizing (Kelly criterion, fixed fractional, volatility-adjusted)
- Asset exposure tracking
- Sector exposure tracking
- Risk contribution analysis
- Expected return / expected drawdown calculations

#### [NEW] Risk Dashboard (`frontend/src/app/(dashboard)/risk/`)
- Exposure gauges
- Drawdown charts (current, predicted, historical)
- VaR / Expected Shortfall displays
- Correlation risk heatmap
- Circuit breaker status indicators

#### [NEW] Portfolio Dashboard (`frontend/src/app/(dashboard)/portfolio/`)
- Allocation pie/donut charts
- Asset/Sector exposure bars
- Correlation matrix
- Risk contribution treemap
- Expected return/drawdown projections

---

### Phase 7: Forecasting & Explainability Engine
**Goal**: Multi-horizon probabilistic forecasting with full explainability.

#### [NEW] Forecasting Engine (`analytics/src/domain/forecasting/`)
- Multi-horizon forecasts: 1H, 4H, 24H, Weekly, Monthly
- Three scenarios per forecast: Bullish, Neutral, Bearish
- Confidence scoring with probability distributions
- Historical accuracy tracking
- Supporting evidence compilation
- Assumption documentation
- Risk factor identification
- **Never deterministic** — always probabilistic

#### [NEW] Explainability Engine (`backend/src/domain/explainability/`)
- Decision decomposition: inputs → signals → weights → reasoning
- Evidence chain for every forecast and trade
- Alternative analysis: what was considered and rejected
- Confidence attribution: why this confidence level
- Risk factor documentation
- Complete traceability from input to outcome

#### [NEW] Forecast Dashboard (`frontend/src/app/(dashboard)/forecasts/`)
- Per-asset forecast cards with time horizons
- Probability distribution visualizations (D3.js)
- Confidence gauges
- Historical accuracy charts
- Supporting evidence expandable panels

#### [NEW] Explainability Dashboard (`frontend/src/app/(dashboard)/explainability/`)
- Decision tree visualization
- Evidence panels
- Reasoning chain display
- Weight contribution charts
- Risk analysis display
- "Why" explanations for every decision

---

### Phase 8: Trade Execution & Lifecycle Management
**Goal**: Full trade lifecycle from signal to archive with complete audit trail.

#### [NEW] Trade Executor (`backend/src/domain/trade/`)
- Order creation and validation
- Execution against exchange adapters
- Slippage modeling
- Commission tracking
- Fill tracking
- Position reconciliation

#### [NEW] Trade Lifecycle Manager
- States: Detected → Validated → Approved → Executed → Managed → Closed → Reviewed → Archived
- State machine with transition rules
- Complete history at every state
- Trade modifications tracking

#### [NEW] Trade Intelligence Dashboard (`frontend/src/app/(dashboard)/trades/`)
- Active trades table with real-time updates
- Trade detail modal: ID, asset, direction, size, entry, exit, PnL, confidence, risk score
- Complete decision trail visualization

#### [NEW] Trade Lifecycle Dashboard (`frontend/src/app/(dashboard)/trade-lifecycle/`)
- Visual pipeline of trade states
- Per-trade lifecycle timeline
- State transition details

#### [NEW] Executive Dashboard (`frontend/src/app/(dashboard)/executive/`)
- Equity curve chart
- Available capital, exposure
- PnL: daily, weekly, monthly, lifetime
- Drawdown chart
- Sharpe, Sortino, Win Rate, Profit Factor KPIs
- System health status

---

### Phase 9: Digital Twin, Backtesting & Stress Testing
**Goal**: Complete simulation environment with historical replay and stress testing.

#### [NEW] Digital Twin (`analytics/src/domain/digital_twin/`)
- Complete market simulation environment
- Historical market replay
- Strategy replay
- Portfolio replay
- Risk event replay

#### [NEW] Backtesting Engine (`analytics/src/domain/backtesting/`)
- Event-driven backtesting loop
- Realistic fills with slippage and commissions
- Multi-strategy backtesting
- Walk-forward analysis
- Performance analytics (Sharpe, Sortino, Max DD, CAGR, Calmar)
- Tearsheet generation

#### [NEW] Stress Testing (`analytics/src/domain/stress_testing/`)
- Flash crash simulation
- Liquidity crisis simulation
- Volatility spike simulation
- Exchange outage simulation
- API failure simulation
- Data corruption simulation
- Report generation

#### [NEW] Historical Replay Dashboard (`frontend/src/app/(dashboard)/historical-replay/`)
- Timeline scrubber
- Market condition replay
- Signal overlay
- Trade replay
- Risk calculation replay
- Second-by-second / event / strategy replay modes

#### [NEW] Failure Analysis Dashboard (`frontend/src/app/(dashboard)/failure-analysis/`)
- Per-trade failure cards
- Expected vs. actual comparison
- Variance charts
- Root cause categorization (signal failure, regime shift, execution failure, etc.)

---

### Phase 10: Self-Healing, Observability & Production Deployment
**Goal**: Production-ready system with monitoring, self-healing, and deployment automation.

#### [NEW] Self-Healing Engine (`backend/src/domain/self-healing/`)
- Service health monitoring
- Automatic service restart
- Endpoint switching on failure
- Graceful degradation
- Recovery action logging

#### [NEW] System Intelligence (`backend/src/infrastructure/observability/`)
- CPU, Memory, Latency metrics collection
- Database health checks
- Exchange connectivity health
- NATS queue health
- API health aggregation
- OpenTelemetry tracing integration

#### [NEW] System Intelligence Dashboard (`frontend/src/app/(dashboard)/system/`)
- CPU/Memory/Latency gauges
- Service health cards
- Database, Exchange, Queue, API status indicators

#### [NEW] Self-Healing Dashboard (`frontend/src/app/(dashboard)/self-healing/`)
- Failure timeline
- Recovery action log
- Auto-correction history
- Service restart history

#### [NEW] Audit Dashboard (`frontend/src/app/(dashboard)/audit/`)
- Searchable, filterable audit log
- Decision, trade, forecast, parameter change, deployment records
- Immutable record display
- Export functionality

#### [NEW] Cloudflare Deployment (`infra/cloudflare/`)
- `wrangler.toml` configuration
- Edge API Worker for auth + routing
- Cloudflare Pages deployment config
- R2 for static assets
- Automated deployment scripts
- Preview deployments
- Rollback support
- Health checks

#### [NEW] Documentation (`docs/`)
- Architecture documentation (auto-generated diagrams)
- API documentation (Swagger + custom guides)
- Database documentation (schema diagrams)
- Security documentation
- Operations runbooks
- User guides
- Strategy guides
- Risk management guides
- Deployment guides

---

## Verification Plan

### Automated Tests

#### Unit Tests (Target: >90% line/branch/function coverage)
```bash
# Frontend
cd frontend && npm run test -- --coverage

# Backend
cd backend && npm run test -- --coverage

# Analytics
cd analytics && pytest --cov=src --cov-report=html
```

#### Integration Tests
```bash
# Backend integration with DB, Redis, NATS
cd backend && npm run test:integration

# Analytics integration with DB, NATS
cd analytics && pytest tests/integration/
```

#### End-to-End Tests
```bash
# Full system E2E via Playwright
cd tests/e2e && npx playwright test
```

#### Load Tests
```bash
# k6 load testing
cd tests/load && k6 run scenario.js
```

#### Security Tests
```bash
# Dependency audit
npm audit --audit-level=high

# OWASP ZAP scan
cd tests/security && ./run-zap-scan.sh
```

### CI/CD Verification
- PR pipeline must pass: lint, type-check, unit tests, coverage >90%, security scan
- Main pipeline must pass: build all services, integration tests, E2E tests, generate docs, deploy

### Manual Verification
- Visual review of all 14+ dashboards across desktop, tablet, mobile
- Dark/light theme switching
- Keyboard shortcut navigation
- WCAG accessibility audit (axe-core)
- Paper trading flow: market data → signal → trade → lifecycle → audit
- Historical replay demonstration
- Stress test report generation

---

## Execution Strategy

> [!TIP]
> Given the scale, I recommend we build **Phase 1 (Foundation) and Phase 2 (Domain Layer)** first. This gives us a working skeleton with the database, messaging, and CI. Each subsequent phase adds a vertical slice of functionality (domain → backend → frontend) that can be tested independently.

| Phase | Deliverable | Estimated Complexity |
|-------|------------|---------------------|
| 1 | Scaffolding + Docker + CI | Medium |
| 2 | Domain Layer + DB Schema | High |
| 3 | Auth + Security + Audit | Medium |
| 4 | Market Intelligence | High |
| 5 | Strategy Framework | High |
| 6 | Risk + Portfolio | High |
| 7 | Forecasting + Explainability | Very High |
| 8 | Trade Execution + Lifecycle | High |
| 9 | Digital Twin + Backtesting | Very High |
| 10 | Self-Healing + Observability + Deploy | High |

Each phase will be tracked in `task.md` with granular subtasks.
