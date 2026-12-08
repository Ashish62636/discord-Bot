"use client";

import React from "react";
import { ArrowDown, ArrowUp, ListMusic, Plus, Trash2 } from "lucide-react";
import { MusicTrack } from "@/types/dashboard";
import { getQueueTotalDuration } from "@/lib/music-utils";
import { cn } from "@/lib/utils";

export interface Props {
  playlist: MusicTrack[];
  currentIndex: number;
  newTrackInput: string;
  onNewTrackInputChange: (value: string) => void;
  onAddTrack: () => void;
  onSelectTrack: (index: number) => void;
  onMoveTrack: (index: number, direction: "up" | "down") => void;
  onRemoveTrack: (id: string) => void;
}

export function QueuePanel({
  playlist,
  currentIndex,
  newTrackInput,
  onNewTrackInputChange,
  onAddTrack,
  onSelectTrack,
  onMoveTrack,
  onRemoveTrack,
}: Props) {
  const totalRuntime = getQueueTotalDuration(playlist);

  return (
    <section
      className="lg:col-span-7 obsidian-panel rounded-2xl p-6 space-y-4"
      aria-label="Playback queue sequencer"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-border pb-3.5">
        <div className="flex items-center gap-2.5">
          <ListMusic size={18} className="text-brand-amber" aria-hidden="true" />
          <h2 className="text-sm font-semibold font-heading text-content-primary uppercase tracking-wider">
            Playback Queue
          </h2>
          <span className="text-xs font-mono tabular-nums px-2 py-0.5 rounded bg-card-subtle border border-surface-subtleBorder text-brand-amber">
            {playlist.length} tracks · {totalRuntime}
          </span>
        </div>

        <span className="text-xs font-mono text-content-tertiary">
          Select to cue · Reorder or remove
        </span>
      </div>

      {/* Add Track Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onAddTrack();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          aria-label="Track URL or search query"
          placeholder="Paste YouTube / SoundCloud URL or track title..."
          value={newTrackInput}
          onChange={(e) => onNewTrackInputChange(e.target.value)}
          className="flex-1 px-3.5 py-2.5 rounded-xl obsidian-input border text-xs text-content-primary placeholder:text-content-tertiary outline-none font-sans"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-brand-amber text-background font-heading font-semibold text-xs flex items-center gap-1.5 hover:brightness-110 transition-all active:scale-95 shrink-0"
        >
          <Plus size={14} />
          Queue
        </button>
      </form>

      {/* Track Sequencer List */}
      {playlist.length === 0 ? (
        <div className="rounded-xl bg-card-subtle border border-surface-subtleBorder p-8 text-center space-y-1.5">
          <p className="text-sm font-heading font-semibold text-content-primary">
            Playback queue is empty
          </p>
          <p className="text-xs font-sans text-content-secondary">
            Paste a track URL or title above to load Deck A.
          </p>
        </div>
      ) : (
        <div className="space-y-1.5 max-h-96 overflow-y-auto pr-1">
          {playlist.map((track, index) => {
            const isCurrent = index === currentIndex;
            const slotNumber = String(index + 1).padStart(2, "0");

            return (
              <div
                key={track.id}
                className={cn(
                  "px-3.5 py-3 rounded-xl flex items-center justify-between gap-3 border transition-colors",
                  isCurrent
                    ? "bg-brand-amber/10 border-brand-amber/35"
                    : "bg-card-subtle/70 border-surface-subtleBorder hover:border-surface-border hover:bg-card-hover/60"
                )}
              >
                <button
                  type="button"
                  onClick={() => onSelectTrack(index)}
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

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono text-xs tabular-nums text-content-secondary mr-1.5">
                    {track.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => onMoveTrack(index, "up")}
                    disabled={index === 0}
                    aria-label={`Move ${track.title} up`}
                    className="p-1.5 rounded-md text-content-tertiary hover:text-content-primary hover:bg-surface disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveTrack(index, "down")}
                    disabled={index === playlist.length - 1}
                    aria-label={`Move ${track.title} down`}
                    className="p-1.5 rounded-md text-content-tertiary hover:text-content-primary hover:bg-surface disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <ArrowDown size={13} />
                  </button>
                  {!isCurrent && (
                    <button
                      type="button"
                      onClick={() => onRemoveTrack(track.id)}
                      aria-label={`Remove ${track.title}`}
                      className="p-1.5 rounded-md text-content-tertiary hover:text-brand-red hover:bg-brand-red/10 transition-colors"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
