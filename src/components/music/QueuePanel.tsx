"use client";

import React from "react";
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { ListMusic, Plus } from "lucide-react";
import { MusicTrack } from "@/types/dashboard";
import { SortableTrackRow } from "@/components/music/SortableTrackRow";
import { getQueueTotalDuration } from "@/lib/music-utils";

export interface Props {
  playlist: MusicTrack[];
  currentIndex: number;
  newTrackInput: string;
  onNewTrackInputChange: (value: string) => void;
  onAddTrack: () => void;
  onSelectTrack: (index: number) => void;
  onMoveTrack: (index: number, direction: "up" | "down") => void;
  onReorderTracks: (activeId: string, overId: string) => void;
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
  onReorderTracks,
  onRemoveTrack,
}: Props) {
  const totalRuntime = getQueueTotalDuration(playlist);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onReorderTracks(String(active.id), String(over.id));
    }
  };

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
          Drag handle to reorder · Click to cue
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
          className="px-4 py-2.5 rounded-xl bg-brand-amber text-background font-heading font-semibold text-xs flex items-center gap-1.5 hover:brightness-110 emil-press shrink-0"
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
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={playlist.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-1.5 max-h-96 overflow-y-auto pr-1">
              {playlist.map((track, index) => (
                <SortableTrackRow
                  key={track.id}
                  track={track}
                  index={index}
                  totalCount={playlist.length}
                  isCurrent={index === currentIndex}
                  onSelect={() => onSelectTrack(index)}
                  onMove={(dir) => onMoveTrack(index, dir)}
                  onRemove={() => onRemoveTrack(track.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </section>
  );
}
