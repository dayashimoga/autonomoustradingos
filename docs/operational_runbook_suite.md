# ATIOS Enterprise Documentation — Operational Runbook Suite
**Version**: 1.0.0  
**Author**: ATIOS Site Reliability & Security Engineering Guild  
**Last Updated**: 2026-05-30  
**Status**: APPROVED  

---

## 🛠️ 1. Operations Guide & Incident Management

### Daily Monitoring Protocols
* **Endpoint Status Monitoring**: Query `/api/v1/health/ready` at 30-second intervals to verify server liveliness.
* **Ingestion Integrity**: Inspect `/api/v1/system/health` to confirm memory ceilings and database round-trip times are < 5ms.
* **Audit Ledger Verification**: Daily hash audits should verify the incremental continuity of `audit_records` to ensure data has not been modified.

### Incident Severity Levels
* **SEV 1 (Critical)**: Circuit breaker state is open, or core ingestion websocket is disconnected > 5 minutes during active strategy runs.
* **SEV 2 (Major)**: Price polling scraper blocked by provider (429 status returned); system is operating on fallback data sources.
* **SEV 3 (Minor)**: Dashboard metric charts fail to load or latency scales to > 200ms.

---

## 📕 2. Production Runbooks

### Runbook A: Ingestion Scraper Rate-Limit Blocks (HTTP 429)

```mermaid
graph TD
    Block[429 Detected in logs] --> Rotate[Rotate User-Agent immediately]
    Rotate --> Wait[Apply 30s jitter backoff]
    Wait --> Poll{Success?}
    Poll -->|Yes| End[Normal Ops]
    Poll -->|No| Proxy[Switch IP Route / Proxy]
    Proxy --> Fallback[Query secondary public chart API]
```

* **Symptoms**: `ERROR [MarketDataService] Failed to fetch Yahoo Finance stock quote: 429` in backend logs.
* **Remediation Steps**:
  1. Verify active connection status.
  2. Clear current Redis scraper keys:
     ```bash
     docker exec -it atios-redis redis-cli FLUSHDB
     ```
  3. Ensure headers rotate successfully on subsequent requests.
  4. If blocking persists, alter polling duration from 3 minutes to 5 minutes by updating `stockPollingInterval` dynamically in settings.

---

### Runbook B: Database Connection Failure (Prisma Error P2002/P1001)
* **Symptoms**: NestJS fails to start or throws `Can't reach database server at localhost:5432`.
* **Remediation Steps**:
  1. Check postgres container status:
     ```bash
     docker ps -a --filter name=atios-postgres
     ```
  2. If container is stopped, restart:
     ```bash
     docker start atios-postgres
     ```
  3. Validate connection strings inside `.env` match port mapping targets.
  4. Verify PostgreSQL log files for memory allocations.

---

### Runbook C: Security Override - Manual Emergency Halt

```mermaid
graph LR
    Incident[Sudden Strategy Anomalous Action] --> Tap[Toggle emergency halt in UI / API]
    Tap --> Log[Immutable risk audit record logged]
    Log --> Reject[All strategy commands auto-rejected]
```

* **Symptoms**: Strategy executes abnormal trades, or external exchange API returns corrupt fills.
* **Emergency Procedure**:
  1. Instantly trigger a POST query using curl to lock system execution routes:
     ```bash
     curl -X POST http://localhost:3001/api/v1/risk/circuit-breaker/toggle -H "Content-Type: application/json" -d "{\"state\": \"OPEN\", \"reason\": \"Manual Emergency Halt triggered by Admin.\"}"
     ```
  2. Confirm database updates successfully: `/api/v1/risk/profile` should return `circuitBreakerState: OPEN`.
  3. Review `/api/v1/system/audit` to confirm the incident action is permanently logged.

---

## 💾 3. Disaster Recovery & Continuity Guide

### Database Backup Strategy
* **Automated Daily Backups**: Set up a cron task on the local host to backup the PostgreSQL database schemas every night at 00:00 UTC.
  ```bash
  docker exec -t atios-postgres pg_dumpall -c -U atios > backup_atios_$(date +%F).sql
  ```
* **Retention Boundaries**: Store local backups inside a secure, separate workspace directory for a rolling 14-day retention cycle.

### Business Continuity Failover Setup
* **High Availability Setup**: To survive power outages or connection disruptions, ATIOS can be configured as a secondary active-passive node.
* **Failover Protocol**: If Node A goes down, Node B reads Node A's active position snapshots from the NATS JetStream server and resumes harvesting ticks without duplicate order submission.

---
*End of Operational Runbook Suite*
