import { MusicTrack } from "@/types/dashboard";

/** Parse a "M:SS" or "H:MM:SS" duration string into total seconds */
export function parseDurationSeconds(duration: string): number {
  const parts = duration.split(":").map((n) => Number.parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

/** Format total seconds into "M:SS" */
export function formatDurationSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/** Sum the runtime of all tracks in the playback queue */
export function getQueueTotalDuration(tracks: MusicTrack[]): string {
  const total = tracks.reduce(
    (sum, track) => sum + parseDurationSeconds(track.duration),
    0
  );
  return formatDurationSeconds(total);
}
