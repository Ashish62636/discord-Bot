"use client";

import React from "react";
import {
  Shield,
  ScrollText,
  Ticket,
  Gift,
  Music2,
  UserPlus,
  Zap,
  Bell,
  Star,
  BarChart3,
  Tags,
  MessageSquare,
  Sliders,
} from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import { Badge } from "@/components/ui/Badge";
import { GuildModule } from "@/types/dashboard";
import { cn } from "@/lib/utils";

export interface ModuleCardProps {
  module: GuildModule;
  isOn: boolean;
  onToggle: () => void;
}

const MODULE_ICONS: Record<string, React.ReactNode> = {
  automod: <Shield size={15} />,
  logging: <ScrollText size={15} />,
  tickets: <Ticket size={15} />,
  giveaways: <Gift size={15} />,
  music: <Music2 size={15} />,
  welcomer: <UserPlus size={15} />,
  levels: <Zap size={15} />,
  reminders: <Bell size={15} />,
  starboard: <Star size={15} />,
  polls: <BarChart3 size={15} />,
  reactionroles: <Tags size={15} />,
  confession: <MessageSquare size={15} />,
};

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  isOn,
  onToggle,
}) => {
  const icon = MODULE_ICONS[module.id] ?? <Sliders size={15} />;

  return (
    <article
      className={cn(
        "rounded-xl p-4 flex flex-col justify-between gap-4 transition-all duration-200 border",
        isOn
          ? "obsidian-panel border-brand-amber/35 hover:-translate-y-0.5 hover:border-brand-amber/60"
          : "bg-card-subtle border-surface-subtleBorder hover:border-surface-border hover:bg-card/60"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={cn(
              "w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors",
              isOn
                ? "bg-brand-amber/15 border-brand-amber/25 text-brand-amber"
                : "bg-surface/60 border-surface-subtleBorder text-content-tertiary"
            )}
            aria-hidden="true"
          >
            {icon}
          </div>
          <div className="min-w-0">
            <h3
              className={cn(
                "text-sm font-semibold font-heading leading-snug tracking-tight transition-colors truncate",
                isOn ? "text-content-primary" : "text-content-secondary"
              )}
            >
              {module.name}
            </h3>
            <p className="text-xs text-content-secondary mt-1 font-sans leading-relaxed">
              {module.desc}
            </p>
          </div>
        </div>
        <Toggle on={isOn} onToggle={onToggle} ariaLabel={`Toggle ${module.name}`} />
      </div>

      <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-surface-subtleBorder">
        <Badge
          label={module.category}
          variant={isOn ? "amber" : "muted"}
        />
        <span
          className={cn(
            "text-xs font-mono uppercase tracking-wider font-medium",
            isOn ? "text-brand-amber" : "text-content-tertiary"
          )}
        >
          {isOn ? "Active" : "Standby"}
        </span>
      </div>
    </article>
  );
};
