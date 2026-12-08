"use client";

import React from "react";
import {
  Disc3,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { MusicTrack } from "@/types/dashboard";
import { StatusDot } from "@/components/ui/StatusDot";
import { WaveformScrubber } from "@/components/music/WaveformScrubber";
import { cn } from "@/lib/utils";

export interface Props {
  track: MusicTrack | undefined;
  isPlaying: boolean;
  isMuted: boolean;
  isLooping: boolean;
  isShuffled: boolean;
  volume: number;
  progress: number;
  onPlayPause: () => void;
  onSkipPrev: () => void;
  onSkipNext: () => void;
  onToggleLoop: () => void;
  onToggleShuffle: () => void;
  onToggleMute: () => void;
  onVolumeChange: (nextVolume: number) => void;
  onSeek: (nextProgress: number) => void;
}

const EQ_METER_HEIGHTS = ["h-3", "h-6", "h-4", "h-7", "h-5"] as const;

export function NowPlayingDeck({
  track,
  isPlaying,
  isMuted,
  isLooping,
  isShuffled,
  volume,
  progress,
  onPlayPause,
  onSkipPrev,
  onSkipNext,
  onToggleLoop,
  onToggleShuffle,
  onToggleMute,
  onVolumeChange,
  onSeek,
}: Props) {
  const effectiveVolume = isMuted ? 0 : volume;

  return (
    <section
      className="lg:col-span-5 obsidian-panel rounded-2xl p-6 space-y-6 border-t-brand-amber/40"
      aria-label="Now playing console"
    >
      {/* Deck Channel Header */}
      <div className="flex items-center justify-between gap-2 text-xs font-mono">
        <span className="uppercase tracking-widest font-semibold text-content-secondary">
          Deck A · #general-voice
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border",
            isPlaying
              ? "bg-brand-amber/10 border-brand-amber/30 text-brand-amber"
              : "bg-card-subtle border-surface-subtleBorder text-content-tertiary"
          )}
        >
          <StatusDot on={isPlaying} />
          {isPlaying ? "LIVE" : "PAUSED"}
        </span>
      </div>

      {/* Recessed OLED Now-Playing Stage */}
      <div className="rounded-xl bg-card-subtle border border-surface-border p-5 flex items-center gap-4">
        <div
          className={cn(
            "w-20 h-20 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300",
            isPlaying
              ? "bg-gradient-to-br from-brand-amber/20 via-brand-purple/15 to-background border-brand-amber/40 shadow-glow"
              : "bg-surface/40 border-surface-subtleBorder"
          )}
          aria-hidden="true"
        >
          <Disc3
            size={36}
            className={cn(
              "transition-colors",
              isPlaying ? "text-brand-amber" : "text-content-tertiary"
            )}
          />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-brand-teal">
              @{track?.requestedBy ?? "system"}
            </span>
            <div className="flex items-end gap-0.5 h-7" aria-hidden="true">
              {EQ_METER_HEIGHTS.map((heightClass, idx) => (
                <span
                  key={idx}
                  className={cn(
                    "w-1 rounded-sm transition-colors",
                    isPlaying ? "bg-brand-amber" : "bg-surface-muted h-1.5",
                    isPlaying && heightClass
                  )}
                />
              ))}
            </div>
          </div>

          <h2 className="text-lg font-bold font-heading text-content-primary tracking-tight truncate">
            {track?.title ?? "Queue empty"}
          </h2>
          <p className="text-xs text-content-secondary font-sans truncate">
            {track?.artist ?? "Add a stream or URL to begin playback"}
          </p>
        </div>
      </div>

      {/* Interactive Waveform & Timecode */}
      <WaveformScrubber
        progress={progress}
        duration={track?.duration ?? "0:00"}
        isPlaying={isPlaying}
        onSeek={onSeek}
      />

      {/* Hardware Transport Controls */}
      <div className="flex items-center justify-between gap-2 px-2">
        <button
          type="button"
          onClick={onToggleShuffle}
          aria-label="Toggle shuffle"
          aria-pressed={isShuffled}
          className={cn(
            "p-2.5 rounded-lg border transition-colors",
            isShuffled
              ? "bg-brand-amber/15 border-brand-amber/30 text-brand-amber"
              : "bg-card-subtle border-surface-subtleBorder text-content-secondary hover:text-content-primary"
          )}
        >
          <Shuffle size={16} />
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onSkipPrev}
            aria-label="Previous track"
            className="p-2.5 rounded-lg bg-card-subtle border border-surface-subtleBorder text-content-secondary hover:text-content-primary hover:border-surface-border transition-colors active:scale-95"
          >
            <SkipBack size={18} />
          </button>

          <button
            type="button"
            onClick={onPlayPause}
            aria-label={isPlaying ? "Pause playback" : "Start playback"}
            className="w-12 h-12 rounded-full bg-brand-amber text-background flex items-center justify-center shadow-glow transition-transform hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" />
            )}
          </button>

          <button
            type="button"
            onClick={onSkipNext}
            aria-label="Next track"
            className="p-2.5 rounded-lg bg-card-subtle border border-surface-subtleBorder text-content-secondary hover:text-content-primary hover:border-surface-border transition-colors active:scale-95"
          >
            <SkipForward size={18} />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleLoop}
          aria-label="Toggle repeat track"
          aria-pressed={isLooping}
          className={cn(
            "p-2.5 rounded-lg border transition-colors",
            isLooping
              ? "bg-brand-amber/15 border-brand-amber/30 text-brand-amber"
              : "bg-card-subtle border-surface-subtleBorder text-content-secondary hover:text-content-primary"
          )}
        >
          <Repeat size={16} />
        </button>
      </div>

      {/* Output Gain / Volume Strip */}
      <div className="rounded-xl bg-card-subtle border border-surface-subtleBorder px-3.5 py-2.5 flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute audio" : "Mute audio"}
          className={cn(
            "transition-colors",
            isMuted || volume === 0
              ? "text-brand-red"
              : "text-content-secondary hover:text-content-primary"
          )}
        >
          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          value={effectiveVolume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="Output volume"
          className="flex-1 accent-brand-amber h-1.5 rounded-lg bg-surface cursor-pointer"
        />

        <span className="text-xs font-mono tabular-nums text-content-primary w-10 text-right">
          {effectiveVolume}%
        </span>
      </div>
    </section>
  );
}
