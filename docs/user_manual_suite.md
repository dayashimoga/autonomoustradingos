# ATIOS Enterprise Documentation — User Manual & FAQ Suite
**Version**: 1.0.0  
**Author**: ATIOS Technical Writing & Operations Guild  
**Last Updated**: 2026-05-30  
**Status**: APPROVED  

---

## 📖 1. User Guide

The ATIOS dashboard app is a premium Next.js client-rendered operational interface:

```mermaid
graph TD
    Dashboard[Log in to http://localhost:3000] --> Executive[Command Center: check PnL & System Health]
    Dashboard --> Risk[Risk Control: view exposure & circuit breakers]
    Dashboard --> Market[Market Intelligence: track live prices & regimes]
    Dashboard --> Audit[Audit Trail: query immutable execution logs]
```

### Dashboard Workflows

#### 1. Command Center (`/executive`)
Upon login, you are greeted by the Command Center dashboard. This screen houses core KPIs:
- **Equity Curve Chart**: Area chart displaying portfolio asset changes.
- **Daily/Monthly PnL**: Tracks capital gains.
- **System Health Modules**: Displays live latency and process status.

#### 2. Risk Management (`/risk`)
This screen houses position size settings, concentration limits, and the crucial **Emergency Safe-Mode Toggle**. If any strategy behaves abnormally, click the toggle to freeze order submissions instantly.

#### 3. Audit Trail (`/audit`)
A clean, searchable table populated with immutable system events. Type asset codes or action parameters into the search field to inspect exact transaction traces.

---

## ⚙️ 2. Administrator Guide

### Environment Configuration & Secret Settings
All operational environment variables are loaded on startup from `.env` files in root directories.

### Database schema maintenance
If updates are made to the local schemas, update the DB cluster by executing:
```bash
npm run db:migrate
```

### Redis Caches Management
To flush cached price tick rates and system metrics, execute the following shell command inside the docker cluster:
```bash
docker exec -it atios-redis redis-cli FLUSHALL
```

---

## 🛠️ 3. Troubleshooting Guide

### Issue A: "Hydration failed because server rendered HTML didn't match client"
* **Root Cause**: The client preferred theme icon (sun/moon) differed from the initial SSR default icon during initial load.
* **Resolution**: The code has been completely patched. We implemented a custom `ThemeProvider` and added a `mounted` state inside `header.tsx` to prevent the theme toggle from rendering until client-side hydration completes.

### Issue B: Stock price fetching returns "Request failed with status code 429"
* **Root Cause**: Yahoo Finance rate-limited our IP.
* **Resolution**: 
  - Ensure rotating User-Agent parameters match standard headers in `market-data.service.ts`.
  - Extend polling duration from 3 minutes to 5 minutes by updating `stockPollingInterval` dynamically in settings.
  - Set up a proxy IP rotation service inside Node/axios connection pools if polling a massive asset universe.

---

## ❓ 4. Frequently Asked Questions (FAQ)

#### Q1: Is the ATIOS app ready for Live Trading with actual capital?
**No**. The platform is currently configured in **PAPER trading mode** by default. While the frontend dashboards are compiled and the backend WS ingestion is actively streaming real pricing, the dynamic quant model algorithms (Phase 7) and brokerage order execution routers (Phase 8) are currently simulated using our test-database records. Do not connect live accounts with actual funds until you have fully integrated execution routes and thoroughly backtested strategies.

#### Q2: How can I change the default assets seeded in the system?
In the backend project, locate `backend/src/infrastructure/exchange/market-data.service.ts` and modify the array inside `seedAssetsAndInitialData()`. After saving, delete the local `atios-postgres` volume and restart the stack to force a clean seed run.

#### Q3: Does ATIOS require a paid subscription to run?
**No**. ATIOS is built to operate **100% free of data-feed licenses**. It collects crypto prices via Binance public WebSocket streams and scrapes equities via Yahoo Finance chart endpoints, avoiding costly data feed fees.

---
*End of User Manual & FAQ Suite*
