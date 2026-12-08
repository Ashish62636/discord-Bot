"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { formatDurationSeconds, parseDurationSeconds } from "@/lib/music-utils";

export interface Props {
  progress: number;
  duration: string;
  isPlaying: boolean;
  onSeek: (nextProgress: number) => void;
}

const WAVEFORM_BAR_HEIGHTS = [
  "h-2", "h-4", "h-6", "h-3", "h-7", "h-5", "h-8", "h-4",
  "h-6", "h-7", "h-3", "h-5", "h-8", "h-6", "h-4", "h-7",
  "h-5", "h-3", "h-6", "h-8", "h-5", "h-4", "h-7", "h-6",
  "h-3", "h-5", "h-7", "h-4", "h-6", "h-5", "h-3", "h-2",
] as const;

export function WaveformScrubber({
  progress,
  duration,
  isPlaying,
  onSeek,
}: Props) {
  const totalSeconds = parseDurationSeconds(duration);
  const elapsedSeconds = Math.round((progress / 100) * totalSeconds);
  const activeBarCount = Math.round((progress / 100) * WAVEFORM_BAR_HEIGHTS.length);

  return (
    <div className="space-y-2.5">
      <div className="rounded-xl bg-card-subtle border border-surface-border px-3 py-3 space-y-2">
        <div
          className="flex items-end justify-between gap-1 h-9"
          role="group"
          aria-label="Waveform scrub bars"
        >
          {WAVEFORM_BAR_HEIGHTS.map((heightClass, index) => {
            const isElapsed = index < activeBarCount;
            const isPlayhead = index === Math.max(0, activeBarCount - 1);
            const targetPct = Math.round(
              ((index + 1) / WAVEFORM_BAR_HEIGHTS.length) * 100
            );

            return (
              <button
                key={index}
                type="button"
                onClick={() => onSeek(targetPct)}
                aria-label={`Seek to ${targetPct}%`}
                className={cn(
                  "flex-1 rounded-sm transition-all duration-150 hover:brightness-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-amber",
                  heightClass,
                  isPlayhead && isPlaying
                    ? "bg-brand-teal shadow-glow-teal"
                    : isElapsed
                    ? "bg-brand-amber"
                    : "bg-surface-muted/60 hover:bg-surface-muted"
                )}
              />
            );
          })}
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Track seek slider"
          className="w-full h-1 bg-surface rounded-lg accent-brand-amber cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-content-secondary">
        <span>{formatDurationSeconds(elapsedSeconds)}</span>
        <span className="text-content-tertiary">{duration}</span>
      </div>
    </div>
  );
}
