"use client";

import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

export type StatAccent = "cyan" | "teal" | "red" | "purple" | "yellow";
export type StatTrend = "up" | "down" | "neutral";

export interface StatCardProps {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  color: string;
  accent?: StatAccent;
  trend?: StatTrend;
  sub?: string;
  comparisonLabel?: string;
  icon?: React.ReactNode;
  sparkData?: Array<{ v: number }>;
}

const DEFAULT_SPARK_DATA = [
  { v: 42 },
  { v: 58 },
  { v: 51 },
  { v: 67 },
  { v: 73 },
  { v: 65 },
  { v: 80 },
];

const ACCENT_SURFACE_STYLES: Record<StatAccent, string> = {
  cyan: "hover:border-brand-amber/40",
  teal: "hover:border-brand-teal/40",
  red: "hover:border-brand-red/40",
  purple: "hover:border-brand-purple/40",
  yellow: "hover:border-brand-yellow/40",
};

const ACCENT_BAR_STYLES: Record<StatAccent, string> = {
  cyan: "bg-brand-amber",
  teal: "bg-brand-teal",
  red: "bg-brand-red",
  purple: "bg-brand-purple",
  yellow: "bg-brand-yellow",
};

const ACCENT_ICON_STYLES: Record<StatAccent, string> = {
  cyan: "bg-brand-amber/10 text-brand-amber border-brand-amber/20",
  teal: "bg-brand-teal/10 text-brand-teal border-brand-teal/20",
  red: "bg-brand-red/10 text-brand-red border-brand-red/20",
  purple: "bg-brand-purple/10 text-brand-purple border-brand-purple/20",
  yellow: "bg-brand-yellow/10 text-brand-yellow border-brand-yellow/20",
};

function renderTrendIndicator(resolvedTrend: StatTrend) {
  if (resolvedTrend === "up") {
    return <TrendingUp size={14} className="text-brand-teal shrink-0" aria-hidden="true" />;
  }
  if (resolvedTrend === "down") {
    return <TrendingDown size={14} className="text-brand-red shrink-0" aria-hidden="true" />;
  }
  return <Minus size={14} className="text-brand-purple shrink-0" aria-hidden="true" />;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  delta,
  positive,
  color,
  accent = "cyan",
  trend,
  sub,
  comparisonLabel,
  icon,
  sparkData = DEFAULT_SPARK_DATA,
}) => {
  const gradientId = `sparkline-${label.replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase()}`;
  const resolvedTrend: StatTrend = trend ?? (positive ? "up" : "down");

  const deltaTone =
    resolvedTrend === "up"
      ? "text-brand-teal"
      : resolvedTrend === "down"
      ? "text-brand-red"
      : "text-content-primary";

  return (
    <article
      className={cn(
        "rounded-2xl p-5 obsidian-panel flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5",
        ACCENT_SURFACE_STYLES[accent]
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {icon ? (
            <span
              className={cn(
                "w-7 h-7 rounded-lg border flex items-center justify-center shrink-0",
                ACCENT_ICON_STYLES[accent]
              )}
            >
              {icon}
            </span>
          ) : (
            <span className={cn("w-1.5 h-4 rounded-full shrink-0", ACCENT_BAR_STYLES[accent])} />
          )}
          <span className="text-xs uppercase tracking-wider font-mono text-content-secondary font-medium truncate">
            {label}
          </span>
        </div>

        <div className="w-20 h-8 shrink-0" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={color}
                strokeWidth={1.75}
                fill={`url(#${gradientId})`}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <div className="text-3xl font-bold font-heading tabular-nums text-content-primary tracking-tight leading-none">
          {value}
        </div>
        {sub && (
          <p className="text-xs font-sans text-content-secondary mt-2 leading-snug">
            {sub}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-3 border-t border-surface-subtleBorder">
        <div className="flex items-center gap-1.5 min-w-0">
          {renderTrendIndicator(resolvedTrend)}
          <span className={cn("text-xs font-mono font-medium truncate", deltaTone)}>
            {delta}
          </span>
        </div>
        {comparisonLabel && (
          <span className="text-xs text-content-tertiary font-sans shrink-0">
            {comparisonLabel}
          </span>
        )}
      </div>
    </article>
  );
};
