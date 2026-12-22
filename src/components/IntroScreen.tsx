import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SkipForward } from 'lucide-react';

interface IntroScreenProps {
  onComplete: () => void;
}

const INTRO_DURATION_SECONDS = 20;
const VIDEO_PATH = '/videos/appu-memories-web.mp4';

function formatCountdown(seconds: number): string {
  const clamped = Math.max(0, seconds);
  return `00:${String(clamped).padStart(2, '0')}`;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onComplete }) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(INTRO_DURATION_SECONDS);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const hasTransitionedRef = useRef<boolean>(false);

  const clearAllTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  }, []);

  const stopVideoPlayback = useCallback(() => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  }, []);

  const triggerTransition = useCallback(
    (immediate = false) => {
      if (hasTransitionedRef.current) return;
      hasTransitionedRef.current = true;

      clearAllTimers();
      stopVideoPlayback();
      setIsExiting(true);

      const delay = immediate ? 380 : 520;
      exitTimerRef.current = window.setTimeout(() => {
        onComplete();
      }, delay);
    },
    [clearAllTimers, onComplete, stopVideoPlayback]
  );

  const attemptPlay = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl || hasTransitionedRef.current) return;

    // Ensure muted properties are set on the DOM node for strict browser autoplay policies
    videoEl.defaultMuted = true;
    videoEl.muted = true;

    if (videoEl.paused) {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be blocked or aborted during StrictMode remount;
          // canplay / user interaction or fallback keeps the intro running cleanly
        });
      }
    }
  }, []);

  // Attempt continuous video playback on mount when ready
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    attemptPlay();
  }, [attemptPlay]);

  // Accurate 1-second countdown from 00:20 -> 00:00
  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          // Schedule natural transition after 00:00 is displayed briefly
          if (!hasTransitionedRef.current) {
            exitTimerRef.current = window.setTimeout(() => {
              triggerTransition(false);
            }, 350);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearAllTimers();
      stopVideoPlayback();
    };
  }, [clearAllTimers, stopVideoPlayback, triggerTransition]);

  const handleSkipIntro = () => {
    triggerTransition(true);
  };

  return (
    <section
      aria-label="Cinematic Intro"
      className={`fixed inset-0 z-20 flex h-screen w-screen flex-col justify-between overflow-hidden bg-[#050914] transition-opacity duration-500 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Background video or premium fallback */}
      <div className="absolute inset-0 overflow-hidden">
        {!videoError ? (
          <video
            ref={videoRef}
            src={VIDEO_PATH}
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            onLoadedMetadata={attemptPlay}
            onCanPlay={attemptPlay}
            onError={() => setVideoError(true)}
            className="animate-slow-zoom h-full w-full object-cover"
          />
        ) : (
          <div
            aria-label="Fallback cinematic background"
            className="animate-slow-zoom h-full w-full"
            style={{
              background:
                'radial-gradient(ellipse 75% 65% at 50% 45%, #102344 0%, #0A1426 45%, #050914 100%)',
            }}
          />
        )}

        {/* Dark navy & black cinematic overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 9, 20, 0.74) 0%, rgba(10, 20, 38, 0.45) 48%, rgba(5, 9, 20, 0.88) 100%)',
          }}
        />

        {/* Subtle blue radial lighting */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(40, 123, 255, 0.24) 0%, transparent 62%)',
          }}
        />

        {/* Subtle film grain */}
        <div className="film-grain absolute inset-0 opacity-75" />
      </div>

      {/* Top bar: subtle title mark + Skip Intro button */}
      <header className="relative z-10 flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
        <div className="animate-cinematic-in flex items-center gap-2.5 text-[11px] font-medium tracking-[0.28em] text-[#A9B8CE]/80 uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#287BFF] shadow-[0_0_10px_#287BFF]" />
          <span>Memory Reel</span>
        </div>

        <button
          type="button"
          onClick={handleSkipIntro}
          aria-label="Skip Intro"
          className="glass-button group animate-cinematic-in inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.22em] text-[#FFFFFF]/90 uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
        >
          <span>Skip Intro</span>
          <SkipForward className="h-3.5 w-3.5 text-[#75B7FF] transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </header>

      {/* Center editorial title */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <p className="animate-cinematic-in mb-4 text-[11px] font-medium tracking-[0.35em] text-[#75B7FF]/90 uppercase">
          Dedicated to Appu
        </p>
        <h1 className="animate-cinematic-in font-serif text-4xl font-normal tracking-[0.06em] text-white sm:text-5xl md:text-6xl">
          A Quiet Beginning
        </h1>
        <p className="animate-cinematic-in mt-4 max-w-md text-sm font-light tracking-wide text-[#A9B8CE] sm:text-base">
          Twenty seconds of stillness before your world unfolds.
        </p>
      </div>

      {/* Bottom bar: countdown & optional missing-video diagnostic */}
      <footer className="relative z-10 flex flex-col items-center justify-between gap-3 px-6 pb-8 sm:flex-row md:px-10 md:pb-10">
        <div className="min-h-[20px]">
          {videoError && (
            <p
              role="status"
              className="rounded-full border border-[#75B7FF]/20 bg-[#0A1426]/75 px-3.5 py-1 text-[11px] tracking-wide text-[#A9B8CE]"
            >
              Video file not found at{' '}
              <code className="font-mono text-[#75B7FF]">{VIDEO_PATH}</code> —
              displaying cinematic fallback
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-medium tracking-[0.28em] text-[#A9B8CE]/75 uppercase">
            Entering in
          </span>
          <span
            aria-live="polite"
            data-testid="intro-countdown"
            className="font-mono text-lg font-medium tracking-[0.16em] text-white tabular-nums"
          >
            {formatCountdown(secondsLeft)}
          </span>
        </div>
      </footer>
    </section>
  );
};
