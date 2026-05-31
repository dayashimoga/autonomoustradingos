# ATIOS — Task Tracker

## Phase 1: Foundation & Project Scaffolding

### Root Configuration
- `[/]` Root `package.json` with npm workspaces
- `[ ]` `turbo.json` pipeline config
- `[ ]` `.gitignore`
- `[ ]` `.prettierrc`
- `[ ]` `.env.example`
- `[ ]` `README.md`

### Frontend Scaffold
- `[ ]` Initialize Next.js 15 with App Router + TypeScript + TailwindCSS
- `[ ]` Install shadcn/ui + configure dark/light theme
- `[ ]` Set up Zustand store boilerplate
- `[ ]` Set up TanStack Query provider
- `[ ]` Create root layout with theme provider
- `[ ]` Create dashboard layout with sidebar skeleton
- `[ ]` Create all dashboard route placeholders

### Backend Scaffold
- `[ ]` Initialize NestJS with TypeScript
- `[ ]` Configure CQRS module
- `[ ]` Set up Prisma with PostgreSQL
- `[ ]` Set up Redis connection module
- `[ ]` Set up NATS transport module
- `[ ]` Create health check endpoints
- `[ ]` Configure Swagger/OpenAPI

### Analytics Scaffold
- `[ ]` Initialize Python FastAPI project
- `[ ]` Set up project structure
- `[ ]` Create health check endpoint
- `[ ]` Configure NATS Python client
- `[ ]` Set up PostgreSQL async connection

### Infrastructure
- `[ ]` `docker-compose.yml` — PostgreSQL, Redis, NATS
- `[ ]` `docker-compose.dev.yml` — All services
- `[ ]` Dockerfiles for all services
- `[ ]` Database init scripts

### CI/CD
- `[ ]` `ci-pr.yml` — PR checks
- `[ ]` `ci-main.yml` — Main branch pipeline
- `[ ]` `ci-security.yml` — Security scans

---

## Phase 2: Core Domain Layer & Database Schema
- `[ ]` Domain entities
- `[ ]` Value objects
- `[ ]` Domain events
- `[ ]` Prisma schema
- `[ ]` Repository ports & adapters

## Phase 3–10: Pending
