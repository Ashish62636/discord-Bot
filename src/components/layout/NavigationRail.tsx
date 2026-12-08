"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Shield,
  Code2,
  Ticket,
  ScrollText,
  Music2,
  Gift,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", icon: LayoutDashboard, label: "Overview" },
  { href: "/automod", icon: Shield, label: "Auto-Mod" },
  { href: "/embed", icon: Code2, label: "Embed Builder" },
  { href: "/tickets", icon: Ticket, label: "Tickets" },
  { href: "/logs", icon: ScrollText, label: "Logs" },
  { href: "/music", icon: Music2, label: "Music Player" },
  { href: "/giveaways", icon: Gift, label: "Giveaways" },
];

export const NavigationRail: React.FC = () => {
  const pathname = usePathname();
  const [isTooltipWarm, setIsTooltipWarm] = useState(false);
  const warmTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const coolTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (warmTimerRef.current) clearTimeout(warmTimerRef.current);
      if (coolTimerRef.current) clearTimeout(coolTimerRef.current);
    };
  }, []);

  const handleItemEnter = () => {
    if (coolTimerRef.current) {
      clearTimeout(coolTimerRef.current);
      coolTimerRef.current = null;
    }
    if (!isTooltipWarm && !warmTimerRef.current) {
      warmTimerRef.current = setTimeout(() => {
        setIsTooltipWarm(true);
        warmTimerRef.current = null;
      }, 260);
    }
  };

  const handleRailLeave = () => {
    if (warmTimerRef.current) {
      clearTimeout(warmTimerRef.current);
      warmTimerRef.current = null;
    }
    coolTimerRef.current = setTimeout(() => {
      setIsTooltipWarm(false);
      coolTimerRef.current = null;
    }, 350);
  };

  return (
    <aside
      onMouseLeave={handleRailLeave}
      className="hidden md:flex flex-col items-center py-4 gap-1.5 z-20 w-16 shrink-0 bg-sidebar border-r border-surface-border shadow-lg"
    >
      {/* Server avatar */}
      <div className="mb-3 flex flex-col items-center gap-2">
        <Link
          href="/"
          aria-label="BotHQ - GuildCraft.gg Home"
          className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold bg-gradient-to-br from-brand-amber to-brand-teal text-background font-heading shadow-glow emil-hover-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
        >
          B
        </Link>
        <div className="w-5 h-px bg-surface-border" />
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-1.5 w-full items-center" aria-label="Primary navigation">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              onMouseEnter={handleItemEnter}
              onFocus={handleItemEnter}
              className={cn(
                "relative w-10 h-10 rounded-xl flex items-center justify-center group emil-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber",
                isActive
                  ? "bg-brand-amber text-background shadow-glow"
                  : "text-content-secondary hover:text-content-primary hover:bg-surface"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-5 bg-content-primary rounded-r"
                />
              )}
              <Icon size={18} strokeWidth={isActive ? 2.25 : 1.6} />

              <span
                role="tooltip"
                data-instant={isTooltipWarm ? "true" : "false"}
                className="rail-tooltip absolute left-14 top-1/2 bg-sidebar border border-surface-border text-content-primary text-xs px-2.5 py-1.5 rounded-lg pointer-events-none whitespace-nowrap z-50 font-sans shadow-xl"
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Settings at bottom */}
      <div className="mt-auto">
        <button
          type="button"
          aria-label="Bot Settings"
          onMouseEnter={handleItemEnter}
          onFocus={handleItemEnter}
          className="relative w-10 h-10 rounded-xl flex items-center justify-center text-content-secondary hover:text-content-primary hover:bg-surface emil-press group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
        >
          <Settings size={18} strokeWidth={1.6} />
          <span
            role="tooltip"
            data-instant={isTooltipWarm ? "true" : "false"}
            className="rail-tooltip absolute left-14 top-1/2 bg-sidebar border border-surface-border text-content-primary text-xs px-2.5 py-1.5 rounded-lg pointer-events-none whitespace-nowrap z-50 font-sans shadow-xl"
          >
            Settings
          </span>
        </button>
      </div>
    </aside>
  );
};
