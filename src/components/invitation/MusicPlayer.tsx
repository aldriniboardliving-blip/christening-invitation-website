"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Music2, Pause, VolumeX } from "lucide-react";
import type { InvitationMusic } from "@/types/invitation";
import { silk } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MusicPlayerProps {
  music: InvitationMusic;
  visible: boolean;
}

export function MusicPlayer({ music, visible }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = Math.min(1, Math.max(0, music.volume));
    }
  }, [music.volume]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  // Try to autoplay on mount; if the browser blocks it, the user can
  // always use the control button.  We track an "interacted" flag so
  // the ARIA label updates after the first user gesture.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Attempt autoplay — most browsers require a user gesture,
    // but we try immediately so the UI can fall back gracefully.
    const played = audio.play();
    if (played instanceof Promise) {
      played.catch(() => {
        // Autoplay was prevented; enable the UI for the user to start.
        setInteracted(true);
      });
    } else {
      // Synchronous success (rare — some browsers allow it).
      setPlaying(true);
    }
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    setInteracted(true);

    if (playing) {
      audio.pause();
      return;
    }

    setUnavailable(false);
    try {
      await audio.play();
    } catch {
      setUnavailable(true);
      setPlaying(false);
    }
  }

  if (!music.enabled) return null;

  const accessibleLabel = unavailable
    ? "Background music is unavailable. Try again."
    : playing
      ? `Pause background music: ${music.title} by ${music.artist}`
      : `Play background music: ${music.title} by ${music.artist}`;

  return (
    <>
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
        aria-hidden="true"
      />

      <AnimatePresence>
        {visible ? (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.65, delay: 0.45, ease: silk }}
            className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
          >
            <button
              type="button"
              onClick={togglePlayback}
              aria-pressed={playing}
              aria-label={accessibleLabel}
              title={`${music.title} — ${music.artist}`}
              className={cn(
                "group flex min-h-12 items-center gap-3 rounded-full border border-white/70 bg-[linear-gradient(155deg,rgba(255,255,255,.94),rgba(217,243,245,.82))] p-1.5 pr-1.5 shadow-lift backdrop-blur-xl transition-all duration-300 sm:pr-5",
                "hover:-translate-y-0.5 hover:border-sage/50 hover:shadow-[0_26px_50px_-24px_rgba(7,45,67,.55)]",
                "focus-visible:-translate-y-0.5",
              )}
            >
              <span className="relative grid size-9 shrink-0 place-items-center rounded-full">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 rounded-full bg-[linear-gradient(135deg,#3EC6C9_0%,#2F80ED_62%,#1A5FC4_100%)] shadow-[0_10px_20px_-10px_rgba(47,128,237,.85)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105",
                    playing && "animate-glow",
                  )}
                />
                <span className="relative text-white">
                  {unavailable ? (
                    <VolumeX
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.8}
                    />
                  ) : playing ? (
                    <Pause
                      aria-hidden="true"
                      className="size-4"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ) : (
                    <Music2
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.8}
                    />
                  )}
                </span>
              </span>

              <span className="hidden min-w-0 text-left sm:block">
                <span className="flex items-center gap-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-sage-deep">
                  {playing ? (
                    <>
                      <Equalizer />
                      <span>Now playing</span>
                    </>
                  ) : unavailable ? (
                    <span>Music unavailable</span>
                  ) : (
                    <span>Background music</span>
                  )}
                </span>
                <span className="mt-0.5 block max-w-[9.5rem] truncate text-[0.72rem] leading-tight text-ink">
                  {unavailable ? "Tap to try again" : music.title}
                </span>
              </span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <span className="sr-only" role="status" aria-live="polite">
        {unavailable
          ? "Background music could not be played."
          : playing
            ? "Background music is playing."
            : interacted
              ? "Background music is paused."
              : ""}
      </span>
    </>
  );
}

function Equalizer() {
  return (
    <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
      {[0, 1, 2].map((bar) => (
        <span
          key={bar}
          className="h-full w-[2px] origin-bottom animate-equalize rounded-full bg-[linear-gradient(180deg,#3EC6C9,#2F80ED)]"
          style={{
            animationDelay: `${bar * 130}ms`,
            animationDuration: `${760 + bar * 120}ms`,
          }}
        />
      ))}
    </span>
  );
}
