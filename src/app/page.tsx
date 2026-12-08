"use client";

import React, { useState } from "react";
import { Users, MessageSquare, ShieldAlert, Ticket, Radio } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { StatusDot } from "@/components/ui/StatusDot";
import { StatCardSkeleton, ModuleCardSkeleton } from "@/components/ui/Skeletons";
import { useStats } from "@/hooks/use-stats";
import { useGuildConfig } from "@/hooks/use-guild-config";
import { MOCK_MODULES, MOCK_ACTIVITIES } from "@/lib/mock-data";
import { cn, formatNumber } from "@/lib/utils";

type ModuleFilter = "all" | "active" | "standby";

/** Hex colors matching tailwind.config.ts Navy / Alpenglow Pink tokens for Recharts SVG strokes */
const TELEMETRY_COLORS = {
  alpenglow: "#F57E6F",
  teal: "#5BE38B",
  red: "#FF5277",
  purple: "#9381FF",
} as const;

const MEMBER_SPARK_DATA = [
  { v: 4090 },
  { v: 4118 },
  { v: 4134 },
  { v: 4162 },
  { v: 4185 },
  { v: 4199 },
  { v: 4218 },
];

const MESSAGE_SPARK_DATA = [
  { v: 2140 },
  { v: 2380 },
  { v: 2290 },
  { v: 2610 },
  { v: 2740 },
  { v: 2815 },
  { v: 2941 },
];

const MOD_SPARK_DATA = [
  { v: 64 },
  { v: 58 },
  { v: 71 },
  { v: 53 },
  { v: 49 },
  { v: 52 },
  { v: 47 },
];

const TICKET_SPARK_DATA = [
  { v: 12 },
  { v: 10 },
  { v: 14 },
  { v: 11 },
  { v: 8 },
  { v: 10 },
  { v: 9 },
];

