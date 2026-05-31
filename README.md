# ATIOS — Autonomous Trading Intelligence Operating System

[![CI](https://img.shields.io/badge/CI-passing-brightgreen)]()
[![License](https://img.shields.io/badge/License-Private-red)]()
[![Node](https://img.shields.io/badge/Node-20+-blue)]()
[![Python](https://img.shields.io/badge/Python-3.11+-blue)]()

> **Institutional-grade transparent, explainable, and auditable trading intelligence platform.**

⚠️ **DISCLAIMER**: ATIOS does NOT guarantee profits, accuracy, successful predictions, or returns. All forecasts are probabilistic. Past performance is not indicative of future results. Trading involves substantial risk of loss.

## Architecture

```
Frontend (Next.js 15)  →  API Gateway  →  Backend (NestJS)  →  Analytics (Python/FastAPI)
     ↓                                        ↓                        ↓
 TailwindCSS                          PostgreSQL + Redis              NATS
 shadcn/ui                            CQRS + Events           Backtesting Engine
 Recharts + D3                        Prisma ORM              Forecasting Engine
 Zustand                              Domain-Driven Design    Stress Testing
```

## Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- Docker & Docker Compose

### 1. Clone & Install
```bash
git clone <repo-url> && cd autonomoustradingos
cp .env.example .env
npm install
```

### 2. Start Infrastructure
```bash
docker compose -f infra/docker-compose.yml up -d
```

### 3. Run Database Migrations
```bash
cd backend && npx prisma migrate dev
```

### 4. Start Development Servers
```bash
# Terminal 1 — Frontend
cd frontend && npm run dev

# Terminal 2 — Backend
cd backend && npm run start:dev

# Terminal 3 — Analytics
cd analytics && uvicorn src.main:app --reload --port 8000
```

### 5. Open
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/docs
- **Analytics API**: http://localhost:8000/docs

## Project Structure

| Directory | Description |
|-----------|-------------|
| `frontend/` | Next.js 15 dashboard with 14+ intelligence views |
| `backend/` | NestJS API with CQRS, event-driven, hexagonal architecture |
| `analytics/` | Python FastAPI service for backtesting & forecasting |
| `shared/` | Shared TypeScript types, events, and constants |
| `infra/` | Docker Compose, Dockerfiles, Cloudflare config |
| `.github/` | CI/CD workflows |
| `docs/` | Architecture, API, and operations documentation |
| `tests/` | E2E, integration, load, chaos, security tests |

## Dashboards

| Dashboard | Purpose |
|-----------|---------|
| Executive | KPIs, equity curve, PnL, system health |
| Market Intelligence | Regime detection, trend/volatility analysis |
| Forecasts | Multi-horizon probabilistic forecasts |
| Explainability | Decision trails with full reasoning |
| Trades | Active and historical trade management |
| Trade Lifecycle | State machine visualization |
| Strategies | Meta-strategy ranking and allocation |
| Historical Replay | Market condition replay |
| Failure Analysis | Root cause analysis for losses |
| Risk | Real-time risk monitoring, circuit breakers |
| Portfolio | Allocation, exposure, positions |
| System | Infrastructure health monitoring |
| Self-Healing | Automatic recovery tracking |
| Audit | Immutable audit trail |

## Technology Stack

**Frontend**: Next.js 15, React, TypeScript, TailwindCSS, shadcn/ui, Zustand, TanStack Query, Recharts, D3.js

**Backend**: NestJS, TypeScript, CQRS, Prisma, Redis, NATS JetStream

**Analytics**: Python, FastAPI, Pandas, Polars

**Infrastructure**: PostgreSQL 16, Redis 7, NATS, Docker Compose

**CI/CD**: GitHub Actions, Cloudflare Pages/Workers

## Free Data Sources (Zero Cost)

- **Yahoo Finance** — Stocks, ETFs (unlimited)
- **CoinGecko** — Crypto (free tier)
- **Binance Public API** — Crypto OHLCV (free)
- **Alpha Vantage** — Multi-asset (5 req/min free)
- Rate-limiting-aware with automatic fallback rotation

## License

Private — All rights reserved.
