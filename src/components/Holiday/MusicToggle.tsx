import { useEffect, useRef, useState } from "react";
import { notify } from "@/components/utils/notify";
import { HOLIDAY_AUDIO_SRC } from "@/config/features";
import { useTranslation } from "@/hooks/useTranslation";
import { PAUSE_MUSIC_EVENT } from "@/lib/holiday";
import { PAUSE_VIDEOS_EVENT } from "@/lib/youtube";
import css from "./HolidayDock.module.css";

const Gramophone = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {/* flared horn */}
    <path
      d="M10.4 2.9C11.2 7.2 12.9 9.6 16.2 11L14.4 13.2C11.8 10.6 8.6 9.4 3.6 9.8Z"
      fill="currentColor"
    />
    <ellipse cx="6.4" cy="5.8" rx="5.4" ry="2.9" transform="rotate(-45 6.4 5.8)" />
    {/* tone arm, record, box and crank */}
    <path d="M15.5 12C18.5 12.5 18.8 15 16 16M7 16H17M19 19.8H21.8V17.8" />
    <rect x="4" y="17.5" width="15" height="4.5" rx="1" fill="currentColor" />
  </svg>
);

/**
 * Optional "Shchedryk". Nothing is downloaded or played until the visitor
 * presses the button, and it never starts by itself.
 */
const MusicToggle = () => {
  const { t } = useTranslation();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  // Loops until the visitor stops it. The only other reasons to fall silent are
  // starting a video (two soundtracks) and the button going away.
  useEffect(() => {
    const pause = () => audioRef.current?.pause();
    window.addEventListener(PAUSE_MUSIC_EVENT, pause);
    return () => {
      window.removeEventListener(PAUSE_MUSIC_EVENT, pause);
      pause();
    };
  }, []);

  // No track yet: hidden from visitors, shown disabled in `next dev`.
  const missing = !HOLIDAY_AUDIO_SRC;
  if (missing && process.env.NODE_ENV === "production") return null;

  const toggle = () => {
    if (!HOLIDAY_AUDIO_SRC) return;

    let audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
      return;
    }
    if (!audio) {
      audio = new Audio(HOLIDAY_AUDIO_SRC);
      audio.loop = true;
      // background level (iOS ignores this and uses the device volume)
      audio.volume = 0.18;
      audio.onplay = () => setPlaying(true);
      audio.onpause = () => setPlaying(false);
      audioRef.current = audio;
    }
    // one soundtrack at a time: inline videos pause as the music starts
    window.dispatchEvent(new Event(PAUSE_VIDEOS_EVENT));
    const track = audio;
    track.play().catch((error: DOMException) => {
      if (error.name === "AbortError") return; // paused before it started
      // discard the broken element, so the next press tries afresh
      track.onplay = track.onpause = null;
      track.pause();
      audioRef.current = null;
      setPlaying(false);
      notify(false, t.holiday.musicError);
    });
  };

  return (
    <button
      type="button"
      className={`${css.button} ${css.music}`}
      onClick={toggle}
      aria-pressed={playing}
      aria-disabled={missing || undefined}
      aria-label={t.holiday.music}
      title={
        missing
          ? "Audio file not added yet (HOLIDAY_AUDIO_SRC)"
          : t.holiday.music
      }
    >
      <Gramophone />
    </button>
  );
};

export default MusicToggle;