export default function OverviewPage() {
  const stats = useStats();
  const config = useGuildConfig();
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("all");

  // Derive module on/off states from the API config, falling back to mock defaults
  const moduleStates: Record<string, boolean> = (() => {
    const apiModules = config.data?.config?.settings?.modules;
    if (apiModules) return apiModules;
    return Object.fromEntries(MOCK_MODULES.map((m) => [m.id, m.defaultOn]));
  })();

  const activeCount = Object.values(moduleStates).filter(Boolean).length;
  const standbyCount = MOCK_MODULES.length - activeCount;

  const filteredModules = MOCK_MODULES.filter((mod) => {
    const isOn = moduleStates[mod.id] ?? false;
    if (moduleFilter === "active") return isOn;
    if (moduleFilter === "standby") return !isOn;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 w-full">
      {/* Fallback banner when running without a database */}
      {(stats.isFallback || config.isFallback) && (
        <ErrorBanner
          message="API unreachable — showing demo data. Start Postgres and seed the database for live data."
          isFallback
          onRetry={() => {
            stats.refetch();
            config.refetch();
          }}
        />
      )}

      {/* Hero Command Deck */}
      <section className="rounded-2xl obsidian-panel p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-t-brand-amber/40">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card-subtle border border-surface-border">
            <StatusDot on={true} />
            <span className="text-xs uppercase tracking-widest font-mono text-brand-amber font-medium">
              Guild Operations · guildcraft.gg
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-content-primary tracking-tight">
              Server Command & Telemetry
            </h1>
            <p className="text-sm text-content-secondary mt-1.5 font-sans leading-relaxed">
              Monitor live guild velocity, moderation throughput, and subsystem readiness from one control deck.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-content-secondary bg-card-subtle px-2.5 py-1 rounded-md border border-surface-subtleBorder">
              <Radio size={13} className="text-brand-teal" aria-hidden="true" />
              {stats.data?.automod.enabledRules ?? 0} auto-mod rules active
            </span>
            <span className="text-xs font-mono text-content-secondary bg-card-subtle px-2.5 py-1 rounded-md border border-surface-subtleBorder">
              {stats.data?.giveaways.active ?? 0} live giveaways
            </span>
          </div>
        </div>

        {/* Recessed Subsystem Readiness Well */}
        <div className="rounded-xl bg-card-subtle border border-surface-border p-4 sm:p-5 flex flex-col gap-3 lg:w-80 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-wider font-mono text-content-secondary">
              Subsystem Readiness
            </span>
            <span className="text-sm font-mono font-bold tabular-nums text-brand-amber">
              {activeCount} / {MOCK_MODULES.length}
            </span>
          </div>

          {/* 12-segment indicator mirroring the 12 core bot modules */}
          <div
            className="grid grid-cols-12 gap-1"
            role="img"
            aria-label={`${activeCount} of ${MOCK_MODULES.length} bot modules active`}
          >
            {MOCK_MODULES.map((mod) => {
              const isOn = moduleStates[mod.id] ?? false;
              return (
                <span
                  key={mod.id}
                  title={`${mod.name}: ${isOn ? "Active" : "Standby"}`}
                  className={cn(
                    "h-2 rounded-sm transition-colors duration-200",
                    isOn ? "bg-brand-amber shadow-glow" : "bg-surface-muted/50"
                  )}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-content-tertiary">
            <span>{activeCount} active</span>
            <span>{standbyCount} standby</span>
          </div>
        </div>
      </section>

      {/* Top Telemetry Stat Cards Grid */}
      <section aria-label="Guild telemetry metrics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.isLoading ? (
            Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
          ) : (
            <>
              <StatCard
                label="Members"
                value={formatNumber(stats.data?.members.total ?? 0)}
                delta="+83 (+2.0%)"
                positive={true}
                trend="up"
                accent="cyan"
                color={TELEMETRY_COLORS.alpenglow}
                icon={<Users size={14} />}
                sub="Total tracked members"
                comparisonLabel="vs last 7d"
                sparkData={MEMBER_SPARK_DATA}
              />
              <StatCard
                label="Messages / day"
                value="2,941"
                delta="+12.4%"
                positive={true}
                trend="up"
                accent="teal"
                color={TELEMETRY_COLORS.teal}
                icon={<MessageSquare size={14} />}
                sub="Peak: 420 msgs/hr"
                comparisonLabel="vs 7d avg"
                sparkData={MESSAGE_SPARK_DATA}
              />
              <StatCard
                label="Mod Actions"
                value={formatNumber(stats.data?.moderation.last24h ?? 0)}
                delta={`${formatNumber(stats.data?.moderation.last7d ?? 0)} in 7d`}
                positive={false}
                trend="down"
                accent="red"
                color={TELEMETRY_COLORS.red}
                icon={<ShieldAlert size={14} />}
                sub="Past 24h auto-mod & staff"
                comparisonLabel="24h window"
                sparkData={MOD_SPARK_DATA}
              />
              <StatCard
                label="Open Tickets"
                value={String(stats.data?.tickets.open ?? 0)}
                delta={`${stats.data?.automod.enabledRules ?? 0} auto-mod rules`}
                positive={true}
                trend="neutral"
                accent="purple"
                color={TELEMETRY_COLORS.purple}
                icon={<Ticket size={14} />}
                sub="Active support queue"
                comparisonLabel="Live queue"
                sparkData={TICKET_SPARK_DATA}
              />
            </>
          )}
        </div>
      </section>

      {/* Module Grid & Activity Feed Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Module Management Grid (2 cols on large screens) */}
        <section className="lg:col-span-2 space-y-4" aria-label="Core bot modules">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-xs uppercase tracking-widest font-heading font-semibold text-content-secondary">
                Core Bot Modules
              </h2>
              <span className="text-xs font-mono text-content-tertiary">
                {config.isMutating ? "Saving changes…" : "Real-time sync"}
              </span>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-card-subtle border border-surface-subtleBorder self-start sm:self-auto"
              role="group"
              aria-label="Filter modules by status"
            >
              {(
                [
                  { id: "all", label: `All (${MOCK_MODULES.length})` },
                  { id: "active", label: `Active (${activeCount})` },
                  { id: "standby", label: `Standby (${standbyCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={moduleFilter === tab.id}
                  onClick={() => setModuleFilter(tab.id)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-xs font-mono transition-colors",
                    moduleFilter === tab.id
                      ? "bg-surface text-brand-amber border border-brand-amber/30"
                      : "text-content-tertiary hover:text-content-primary"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {config.isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <ModuleCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredModules.length === 0 ? (
            <div className="rounded-xl bg-card-subtle border border-surface-subtleBorder p-8 text-center space-y-2">
              <p className="text-sm font-heading font-semibold text-content-primary">
                No modules in {moduleFilter} state
              </p>
              <p className="text-xs font-sans text-content-secondary">
                Switch back to all modules to inspect or toggle guild subsystems.
              </p>
              <button
                type="button"
                onClick={() => setModuleFilter("all")}
                className="mt-2 inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono bg-surface text-brand-amber border border-brand-amber/30 hover:bg-card-hover transition-colors"
              >
                Show all modules
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredModules.map((mod) => (
                <ModuleCard
                  key={mod.id}
                  module={mod}
                  isOn={moduleStates[mod.id] ?? false}
                  onToggle={() => config.toggleModule(mod.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Activity Feed Column (1 col) */}
        <aside className="space-y-4" aria-label="Recent server activity">
          <ActivityFeed activities={MOCK_ACTIVITIES} />
        </aside>
      </div>
    </div>
  );
}
