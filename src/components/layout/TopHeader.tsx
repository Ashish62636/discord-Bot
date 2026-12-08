"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bell, RefreshCw, Menu, ChevronDown, Check } from "lucide-react";
import { StatusDot } from "@/components/ui/StatusDot";
import { cn } from "@/lib/utils";

interface TopHeaderProps {
  onOpenMobileNav: () => void;
}

const GUILDS = [
  { name: "guildcraft.gg", members: "4,218 members" },
  { name: "Dev Lounge", members: "1,850 members" },
  { name: "Cyberpunk Gaming", members: "9,420 members" },
] as const;

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenMobileNav }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [guildDropdownOpen, setGuildDropdownOpen] = useState(false);
  const [activeGuild, setActiveGuild] = useState("guildcraft.gg");
  const [notificationCount, setNotificationCount] = useState(2);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!guildDropdownOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setGuildDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGuildDropdownOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [guildDropdownOpen]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <header className="h-16 border-b border-surface-border bg-sidebar/90 backdrop-blur-xl px-4 md:px-7 flex items-center justify-between z-10 sticky top-0">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open mobile menu"
          className="md:hidden p-2 rounded-lg text-content-secondary hover:text-content-primary hover:bg-surface emil-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
        >
          <Menu size={20} />
        </button>

        {/* Guild Selector */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setGuildDropdownOpen((prev) => !prev)}
            aria-expanded={guildDropdownOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 text-left group rounded-lg px-2 py-1 -ml-2 hover:bg-surface/60 emil-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
          >
            <div>
              <h1 className="text-base font-semibold font-heading text-content-primary leading-tight group-hover:text-brand-amber transition-colors flex items-center gap-1.5">
                BotHQ <span className="hidden sm:inline text-content-tertiary font-normal">/</span>
                <ChevronDown
                  size={14}
                  className={cn(
                    "text-content-secondary group-hover:text-brand-amber transition-transform duration-150",
                    guildDropdownOpen && "rotate-180"
                  )}
                />
              </h1>
              <p className="text-xs text-content-secondary font-sans leading-tight">
                {activeGuild} · systems online
              </p>
            </div>
          </button>

          {/* Origin-Aware Guild Popover (anchored top-left under trigger) */}
          <div
            role="menu"
            aria-hidden={!guildDropdownOpen}
            data-open={guildDropdownOpen ? "true" : "false"}
            className="popover-origin-tl absolute top-12 left-0 w-60 rounded-xl bg-sidebar border border-surface-border p-1.5 shadow-2xl z-50"
          >
            <div className="text-xs uppercase font-mono text-content-tertiary px-2.5 py-1 tracking-wider">
              Select Server
            </div>
            {GUILDS.map((g) => {
              const selected = g.name === activeGuild;
              return (
                <button
                  key={g.name}
                  type="button"
                  role="menuitem"
                  tabIndex={guildDropdownOpen ? 0 : -1}
                  onClick={() => {
                    setActiveGuild(g.name);
                    setGuildDropdownOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-sans emil-press border",
                    selected
                      ? "bg-brand-amber/15 border-brand-amber/30 text-brand-amber font-medium"
                      : "border-transparent text-content-secondary hover:text-content-primary hover:bg-surface"
                  )}
                >
                  <div className="text-left">
                    <div className="font-medium">{g.name}</div>
                    <div
                      className={cn(
                        "text-xs font-mono",
                        selected ? "text-brand-amber/80" : "text-content-tertiary"
                      )}
                    >
                      {g.members}
                    </div>
                  </div>
                  {selected && <Check size={14} className="text-brand-amber shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Notifications"
          onClick={() => setNotificationCount(0)}
          className="relative w-8 h-8 rounded-lg flex items-center justify-center text-content-secondary hover:text-content-primary hover:bg-surface emil-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
        >
          <Bell size={16} />
          {notificationCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-amber ring-2 ring-background animate-pulse" />
          )}
        </button>

        <button
          type="button"
          aria-label="Refresh status"
          onClick={handleRefresh}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-content-secondary hover:text-content-primary hover:bg-surface emil-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
        >
          <RefreshCw
            size={16}
            className={cn("transition-transform duration-500", isRefreshing && "animate-spin")}
          />
        </button>

        {/* Status Pill */}
        <div className="text-xs px-2.5 py-1 rounded-md flex items-center gap-1.5 bg-brand-teal/10 border border-brand-teal/20 text-brand-teal font-mono">
          <StatusDot on={true} />
          <span>online</span>
        </div>
      </div>
    </header>
  );
};
