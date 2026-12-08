"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ArrowDown, ArrowUp, GripVertical, Trash2 } from "lucide-react";
import { MusicTrack } from "@/types/dashboard";
import { cn } from "@/lib/utils";

export interface Props {
  track: MusicTrack;
  index: number;
  totalCount: number;
  isCurrent: boolean;
  onSelect: () => void;
  onMove: (direction: "up" | "down") => void;
  onRemove: () => void;
}

export function SortableTrackRow({
  track,
  index,
  totalCount,
  isCurrent,
  onSelect,
  onMove,
  onRemove,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: track.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const slotNumber = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "px-3 py-3 rounded-xl flex items-center justify-between gap-2.5 border transition-colors",
        isDragging
          ? "bg-card border-brand-amber shadow-glow z-10 relative"
          : isCurrent
          ? "bg-brand-amber/10 border-brand-amber/35"
          : "bg-card-subtle/70 border-surface-subtleBorder hover:border-surface-border hover:bg-card-hover/60"
      )}
    >
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag to reorder ${track.title}`}
          className="p-1.5 rounded-md text-content-tertiary hover:text-content-primary hover:bg-surface cursor-grab active:cursor-grabbing touch-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
        >
          <GripVertical size={14} />
        </button>

        <button
          type="button"
          onClick={onSelect}
          className="flex items-center gap-3 min-w-0 flex-1 text-left"
        >
          <span
            className={cn(
              "font-mono text-xs tabular-nums w-6 shrink-0 font-semibold",
              isCurrent ? "text-brand-amber" : "text-content-tertiary"
            )}
          >
            {slotNumber}
          </span>
          <div className="min-w-0">
            <div
              className={cn(
                "text-xs font-heading font-semibold truncate",
                isCurrent ? "text-brand-amber" : "text-content-primary"
              )}
            >
              {track.title}
            </div>
            <div className="text-xs text-content-secondary font-sans truncate">
              {track.artist} · @{track.requestedBy}
            </div>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <span className="font-mono text-xs tabular-nums text-content-secondary mr-1.5">
          {track.duration}
        </span>
        <button
          type="button"
          onClick={() => onMove("up")}
          disabled={index === 0}
          aria-label={`Move ${track.title} up`}
          className="p-1.5 rounded-md text-content-tertiary hover:text-content-primary hover:bg-surface disabled:opacity-30 disabled:pointer-events-none emil-press"
        >
          <ArrowUp size={13} />
        </button>
        <button
          type="button"
          onClick={() => onMove("down")}
          disabled={index === totalCount - 1}
          aria-label={`Move ${track.title} down`}
          className="p-1.5 rounded-md text-content-tertiary hover:text-content-primary hover:bg-surface disabled:opacity-30 disabled:pointer-events-none emil-press"
        >
          <ArrowDown size={13} />
        </button>
        {!isCurrent && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${track.title}`}
            className="p-1.5 rounded-md text-content-tertiary hover:text-brand-red hover:bg-brand-red/10 emil-press"
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>
    </div>
  );
}
