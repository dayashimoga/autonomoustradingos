# ATIOS Enterprise Documentation — Architecture Suite
**Version**: 1.0.0  
**Author**: ATIOS Chief Architecture Board  
**Last Updated**: 2026-05-30  
**Status**: APPROVED  

---

## 🏗️ 1. Solution & System Architecture

ATIOS is designed on a **Local-First Distributed Micro-Service Architecture**. To achieve absolute explainability and 24/7 continuous operations with zero licensing overhead, the system splits components into highly specialized layers:

```mermaid
graph TB
    subgraph "Presentation Layer (Next.js 16)"
        FE["Interactive Dashboards<br/>(React 19, Recharts, Zustand)"]
    end

    subgraph "Core Business Layer (NestJS)"
        API["HTTP / WS Controllers"]
        CQRS["CQRS Command/Query Handlers"]
        ING["Ingestion Pipeline (Binance WS, Yahoo Poller)"]
        SELF["Self-Healing Engine"]
        RISK["Risk & Circuit Breaker Engine"]
    end

    subgraph "Analytics Layer (FastAPI)"
        PY["Forecasting Models<br/>(Pandas, Polars, StatsModels)"]
    end

    subgraph "Data & Messaging Infrastructure"
        DB[("PostgreSQL DB<br/>Prisma ORM")]
        CACHE[("Redis Cache<br/>Hot Price Ticks")]
        MQ["NATS JetStream<br/>Event Broker"]
    end

    FE -->|HTTP/REST| API
    API --> CQRS
    ING -->|Cache ticks| CACHE
    ING -->|Upsert OHLCV| DB
    CQRS -->|Queries| DB
    CQRS -->|Hot Cache Queries| CACHE
    API -->|NATS streams| MQ
    MQ --> PY
    PY -->|NATS replies| MQ
    SELF -->|Check Health| DB
    SELF -->|Check Cache| CACHE
```

### Technology Choices & Rationale
* **NestJS (V11) & TypeScript**: Selected for the backend platform to provide a highly maintainable, rigid, and enterprise-grade architecture. Built-in decorators, modular dependency injection, and native CQRS features allow rapid implementation of strict domain workflows.
* **Prisma ORM**: Hand-selected for strict type safety. In a complex trading ecosystem, having Compile-time typescript validation of database query results guarantees that execution logic never processes malformed floats or missing UUID fields.
* **Next.js 16 (App Router) & React 19**: Used for the frontend dashboard system to support native server-side rendering, Turbopack builds, and premium micro-animations (TailwindCSS 4, Framer Motion) without hydration lag.
* **Redis (7-Alpine)**: Provides sub-millisecond key-value caching. Real-time WebSocket ticks can arrive at > 50 messages/sec; writing every tick directly to PostgreSQL would bottleneck connections. Redis absorbs these high-frequency writes (using a 10s TTL), keeping system latency low.

---

## 🔒 2. Security Architecture

ATIOS treats security as a fundamental layer of the application architecture, adhering to zero-trust principles:

```mermaid
sequenceDiagram
    actor Admin
    participant GW as NestJS Auth Guard
    participant DB as Postgres Schema
    participant RD as Redis Session Store

    Admin->>GW: POST /auth/login (Email/Password + TOTP Token)
    GW->>DB: Fetch user password hash & MFA Secret
    Note over GW: Validate bcrypt hash & TOTP time-stamp
    GW->>RD: Save Session ID with 15m expiration
    GW-->>Admin: Return JWT Token (HTTPOnly Cookie)
```

### Core Security Controls
* **Self-Hosted Cryptographic Auth**: Built-in authentication module in NestJS using JWT keys, Secure/HTTPOnly session tokens, and SHA256 password hashing. TOTP MFA (Google Authenticator) keys are stored encrypted in the database.
* **Redis Session Revocation**: Session hashes are stored in Redis; if a security threat is detected or a user logs out, the session is cleared globally in less than 5ms.
* **Immutable Database Schemas**: The `audit_records` table operates on an append-only basis. A custom DB rule prevents any database account assigned to standard services from executing SQL `UPDATE` or `DELETE` commands, protecting the log from insider edits.

---

## 🗄️ 3. Data Architecture

The ATIOS data architecture utilizes a dual-engine storage strategy to maintain both extreme speed (Redis) and perfect audit integrity (PostgreSQL).

### Entity Relationship Model (ERD)

```mermaid
erDiagram
    ASSET ||--o{ OHLCV : "contains"
    ASSET ||--o{ SIGNAL : "generates"
    ASSET ||--o{ TRADE : "executes"
    STRATEGY ||--o{ SIGNAL : "produces"
    STRATEGY ||--o{ TRADE : "directs"
    PORTFOLIO ||--o{ POSITION : "manages"
    PORTFOLIO ||--o{ SNAPSHOT : "records"
    TRADE ||--o{ LIFECYCLE_EVENT : "logs"
    TRADE ||--o{ DECISION_TRAIL : "explains"

    ASSET {
        string id PK
        string ticker UNIQUE
        string name
        string assetClass
        string exchange
        json metadata
    }
    
    OHLCV {
        string id PK
        string assetId FK
        string timeframe
        datetime timestamp
        float open
        float close
        float volume
    }

    TRADE {
        string id PK
        string assetId FK
        string strategyId FK
        string direction
        string lifecycleState
        float quantity
        float entryPrice
        float exitPrice
        float pnl
    }
```

### Data Performance Indexing Strategy
To ensure that quantitative backtests and dashboard charts load instantly, the following index structures are established in `schema.prisma`:
* `@@unique([assetId, timeframe, timestamp])`: Ensures duplicate candles are never written during concurrent ingestion.
* `@@index([timestamp])`: Optimized for sliding-window historical OHLCV queries (e.g. "Load last 50 candles").
* `@@index([correlationId])`: Groups distributed microservice actions across NATS queues under a single trace transaction.

---

## 🚀 4. Deployment & Infrastructure Architecture

ATIOS is designed to run seamlessly 24/7 on low-overhead computing resources (such as a local home server or a cheap $5/month cloud VPS).

```mermaid
graph LR
    subgraph "Local / Cloud VPS Host"
        subgraph "Docker Bridge Network"
            DB[PostgreSQL 16]
            RD[Redis 7]
            MQ[NATS Stream]
            BE[NestJS Server]
            FE[NextJS App]
        end
    end
    Internet -->|Reverse Proxy / Port 3000| FE
    Internet -->|Reverse Proxy / Port 3001| BE
```

### Deployment Workflow & Rollback Procedures
* **Dockerized Execution**: Every service is encapsulated in an alpine-based Docker container, keeping runtime memory footprints under 400MB total.
* **Blue-Green Deployments**: Standard docker-compose configurations allow recreating a container with zero downtime by binding to an alternate port before severing active routing connections.
* **Auto-Rollback**: If a new backend build fails its health checks (e.g., `/health/ready` throws a 500 error), the deploy script automatically aborts, keeping the previously running container instance active.

---
*End of Architecture Suite*
