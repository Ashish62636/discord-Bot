"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Drawer } from "@base-ui/react/drawer";
import {
  LayoutDashboard,
  Shield,
  Code2,
  Ticket,
  ScrollText,
  Music2,
  Gift,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS = [
  { href: "/", icon: LayoutDashboard, label: "Overview" },
  { href: "/automod", icon: Shield, label: "Auto-Mod" },
  { href: "/embed", icon: Code2, label: "Embed Builder" },
  { href: "/tickets", icon: Ticket, label: "Tickets" },
  { href: "/logs", icon: ScrollText, label: "Logs" },
  { href: "/music", icon: Music2, label: "Music Player" },
  { href: "/giveaways", icon: Gift, label: "Giveaways" },
];

export const MobileNav: React.FC<Props> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      swipeDirection="down"
    >
      <Drawer.Portal>
        <Drawer.Backdrop className="drawer-backdrop fixed inset-0 z-50 bg-black/80 backdrop-blur-sm md:hidden" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center md:hidden pointer-events-none">
          <Drawer.Popup className="drawer-popup pointer-events-auto w-full max-w-lg rounded-t-2xl bg-sidebar border-t border-x border-surface-border px-4 pt-3 pb-6 flex flex-col gap-4 shadow-2xl">
            {/* Drag Handle */}
            <div className="flex justify-center pt-1 pb-1" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-surface-muted" />
            </div>

            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-amber to-brand-teal text-background font-heading font-bold flex items-center justify-center text-xs shadow-glow">
                  B
                </div>
                <Drawer.Title className="font-heading font-semibold text-content-primary text-base">
                  BotHQ Navigation
                </Drawer.Title>
              </div>
              <Drawer.Close
                aria-label="Close navigation sheet"
                data-base-ui-swipe-ignore
                className="p-2 rounded-lg text-content-secondary hover:text-content-primary hover:bg-surface emil-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
              >
                <X size={18} />
              </Drawer.Close>
            </div>

            <Drawer.Content>
              <nav className="grid grid-cols-1 gap-1.5" aria-label="Mobile navigation">
                {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
                  const isActive =
                    pathname === href || (href !== "/" && pathname.startsWith(href));
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={onClose}
                      data-base-ui-swipe-ignore
                      className={cn(
                        "flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-sans emil-press border",
                        isActive
                          ? "bg-brand-amber/15 border-brand-amber/35 text-brand-amber font-medium"
                          : "border-transparent text-content-secondary hover:text-content-primary hover:bg-surface"
                      )}
                    >
                      <Icon size={18} strokeWidth={isActive ? 2.2 : 1.6} />
                      <span>{label}</span>
                    </Link>
                  );
                })}
              </nav>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
};
