# ATIOS Enterprise Documentation — Development & DevOps Suite
**Version**: 1.0.0  
**Author**: ATIOS Platform Operations & QA Guild  
**Last Updated**: 2026-05-30  
**Status**: APPROVED  

---

## 📂 1. Repository Guide

The ATIOS codebase is organized as an **npm workspaces Turborepo monorepo**:

```
h:\autonomoustradingos\
├── .github/                 # GitHub CI/CD Actions workflows
├── docs/                    # Centralized markdown documentation
├── frontend/                # Next.js 16/Turbopack Web Application
│   ├── src/app/             # 14 UI Dashboards page routers
│   ├── src/components/      # Reusable chart wrappers and layout elements
│   └── src/store/           # Client-side UI Zustand stores
├── backend/                 # NestJS (V11) REST/WebSocket Platform
│   ├── src/infrastructure/  # Cache, Health, and Ingestion modules
│   └── src/presentation/    # REST API Http controllers
├── shared/                  # Common TypeScript interfaces and types
├── infra/                   # Docker Compose environment configurations
├── package.json             # Monorepo workspaces definition
└── turbo.json               # Turborepo task pipeline mappings
```

---

## 💻 2. Developer Guide

### Local Setup Instructions
1. **Clone the Repository**: Ensure Node.js `v20.11.1` and Docker Desktop are active.
2. **Install Workspace Dependencies**:
   ```bash
   npm install
   ```
3. **Boot Core Infrastructure Containers**:
   ```bash
   npm run docker:up
   ```
   This spins up `atios-postgres`, `atios-redis`, and `atios-nats` in the background.
4. **Deploy Database Migrations & Seeding**:
   ```bash
   npm run db:migrate
   ```
5. **Launch Local Application Stacks**:
   - Backend Dev: `cd backend && npm run start`
   - Frontend Dev: `cd frontend && npm run dev`
   - Access the App on **[http://localhost:3000](http://localhost:3000)**.

### Coding & Commit Standards
* **TypeScript Strict Mode**: Absolute enforcement of `noImplicitAny` and `strictNullChecks` to protect code during numeric strategy operations.
* **Format Compliance**: Format code prior to commits using Prettier:
  ```bash
  npm run format
  ```
* **Git Branching Strategy**: Commit directly to standard branch queues:
  - `main`: Clean production releases.
  - `develop`: Sandbox queue for active phase implementations.
  - Features branch: `feature/phase-[number]-[name]`.

---

## 📦 3. Dependency Documentation

The monorepo uses carefully vetted packages to bypass subscription constraints while maintaining high rendering speeds:

### Core Workspaces

#### Backend (`backend/package.json`)
* `ws (^8.18.0)`: Low-level websocket client to harvest Binance price ticks.
* `axios (^1.7.9)`: Web request handler to scrape Yahoo Finance public quotes.
* `ioredis (^5.4.1)`: Ultra-fast key-value cache buffer for real-time rates.
* `@prisma/client (^5.22.0)`: Safe, type-safe database ORM interface.
* `@nestjs/cqrs (^11.0.0)`: Strict command-handler loop dispatcher.

#### Frontend (`frontend/package.json`)
* `next (16.2.6)`: React 19 framework running on Turbopack build engine.
* `recharts (^3.8.1)`: Visual data charting library for equity curves.
* `zustand (^5.0.14)`: Super lightweight UI state manager.

---

## 🚀 4. CI/CD & GitHub Actions Documentation

The repository implements strict validation pipelines inside `.github/workflows/` to ensure no regression or build failures breach the main development branch.

### 1. Pull Request Verification (`ci-pr.yml`)
* **Trigger**: Any pull request targeting the `main` or `develop` branches.
* **Pipeline Check Stages**:
  ```mermaid
  graph LR
    Lint[Lint Checks] --> TS[TypeScript Verification]
    TS --> Build[Production Build]
    Build --> Test[Jest Unit Tests]
  ```
* **Validation Gates**: Any failure in lint parsing, compiler strict typing, or unit tests automatically blocks merging, maintaining clean operational code.

---
*End of Development & DevOps Suite*
