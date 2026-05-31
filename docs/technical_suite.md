# ATIOS Enterprise Documentation — Technical Design & API Suite
**Version**: 1.0.0  
**Author**: ATIOS Engineering Board  
**Last Updated**: 2026-05-30  
**Status**: APPROVED  

---

## 🛠️ 1. Technical Design Document

The NestJS backend implements clean architectural layers to separate core interfaces, controllers, and persistence layers.

### Core Domain Separation
* **Presentation Layer (`backend/src/presentation/`)**: Exposes REST interfaces and WebSocket gateways. Controllers process simple payloads and delegates to service classes.
* **Infrastructure Layer (`backend/src/infrastructure/`)**: Contains adapters for external services (Prisma Database, Redis Caching, NATS Event Broker, Binance/Alpaca exchange interfaces).
* **CQRS Domain Layer**: Mapped command handlers process write operations (e.g. executing trades, altering limits), while query handlers process read operations (e.g. loading dashboards).

---

## 📡 2. Complete REST API Catalog

The system provides fully mapped endpoints documented below with structural payloads:

### A. Market Ingestion API

#### `GET /api/v1/market/assets`
* **Summary**: Returns list of all active seeded assets.
* **Response (Success - 200)**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "ea0af185-c361-4c69-9bec-7770ef11b0cf",
        "ticker": "BTCUSDT",
        "name": "Bitcoin / Tether",
        "assetClass": "CRYPTO",
        "exchange": "Binance",
        "isActive": true,
        "createdAt": "2026-05-30T13:57:35.292Z"
      }
    ]
  }
  ```

#### `GET /api/v1/market/price/:ticker`
* **Summary**: Fetches real-time price tick from the Redis hot-cache.
* **Params**: `ticker` (string, required, e.g. `BTCUSDT`).
* **Response (Success - 200)**:
  ```json
  {
    "success": true,
    "data": {
      "ticker": "BTCUSDT",
      "price": 73820.92,
      "timestamp": "2026-05-30T13:57:49.476Z"
    }
  }
  ```

#### `GET /api/v1/market/regime/:ticker`
* **Summary**: Generates stochastic regime calculation and explainability evidence.
* **Response (Success - 200)**:
  ```json
  {
    "success": true,
    "data": {
      "ticker": "BTCUSDT",
      "price": 73820.91,
      "regime": "TRENDING_BULLISH",
      "confidence": 0.91,
      "trendStrength": 78.5,
      "volatility": 3.42,
      "evidence": [
        "Higher highs and higher lows in 1H chart",
        "Websocket orderflow displays buying dominance (+12.4% net delta)"
      ]
    }
  }
  ```

---

### B. Risk Control & Safe-Mode API

#### `GET /api/v1/risk/profile`
* **Summary**: Loads current position, exposure limit margins, and circuit-breaker status.
* **Response (Success - 200)**:
  ```json
  {
    "success": true,
    "data": {
      "name": "Conservative Growth Risk Profile",
      "maxPositionSize": 0.1,
      "maxExposure": 0.8,
      "maxDrawdown": 0.05,
      "dailyLossLimit": 2000,
      "circuitBreakerState": "CLOSED",
      "isActive": true
    }
  }
  ```

#### `POST /api/v1/risk/circuit-breaker/toggle`
* **Summary**: Force trigger or clear safe-mode circuit breakers (Manual Emergency Halt).
* **Payload**:
  ```json
  {
    "state": "OPEN",
    "reason": "Sudden anomalous market liquidity crash observed."
  }
  ```
* **Response (Success - 201)**:
  ```json
  {
    "success": true,
    "data": {
      "circuitBreakerState": "OPEN",
      "updatedAt": "2026-05-30T13:56:02.110Z"
    }
  }
  ```

---

### C. System Telemetry & Auditing API

#### `GET /api/v1/system/health`
* **Summary**: Resolves real-time CPU, RAM usage, and latency margins per microservice.
* **Response (Success - 200)**:
  ```json
  {
    "success": true,
    "data": [
      { "service": "Database", "status": "HEALTHY", "cpu": 4.3, "memory": 148.3, "latency": 3.1 }
    ]
  }
  ```

#### `GET /api/v1/system/audit`
* **Summary**: Fetches all logs from the append-only database schema.
* **Response (Success - 200)**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "b8fa09d5-ed8c-47b0-bfea-c466801b3055",
        "action": "DEPLOYMENT",
        "resourceType": "SystemCore",
        "details": { "message": "Successfully bootstrapped ATIOS 24/7 Market Ingestion Pipeline" },
        "createdAt": "2026-05-30T13:57:58.979Z"
      }
    ]
  }
  ```

---

## 🛢️ 3. Database Schema Documentation

ATIOS relies on the PostgreSQL relational schema managed via Prisma. Here are the core structural definitions:

### Tables Index

#### `users`
* `id` (UUID, Primary Key)
* `email` (string, Unique)
* `password_hash` (string)
* `role` (UserRole Enum: `ADMIN`, `TRADER`, `ANALYST`, `VIEWER`)
* `mfa_enabled` (boolean, Default: false)

#### `assets`
* `id` (UUID, Primary Key)
* `ticker` (string, Unique Index)
* `name` (string)
* `asset_class` (AssetClass Enum: `STOCK`, `ETF`, `CRYPTO`, `FOREX`, `COMMODITY`)
* `exchange` (string, Optional)

#### `ohlcv_data`
* `id` (UUID, Primary Key)
* `asset_id` (UUID, Foreign Key → `assets.id`)
* `timeframe` (string, e.g. `1m`, `5m`, `1h`)
* `timestamp` (DateTime)
* `open`, `high`, `low`, `close`, `volume` (float)
* *Constraints*: Unique compound index on `[asset_id, timeframe, timestamp]`.

#### `audit_records` (Append-Only)
* `id` (UUID, Primary Key)
* `action` (string, e.g. `DECISION`, `PARAMETER_CHANGE`)
* `resource_type` (string)
* `new_value` (JSONB, Optional)
* `details` (JSONB, Optional)
* `created_at` (DateTime, Default: `now()`)

---

## ⚙️ 4. Environmental Configuration

The stacks require the following parameters configured in local `.env` files:

```ini
# ---- Infrastructure endpoints ----
DATABASE_URL="postgresql://atios:atios_dev_password@localhost:5432/atios?schema=public"
REDIS_URL="redis://localhost:6379"
NATS_URL="nats://localhost:4222"

# ---- Authentication Secret (Min 64 Chars) ----
JWT_SECRET="dev-secret-change-in-production-minimum-64-characters-long-string"
JWT_EXPIRATION="15m"

# ---- Exchange Paper Key Defaults ----
ALPACA_BASE_URL="https://paper-api.alpaca.markets"
BINANCE_BASE_URL="https://testnet.binance.vision"
```

---
*End of Technical Design & API Suite*
