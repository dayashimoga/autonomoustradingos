# ATIOS — Task Tracker

## Phase 1: Foundation & Project Scaffolding

### Root Configuration
- `[x]` Root `package.json` with npm workspaces
- `[x]` `turbo.json` pipeline config
- `[x]` `.gitignore`
- `[x]` `.prettierrc`
- `[x]` `.env.example`
- `[x]` README.md

### Frontend Scaffold
- `[x]` Initialize Next.js 15 with App Router + TypeScript + TailwindCSS
- `[x]` Install shadcn/ui + configure dark/light theme
- `[x]` Set up Zustand store boilerplate
- `[x]` Set up TanStack Query provider
- `[x]` Create root layout with theme provider
- `[x]` Create dashboard layout with sidebar skeleton
- `[x]` Create all dashboard route placeholders

### Backend Scaffold
- `[x]` Initialize NestJS with TypeScript
- `[x]` Configure CQRS module
- `[x]` Set up Prisma with PostgreSQL
- `[x]` Set up Redis connection module
- `[x]` Set up NATS transport module
- `[x]` Create health check endpoints
- `[x]` Configure Swagger/OpenAPI

### Analytics Scaffold
- `[x]` Initialize Python FastAPI project
- `[x]` Set up project structure
- `[x]` Create health check endpoint
- `[x]` Configure NATS Python client
- `[x]` Set up PostgreSQL async connection

### Infrastructure
- `[x]` `docker-compose.yml` — PostgreSQL, Redis, NATS
- `[x]` `docker-compose.dev.yml` — All services
- `[x]` Dockerfiles for all services
- `[x]` Database init scripts

### CI/CD
- `[x]` `ci-pr.yml` — PR checks
- `[x]` `ci-main.yml` — Main branch pipeline
- `[x]` `ci-security.yml` — Security scans

---

## Phase 2: Core Domain Layer & Database Schema
- `[ ]` Domain entities
- `[ ]` Value objects
- `[ ]` Domain events
- `[ ]` Prisma schema
- `[ ]` Repository ports & adapters

## Phase 3–10: Pending
