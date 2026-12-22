import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AmbientBackdrop } from './AmbientBackdrop';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LOADING_DURATION_MS = 10000;

const LOADING_MESSAGES = [
  'Collecting beautiful memories...',
  'Preparing something special...',
  'Almost there, Appu...',
  'Your surprise is ready!',
] as const;

interface ParticleSpec {
  id: number;
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState<number>(0);
  const hasCompletedRef = useRef<boolean>(false);

  const particles = useMemo<ParticleSpec[]>(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${6 + ((i * 19) % 88)}%`,
      bottom: `${8 + ((i * 23) % 55)}%`,
      size: 2 + (i % 3),
      duration: `${5.5 + (i % 5) * 1.1}s`,
      delay: `${(i % 6) * 0.65}s`,
      driftX: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 8)}px`,
    }));
  }, []);

  useEffect(() => {
    const startTime = performance.now();
    let rafId = 0;
    let finishTimer: number | null = null;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / LOADING_DURATION_MS);
      const pct = Math.round(ratio * 100);
      setProgress(pct);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!hasCompletedRef.current) {
        hasCompletedRef.current = true;
        finishTimer = window.setTimeout(() => {
          onComplete();
        }, 450);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (finishTimer !== null) {
        window.clearTimeout(finishTimer);
      }
    };
  }, [onComplete]);

  const messageIndex =
    progress >= 92 ? 3 : progress >= 60 ? 2 : progress >= 28 ? 1 : 0;

  return (
    <section
      aria-label="Preparing Surprise"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-16"
    >
      <AmbientBackdrop intensity="elevated" />

      {/* Floating particles */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="animate-float-particle absolute rounded-full bg-[#75B7FF]/75 shadow-[0_0_12px_rgba(40,123,255,0.65)]"
            style={
              {
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--duration': p.duration,
                '--delay': p.delay,
                '--drift-x': p.driftX,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="animate-cinematic-in relative z-20 mx-auto w-full max-w-xl">
        <div className="glass-panel rounded-3xl px-8 py-14 text-center sm:px-14 sm:py-16">
          {/* Blue glowing orbital spinner */}
          <div className="relative mx-auto mb-10 flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-[#75B7FF]/15" />
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#287BFF] border-r-[#75B7FF]/60 shadow-[0_0_28px_rgba(40,123,255,0.4)]" />
            <span
              data-testid="loading-percentage"
              className="font-mono text-sm font-medium tracking-wider text-white tabular-nums"
            >
              {progress}%
            </span>
          </div>

          <p
            key={messageIndex}
            aria-live="polite"
            className="animate-cinematic-in font-serif text-2xl font-normal tracking-wide text-white sm:text-3xl"
          >
            {LOADING_MESSAGES[messageIndex]}
          </p>

          {/* Animated progress bar */}
          <div className="mt-9">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#102344]/90">
              <div
                className="h-full rounded-full transition-[width] duration-150 ease-out"
                style={{
                  width: `${progress}%`,
                  background:
                    'linear-gradient(90deg, #287BFF 0%, #75B7FF 100%)',
                  boxShadow: '0 0 18px rgba(40, 123, 255, 0.75)',
                }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-medium tracking-[0.22em] text-[#A9B8CE]/75 uppercase">
              <span>Curating</span>
              <span className="font-mono tabular-nums">{progress}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
