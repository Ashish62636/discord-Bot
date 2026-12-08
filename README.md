# BotHQ — Discord Server Management Dashboard

> **Obsidian Cyan** Next.js 14 control plane and REST API for Discord server operations — auto-moderation, support tickets, moderation & audit logs, rich embed builder, giveaways, and music controls backed by PostgreSQL, Prisma, and Zod.

---

## Table of Contents

- [Overview](#overview)
- [Feature & Integration Status](#feature--integration-status)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [1. Clone & Install Dependencies](#1-clone--install-dependencies)
  - [2. Configure Environment Variables](#2-configure-environment-variables)
  - [3. Start Local Services (PostgreSQL & Redis)](#3-start-local-services-postgresql--redis)
  - [4. Initialize UUIDv7, Push Schema & Seed Data](#4-initialize-uuidv7-push-schema--seed-data)
  - [5. Run the Development Server](#5-run-the-development-server)
- [Available Scripts](#available-scripts)
- [REST API Reference (`/api/v1`)](#rest-api-reference-apiv1)
- [Architecture & Key Patterns](#architecture--key-patterns)
- [Roadmap](#roadmap)
- [Changelog](#changelog)

---

## Overview

**BotHQ** provides a unified web dashboard and versioned REST API (`/api/v1`) for managing Discord guilds (`GuildCraft` demo guild `1234567890` out of the box).

Key highlights:
- **Graceful Offline Fallback:** All wired dashboard hooks (`useApi`) automatically fall back to demo data in [`src/lib/mock-data.ts`](src/lib/mock-data.ts) and display a retryable `ErrorBanner` if PostgreSQL isn't running yet.
- **Type-Safe End-to-End:** Shared Zod validation schemas in [`src/lib/validations.ts`](src/lib/validations.ts), strict TypeScript, and a typed API envelope (`{ success, data, error, details }`) unwrapped by [`src/lib/api-client.ts`](src/lib/api-client.ts).
- **Production-Ready Data Modeling:** PostgreSQL schema in [`prisma/schema.prisma`](prisma/schema.prisma) using RFC 9562 timestamp-ordered **UUIDv7** primary keys (`uuidv7()`), versioned `GuildConfig` JSONB settings, and a **Transactional Outbox** (`OutboxEvent`) for bot/worker execution.

---

## Feature & Integration Status

| Module / Page | Route | Data Source | Status |
| :--- | :--- | :--- | :--- |
| **Overview** | [`/`](src/app/page.tsx) | `GET /stats`, `GET/PATCH /guilds/[guildId]` | **Live API** (with mock fallback; `Messages / day` card & activity feed currently use mock values) |
| **Auto-Mod** | [`/automod`](src/app/automod/page.tsx) | `GET/POST /automod`, `PATCH/DELETE /automod/[ruleId]` | **Live API** (rule CRUD wired; exempt channels list is currently local UI state) |
| **Tickets** | [`/tickets`](src/app/tickets/page.tsx) | `GET/POST /tickets`, `GET/PATCH /tickets/[ticketId]` | **Live API** (list, claim, close + outbox events; staff reply input is UI-only) |
| **Logs** | [`/logs`](src/app/logs/page.tsx) | `GET /logs?type=moderation\|activity` | **Live API** (search + cursor pagination; Confession logs & export are currently local/mock) |
| **Giveaways** | [`/giveaways`](src/app/giveaways/page.tsx) | Local state (`MOCK_GIVEAWAYS`) | **UI Complete** (API `GET/POST /giveaways` is ready; frontend hook wiring pending) |
| **Embed Builder** | [`/embed`](src/app/embed/page.tsx) | Local state + WYSIWYG preview | **UI Complete** (`embedPayloadSchema` defined; publish API route pending) |
| **Music Player** | [`/music`](src/app/music/page.tsx) | Local state (`MOCK_PLAYLIST`) | **UI Complete** (Lavalink v4 & Redis queue backend integration pending) |
| **Auth & Multi-Guild** | — | Hardcoded `DEV_GUILD_ID` (`1234567890`) | **Planned** (Discord OAuth2 + Redis session store + guild switcher) |

---

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router) + React 18
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS (`Obsidian Cyan` dark theme, `Inter`, `Space Grotesk`, `JetBrains Mono` via `next/font`)
- **Icons & Charts:** `lucide-react`, `recharts`
- **ORM & Database:** Prisma 6 + PostgreSQL 16 (with custom `uuidv7()` PL/pgSQL function)
- **Cache & Queue (Infra):** Redis 7 (defined in [`docker-compose.yml`](docker-compose.yml) for config cache invalidation, sessions, and BullMQ jobs)
- **Validation:** Zod v4

---

## Project Structure

```text
discord-Bot/
├── docker-compose.yml              # Local PostgreSQL 16 & Redis 7 services
├── .env.example                    # Environment variable template
├── prisma/
│   ├── schema.prisma               # Full relational + JSONB + Outbox schema
│   ├── seed.ts                     # Demo guild, config, members, rules, tickets, logs & giveaways
│   └── migrations/
│       └── 00_uuidv7_function.sql  # pgcrypto + RFC 9562 uuidv7() function
├── public/
│   └── favicon.png
└── src/
    ├── app/
    │   ├── layout.tsx              # App shell, fonts, GuildProvider, NavigationRail & TopHeader
    │   ├── globals.css             # Obsidian theme tokens, panels, inputs & scrollbars
    │   ├── page.tsx                # Overview dashboard
    │   ├── automod/page.tsx        # Auto-Moderation rules manager
    │   ├── embed/page.tsx          # WYSIWYG Discord Embed Builder
    │   ├── giveaways/page.tsx      # Community Giveaways manager
    │   ├── logs/page.tsx           # Moderation, Activity & PIN-gated Confession logs
    │   ├── music/page.tsx          # Lavalink voice player UI
    │   ├── tickets/page.tsx        # Support ticket queue & transcript modal
    │   └── api/v1/guilds/[guildId]/
    │       ├── route.ts            # GET/PATCH guild & GuildConfig
    │       ├── stats/route.ts      # GET aggregated guild telemetry
    │       ├── automod/route.ts    # GET/POST auto-mod rules
    │       ├── automod/[ruleId]/route.ts
    │       ├── tickets/route.ts    # GET/POST tickets
    │       ├── tickets/[ticketId]/route.ts
    │       ├── logs/route.ts       # GET moderation & audit logs (search + cursor pagination)
    │       └── giveaways/route.ts  # GET/POST giveaways + scheduled END_GIVEAWAY outbox event
    ├── components/
    │   ├── dashboard/              # ActivityFeed, DiscordEmbedPreview, ModuleCard, StatCard
    │   ├── layout/                 # MobileNav, NavigationRail, TopHeader
    │   └── ui/                     # Badge, ErrorBanner, Modal, Skeleton, Skeletons, StatusDot, Toggle
    ├── hooks/
    │   ├── use-api.ts              # Generic fetch hook with loading/error/fallback states
    │   ├── use-guild.tsx           # Active guild context provider
    │   ├── use-guild-config.ts     # Guild config + toggleModule() mutation
    │   ├── use-stats.ts            # Overview telemetry hook
    │   ├── use-automod.ts          # Auto-mod CRUD mutations
    │   ├── use-tickets.ts          # Tickets list + claim/close mutations
    │   └── use-mod-logs.ts         # Mod/activity logs with search & cursor pagination
    ├── lib/
    │   ├── api-client.ts           # Typed fetch wrapper & ApiError
    │   ├── api-helpers.ts          # Server envelope helpers & Zod error wrapper
    │   ├── prisma.ts               # Global singleton PrismaClient
    │   ├── validations.ts          # Shared Zod schemas
    │   ├── fonts.ts                # Google Fonts configuration
    │   ├── utils.ts                # Formatting & Tailwind merge helpers
    │   └── mock-data.ts            # Offline fallback & prototype datasets
    └── types/
        └── dashboard.ts            # Shared TypeScript interfaces
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` and **npm**
- **Docker** & **Docker Compose** (or a local PostgreSQL 16+ & Redis 7+ instance)

### 1. Clone & Install Dependencies

```bash
git clone git@github.com:Ashish62636/discord-Bot.git
cd discord-Bot
npm install
```

> `postinstall` automatically runs `prisma generate`.

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and adjust values if needed:

```bash
cp .env.example .env
```

Default local values in [`.env.example`](.env.example):

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection URI | `postgresql://postgres:password@localhost:5432/bothq_dev?schema=public` |
| `REDIS_URL` | Redis connection URI | `redis://localhost:6379` |
| `DISCORD_CLIENT_ID` | Discord OAuth2 Client ID *(future auth)* | `""` |
| `DISCORD_CLIENT_SECRET` | Discord OAuth2 Client Secret *(future auth)* | `""` |
| `DISCORD_BOT_TOKEN` | Discord Bot Token *(future bot service)* | `""` |
| `SESSION_SECRET` | Secret for signing session cookies/JWTs | `change-me-to-a-random-64-char-string` |
| `NEXT_PUBLIC_APP_URL` | Public URL of the Next.js dashboard | `http://localhost:3000` |
| `NODE_ENV` | Runtime environment | `development` |

### 3. Start Local Services (PostgreSQL & Redis)

```bash
docker compose up -d
```

This starts:
- `discord_bot_postgres` (`postgres:16-alpine`) on port `5432` (`bothq_dev`)
- `discord_bot_redis` (`redis:7-alpine`) on port `6379`

### 4. Initialize UUIDv7, Push Schema & Seed Data

Because [`prisma/schema.prisma`](prisma/schema.prisma) uses `@default(dbgenerated("uuidv7()"))` on bot-facing tables, install the `uuidv7()` SQL function before pushing the schema on PostgreSQL 16:

```bash
# 1. Create pgcrypto extension and uuidv7() function
docker exec -i discord_bot_postgres psql -U postgres -d bothq_dev < prisma/migrations/00_uuidv7_function.sql

# 2. Push Prisma schema to PostgreSQL
npm run db:push

# 3. Seed demo guild (ID: 1234567890), config, members, rules, tickets, logs & giveaways
npm run db:seed
```

> **Note:** On Windows PowerShell, pipe the SQL file using `Get-Content prisma/migrations/00_uuidv7_function.sql | docker exec -i discord_bot_postgres psql -U postgres -d bothq_dev`.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

*(You can still run `npm run dev` without starting PostgreSQL — wired pages will automatically show an offline fallback banner and render demo data.)*

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma Client and build production bundle |
| `npm run start` | Start Next.js production server |
| `npm run lint` | Run ESLint via `next lint` |
| `npm run db:generate` | Regenerate Prisma Client (`prisma generate`) |
| `npm run db:push` | Push schema changes directly to PostgreSQL (`prisma db push`) |
| `npm run db:migrate` | Run/create Prisma migrations (`prisma migrate dev`) |
| `npm run db:seed` | Seed demo data via `npx tsx prisma/seed.ts` |
| `npm run db:studio` | Open Prisma Studio database GUI |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |

---

## REST API Reference (`/api/v1`)

All endpoints return a consistent JSON envelope:

```json
{
  "success": true,
  "data": {}
}
```

On errors (`400`, `404`, `422`, `500`), responses follow:

```json
{
  "success": false,
  "error": "Validation failed",
  "details": [{ "path": "trigger", "message": "Invalid enum value" }]
}
```

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/guilds/:guildId` | Fetch guild details, `GuildConfig`, and related record counts |
| `PATCH` | `/api/v1/guilds/:guildId` | Update channel IDs, prefix, or JSONB `settings` (increments `config.version`) |
| `GET` | `/api/v1/guilds/:guildId/stats` | Aggregated counts for members, open tickets, mod actions (24h/7d), giveaways, and rules |
| `GET` | `/api/v1/guilds/:guildId/automod` | List all auto-mod rules for the guild |
| `POST` | `/api/v1/guilds/:guildId/automod` | Create a new auto-mod rule |
| `PATCH` | `/api/v1/guilds/:guildId/automod/:ruleId` | Update/toggle an auto-mod rule |
| `DELETE` | `/api/v1/guilds/:guildId/automod/:ruleId` | Delete an auto-mod rule |
| `GET` | `/api/v1/guilds/:guildId/tickets` | List tickets (`?status=open\|claimed\|closed`) with message counts |
| `POST` | `/api/v1/guilds/:guildId/tickets` | Create a support ticket |
| `GET` | `/api/v1/guilds/:guildId/tickets/:ticketId` | Fetch a single ticket and its ordered `messages` transcript |
| `PATCH` | `/api/v1/guilds/:guildId/tickets/:ticketId` | Update ticket (`status`, `claimedBy`, `priority`) + write `OutboxEvent` atomically |
| `GET` | `/api/v1/guilds/:guildId/logs` | Query logs (`?type=moderation\|activity&search=&limit=&cursor=`) |
| `GET` | `/api/v1/guilds/:guildId/giveaways` | List giveaways (`?status=active\|ended`) with entry counts |
| `POST` | `/api/v1/guilds/:guildId/giveaways` | Create a giveaway + schedule `END_GIVEAWAY` in `OutboxEvent` |

---

## Architecture & Key Patterns

1. **UUIDv7 Primary Keys:** High-write bot tables (`ModerationLog`, `Ticket`, `Giveaway`, `OutboxEvent`, etc.) use `uuidv7()` for sequential B-Tree inserts, while dashboard-only models (`AuditLog`, `DashboardRole`) use `cuid()`.
2. **Versioned Config & Cache Invalidation:** Updating `GuildConfig` atomically increments `version` to support stale-read protection when paired with Redis Streams.
3. **Transactional Outbox Pattern:** State-changing dashboard actions (claiming/closing tickets, scheduling giveaway endings) persist domain updates and an `OutboxEvent` (`PENDING` → `IN_PROGRESS` → `COMPLETED` / `FAILED`) inside a single `prisma.$transaction`.
4. **Offline-First Dev Resilience:** [`useApi`](src/hooks/use-api.ts) prevents blank screens during UI development by falling back cleanly when the database is unavailable.

---

## Roadmap

- [ ] Wire **Giveaways** page ([`src/app/giveaways/page.tsx`](src/app/giveaways/page.tsx)) to `/api/v1/guilds/[guildId]/giveaways`
- [ ] Add **Embed Builder** publish endpoint + outbox dispatch for [`/embed`](src/app/embed/page.tsx)
- [ ] Persist **Auto-Mod** exempt channels in `GuildConfig.settings` and **Tickets** staff replies in `TicketMessage`
- [ ] Add **Confession Logs** API endpoint & PIN/RBAC guard
- [ ] Implement **Discord OAuth2** authentication, Redis session store, and dynamic guild selector
- [ ] Publish Redis Stream invalidation events on `GuildConfig` `PATCH`
- [ ] Scaffold separate **Bot (`discord.js`)**, **BullMQ Worker**, and **Lavalink v4** services

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the complete history of project milestones and tracked changes.
