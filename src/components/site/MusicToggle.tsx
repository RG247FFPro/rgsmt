import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import music from "@/assets/rgsmt_ambient_music.mp3.asset.json";

const STORAGE_KEY = "rgsmt-music";

function readChoice(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveChoice(value: "on" | "off") {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // private mode: the choice just isn't remembered
  }
}

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(music.url);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "none";
    audioRef.current = audio;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    // Browsers only allow sound after the visitor's first click, tap or key press
    const startOnFirstAction = (event: Event) => {
      if (event.target instanceof Element && event.target.closest("[data-music-toggle]")) return;
      if (readChoice() !== "off") void audio.play().catch(() => undefined);
    };
    window.addEventListener("pointerdown", startOnFirstAction, { once: true });
    window.addEventListener("keydown", startOnFirstAction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", startOnFirstAction);
      window.removeEventListener("keydown", startOnFirstAction);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      saveChoice("on");
      void audio.play().catch(() => undefined);
    } else {
      saveChoice("off");
      audio.pause();
    }
  }

  return (
    <button
      type="button"
      data-music-toggle
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Turn music off" : "Turn music on"}
      title={playing ? "Turn music off" : "Turn music on"}
      className="panel fixed right-4 bottom-4 z-50 flex size-12 items-center justify-center text-primary transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
    >
      {playing ? <Volume2 className="size-6" /> : <VolumeX className="size-6 text-muted-foreground" />}
    </button>
  );
}
