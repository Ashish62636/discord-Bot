# Changelog

All notable changes and milestones in the **BotHQ (`discord-Bot`)** project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [Unreleased]

### Added
- Comprehensive GitHub documentation in [`README.md`](README.md) covering architecture, setup instructions, UUIDv7 initialization, API reference, and module status matrix.
- Project change tracking in [`CHANGELOG.md`](CHANGELOG.md).

---

## [0.1.0] — Milestone History

### `c93bd63` — Wire Tickets and Logs pages to backend APIs (2026-09-17)
- Added [`src/hooks/use-tickets.ts`](src/hooks/use-tickets.ts) fetching `GET /api/v1/guilds/[guildId]/tickets` with `claimTicket` and `closeTicket` (`PATCH`) mutations and offline mock fallback.
- Added [`src/hooks/use-mod-logs.ts`](src/hooks/use-mod-logs.ts) (`useModLogs` and `useActivityLogs`) fetching `GET /api/v1/guilds/[guildId]/logs` with `type=moderation|activity`, search filtering, and cursor-based pagination (`loadMore()`).
- Rewrote [`src/app/tickets/page.tsx`](src/app/tickets/page.tsx) and [`src/app/logs/page.tsx`](src/app/logs/page.tsx) to consume live hooks with loading skeletons, error/fallback banners, and mutation disabled states.

### `9041e9b` — Obsidian Cyan UI Redesign & Local Dev Services (2026-09-17)
- Added [`docker-compose.yml`](docker-compose.yml) with `postgres:16-alpine` and `redis:7-alpine` containers.
- Overhauled Tailwind theme in [`tailwind.config.ts`](tailwind.config.ts) and [`src/app/globals.css`](src/app/globals.css) to deep obsidian surfaces (`#0b1020`, `#121b31`) with cyan (`#36D9C0`), emerald (`#5BE38B`), and coral (`#FF647C`) accents.
- Added `.obsidian-panel` and `.obsidian-input` utility classes and refactored layout/dashboard components to match the new design tokens.

### `2074c76` — Wire Overview and Auto-Mod pages to backend APIs (2026-09-17)
- Added [`src/hooks/use-stats.ts`](src/hooks/use-stats.ts), [`src/hooks/use-guild-config.ts`](src/hooks/use-guild-config.ts), and [`src/hooks/use-automod.ts`](src/hooks/use-automod.ts).
- Connected Overview ([`src/app/page.tsx`](src/app/page.tsx)) stat cards and module toggles (`PATCH /api/v1/guilds/[guildId]`) and Auto-Mod ([`src/app/automod/page.tsx`](src/app/automod/page.tsx)) rule CRUD to live endpoints with loading skeletons and offline fallback.

### `e3f2f08` — Shared API Infrastructure & UI Primitives (2026-09-17)
- Added [`src/lib/api-client.ts`](src/lib/api-client.ts) (`apiFetch`, `ApiError`, `DEV_GUILD_ID`) and [`src/hooks/use-api.ts`](src/hooks/use-api.ts).
- Added [`src/hooks/use-guild.tsx`](src/hooks/use-guild.tsx) (`GuildProvider`) and wrapped the root shell in [`src/app/layout.tsx`](src/app/layout.tsx).
- Added [`src/components/ui/Skeleton.tsx`](src/components/ui/Skeleton.tsx), [`src/components/ui/Skeletons.tsx`](src/components/ui/Skeletons.tsx), [`src/components/ui/ErrorBanner.tsx`](src/components/ui/ErrorBanner.tsx), and date/number formatting utilities in [`src/lib/utils.ts`](src/lib/utils.ts).

### `8b770c1` — Schema Alignment with UUIDv7 & Versioned API Routes (2026-07-23)
- Added PostgreSQL `uuidv7()` generator migration in [`prisma/migrations/00_uuidv7_function.sql`](prisma/migrations/00_uuidv7_function.sql).
- Aligned [`prisma/schema.prisma`](prisma/schema.prisma) models with UUIDv7 defaults and added missing domain models.
- Moved all API routes under `/api/v1/guilds/[guildId]/...`.

### `c746d75` — Database Schema, Zod Validation & Initial API Routes (2026-07-23)
- Added [`prisma/schema.prisma`](prisma/schema.prisma), [`prisma/seed.ts`](prisma/seed.ts), [`.env.example`](.env.example), [`src/lib/prisma.ts`](src/lib/prisma.ts), [`src/lib/api-helpers.ts`](src/lib/api-helpers.ts), and [`src/lib/validations.ts`](src/lib/validations.ts).
- Implemented initial REST route handlers for guild config, stats, auto-mod rules, tickets, logs, and giveaways.

### `1fbb987` & `6ee615e` — Initial Frontend Layout & Branding (2026-07-23)
- Built Next.js App Router layout, navigation rail, mobile drawer, top header, branding icons ([`public/favicon.png`](public/favicon.png)), and all 7 dashboard views backed by [`src/lib/mock-data.ts`](src/lib/mock-data.ts).
