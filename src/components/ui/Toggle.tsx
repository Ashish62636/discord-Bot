"use client";

import React from "react";
import { StatusDot } from "./StatusDot";
import { cn } from "@/lib/utils";

export interface ToggleProps {
  on: boolean;
  onToggle: () => void;
  ariaLabel?: string;
  className?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  on,
  onToggle,
  ariaLabel = "Toggle state",
  className,
}) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      aria-label={ariaLabel}
      className={cn(
        "relative flex items-center gap-2 group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-amber/60 rounded-full p-0.5 emil-press",
        className
      )}
    >
      <StatusDot on={on} />
      <span
        className={cn(
          "toggle-track relative inline-flex h-5 w-9 rounded-full items-center px-0.5 border",
          on
            ? "bg-brand-amber border-brand-amber/60"
            : "bg-card-subtle border-surface-border"
        )}
      >
        <span
          className={cn(
            "toggle-thumb h-4 w-4 rounded-full shadow-sm transform group-active:scale-95",
            on
              ? "translate-x-3.5 bg-content-primary"
              : "translate-x-0 bg-content-secondary"
          )}
        />
      </span>
    </button>
  );
};
