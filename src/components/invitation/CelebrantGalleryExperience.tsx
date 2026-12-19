"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import type { InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { silk } from "@/lib/motion";
import { EnvelopeCover } from "@/components/invitation/EnvelopeCover";
import { MusicPlayer } from "@/components/invitation/MusicPlayer";
import { CelebrantGallery } from "@/components/invitation/CelebrantGallery";
import { SiteFooter } from "@/components/invitation/SiteFooter";

interface CelebrantGalleryExperienceProps {
  invitation: InvitationConfig;
  recipient?: Recipient | null;
}

type GatePhase = "sealed" | "opening" | "gallery";

export function CelebrantGalleryExperience({
  invitation,
  recipient = null,
}: CelebrantGalleryExperienceProps) {
  const [phase, setPhase] = useState<GatePhase>("sealed");
  const [gateFinished, setGateFinished] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  const isGalleryVisible = phase === "gallery";

  // Let the flap, seal, and letter play before transitioning to the gallery.
  useEffect(() => {
    if (phase !== "opening") return;

    const timer = window.setTimeout(
      () => setPhase("gallery"),
      reduceMotion ? 120 : 1150,
    );

    return () => window.clearTimeout(timer);
  }, [phase, reduceMotion]);

  // Keep the page perfectly still until the envelope has left the screen.
  useEffect(() => {
    if (gateFinished) return;

    const root = document.documentElement;
    root.classList.add("invitation-locked");

    return () => root.classList.remove("invitation-locked");
  }, [gateFinished]);

  // Failsafe: unlock scrolling when gallery phase is reached
  useEffect(() => {
    if (phase !== "gallery") return;

    const safetyTimer = window.setTimeout(() => {
      setGateFinished(true);
    }, 600);

    return () => window.clearTimeout(safetyTimer);
  }, [phase]);

  function handleOpen() {
    setPhase((current) => (current === "sealed" ? "opening" : current));
  }

  function handleGateExitComplete() {
    setGateFinished(true);
    const focusTitle = (attempts = 30) => {
      const target = document.getElementById("gallery-title");
      if (target) {
        target.focus({ preventScroll: true });
        return;
      }
      if (attempts <= 0) return;
      window.requestAnimationFrame(() => focusTitle(attempts - 1));
    };
    window.setTimeout(() => focusTitle(), reduceMotion ? 0 : 60);
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={handleGateExitComplete}>
        {phase !== "gallery" ? (
          <EnvelopeCover
            key="envelope-cover"
            invitation={invitation}
            recipient={recipient}
            opening={phase === "opening"}
            reducedMotion={reduceMotion}
            onOpen={handleOpen}
          />
        ) : null}
      </AnimatePresence>

      <motion.div
        inert={!isGalleryVisible}
        aria-hidden={!isGalleryVisible}
        initial={false}
        animate={
          isGalleryVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: reduceMotion ? 0 : 24 }
        }
        transition={{
          duration: reduceMotion ? 0.01 : 0.75,
          ease: silk,
        }}
        className="relative"
      >
        <main id="main-content">
          <CelebrantGallery invitation={invitation} />
          <SiteFooter invitation={invitation} />
        </main>
      </motion.div>

      <MusicPlayer
        music={invitation.music}
        visible={isGalleryVisible}
      />

      <span className="sr-only" role="status" aria-live="polite">
        {isGalleryVisible ? "Invitation opened. Showing celebrant gallery." : ""}
      </span>
    </MotionConfig>
  );
}
