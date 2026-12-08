"use client";

import React, { useEffect, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import { Music2, Radio } from "lucide-react";
import { toast } from "sonner";
import { NowPlayingDeck } from "@/components/music/NowPlayingDeck";
import { QueuePanel } from "@/components/music/QueuePanel";
import { StatusDot } from "@/components/ui/StatusDot";
import { MOCK_PLAYLIST } from "@/lib/mock-data";
import { MusicTrack } from "@/types/dashboard";

export default function MusicPlayerPage() {
  const [playlist, setPlaylist] = useState<MusicTrack[]>(MOCK_PLAYLIST);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [volume, setVolume] = useState(80);
  const [progress, setProgress] = useState(45);
  const [newTrackInput, setNewTrackInput] = useState("");

  const currentTrack = playlist[currentIndex] ?? playlist[0];

  useEffect(() => {
    if (!isPlaying || playlist.length === 0) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (!isLooping) {
            setCurrentIndex((idx) =>
              isShuffled && playlist.length > 1
                ? (idx + 2) % playlist.length
                : (idx + 1) % playlist.length
            );
          }
          return 0;
        }
        return prev + 1;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [isPlaying, isLooping, isShuffled, playlist.length]);

  const handleSkipNext = () => {
    if (playlist.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
    setProgress(0);
    toast.success("Cued next track");
  };

  const handleSkipPrev = () => {
    if (playlist.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setProgress(0);
    toast.success("Cued previous track");
  };

  const handleSelectTrack = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
    setIsPlaying(true);
    toast.success(`Cued ${playlist[index]?.title ?? "track"}`);
  };

  const handleMoveTrack = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= playlist.length) return;
    setPlaylist((prev) => arrayMove(prev, index, target));
    if (currentIndex === index) setCurrentIndex(target);
    else if (currentIndex === target) setCurrentIndex(index);
  };

  const handleReorderTracks = (activeId: string, overId: string) => {
    const oldIndex = playlist.findIndex((t) => t.id === activeId);
    const newIndex = playlist.findIndex((t) => t.id === overId);
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;

    const currentTrackId = playlist[currentIndex]?.id;
    const reordered = arrayMove(playlist, oldIndex, newIndex);
    setPlaylist(reordered);

    if (currentTrackId) {
      const nextCurrentIndex = reordered.findIndex((t) => t.id === currentTrackId);
      if (nextCurrentIndex !== -1) setCurrentIndex(nextCurrentIndex);
    }
  };

  const handleRemoveTrack = (id: string) => {
    const removedIdx = playlist.findIndex((t) => t.id === id);
    if (removedIdx === -1) return;
    setPlaylist((prev) => prev.filter((t) => t.id !== id));
    if (removedIdx < currentIndex) {
      setCurrentIndex((idx) => Math.max(0, idx - 1));
    }
    toast.success("Track removed from queue");
  };

  const handleAddTrack = () => {
    if (!newTrackInput.trim()) return;
    const newTrack: MusicTrack = {
      id: `m-${Date.now()}`,
      title: newTrackInput.trim(),
      artist: "YouTube / SoundCloud Stream",
      duration: "3:30",
      requestedBy: "radiantpeak",
    };
    setPlaylist((prev) => [...prev, newTrack]);
    setNewTrackInput("");
    toast.success(`Queued ${newTrack.title}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full">
      {/* Studio Rack Header */}
      <header className="rounded-2xl obsidian-panel p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t-brand-amber/40">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-amber">
            <Music2 size={14} aria-hidden="true" />
            <span>Voice Audio Console · Lavalink v4</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-content-primary tracking-tight">
            Lavalink Voice Audio Player
          </h1>
          <p className="text-xs sm:text-sm text-content-secondary font-sans">
            Low-latency voice playback and live queue sequencing for guild voice channels.
          </p>
        </div>

        {/* Recessed Node Telemetry */}
        <div className="rounded-xl bg-card-subtle border border-surface-border px-4 py-2.5 flex items-center gap-3 self-start lg:self-auto">
          <Radio size={16} className="text-brand-teal" aria-hidden="true" />
          <div className="text-xs font-mono">
            <div className="flex items-center gap-1.5 text-content-secondary">
              <StatusDot on={true} />
              <span>NODE-01 · ONLINE</span>
            </div>
            <div className="text-brand-teal font-semibold tabular-nums mt-0.5">
              12ms · 44.1kHz · Opus
            </div>
          </div>
        </div>
      </header>

      {/* Main Studio Split: Hardware Deck + Queue Sequencer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <NowPlayingDeck
          track={currentTrack}
          isPlaying={isPlaying}
          isMuted={isMuted}
          isLooping={isLooping}
          isShuffled={isShuffled}
          volume={volume}
          progress={progress}
          onPlayPause={() => setIsPlaying((prev) => !prev)}
          onSkipPrev={handleSkipPrev}
          onSkipNext={handleSkipNext}
          onToggleLoop={() => {
            const next = !isLooping;
            setIsLooping(next);
            toast.success(next ? "Repeat enabled" : "Repeat disabled");
          }}
          onToggleShuffle={() => {
            const next = !isShuffled;
            setIsShuffled(next);
            toast.success(next ? "Shuffle enabled" : "Shuffle disabled");
          }}
          onToggleMute={() => setIsMuted((prev) => !prev)}
          onVolumeChange={(nextVol) => {
            setVolume(nextVol);
            setIsMuted(false);
          }}
          onSeek={(nextPct) => setProgress(nextPct)}
        />

        <QueuePanel
          playlist={playlist}
          currentIndex={currentIndex}
          newTrackInput={newTrackInput}
          onNewTrackInputChange={setNewTrackInput}
          onAddTrack={handleAddTrack}
          onSelectTrack={handleSelectTrack}
          onMoveTrack={handleMoveTrack}
          onReorderTracks={handleReorderTracks}
          onRemoveTrack={handleRemoveTrack}
        />
      </div>
    </div>
  );
}
