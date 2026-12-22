import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { MEMORY_VERIFICATION_CODE } from '../../../config/secret';
import { PopupShell } from './PopupShell';

interface VerificationPopupProps {
  onVerified: () => void;
  onBack: () => void;
  onClose: () => void;
}

const VERIFICATION_DURATION_MS = 4200;

export const VerificationPopup: React.FC<VerificationPopupProps> = ({
  onVerified,
  onBack,
  onClose,
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const hasCompletedRef = useRef<boolean>(false);

  const codeDigits = useMemo(
    () => MEMORY_VERIFICATION_CODE.slice(0, 4).split(''),
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${10 + ((i * 17) % 80)}%`,
        bottom: `${10 + ((i * 19) % 50)}%`,
        size: 2 + (i % 3),
        duration: `${4 + (i % 4) * 0.9}s`,
        delay: `${(i % 5) * 0.35}s`,
        driftX: `${(i % 2 === 0 ? 1 : -1) * (8 + (i % 3) * 6)}px`,
      })),
    []
  );

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;
    let unlockTimer: number | null = null;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / VERIFICATION_DURATION_MS);
      const pct = Math.round(ratio * 100);
      setProgress(pct);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!hasCompletedRef.current) {
        hasCompletedRef.current = true;
        setUnlocked(true);
        unlockTimer = window.setTimeout(() => {
          onVerified();
        }, 1000);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (unlockTimer !== null) {
        window.clearTimeout(unlockTimer);
      }
    };
  }, [onVerified]);

  const revealedCount =
    progress >= 88
      ? 4
      : progress >= 66
        ? 3
        : progress >= 42
          ? 2
          : progress >= 18
            ? 1
            : 0;

  return (
    <PopupShell stepLabel="Step 03 of 03" onBack={onBack} onClose={onClose}>
      <div className="relative overflow-hidden text-center">
        {/* Subtle animated particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {particles.map((p) => (
            <span
              key={p.id}
              className="animate-float-particle absolute rounded-full bg-[#75B7FF]/70 shadow-[0_0_10px_rgba(40,123,255,0.65)]"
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

        {/* Rotating blue rings */}
        <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#287BFF] border-r-[#75B7FF]/50 shadow-[0_0_24px_rgba(40,123,255,0.35)]" />
          <div
            className="absolute inset-2 animate-spin rounded-full border border-transparent border-b-[#75B7FF]/70 border-l-[#287BFF]/40"
            style={{ animationDirection: 'reverse', animationDuration: '2.2s' }}
          />
          {unlocked ? (
            <Unlock className="h-6 w-6 text-[#75B7FF] transition-transform duration-300 scale-110" />
          ) : (
            <Lock className="h-5 w-5 text-[#75B7FF]" />
          )}
        </div>

        <h2 className="font-serif text-2xl font-normal tracking-[0.06em] text-white uppercase sm:text-3xl">
          VERIFYING YOUR MEMORIES...
        </h2>

        <p className="mt-3 text-sm font-light tracking-wide text-[#A9B8CE]">
          {unlocked
            ? 'Memories unlocked. Opening your private gallery...'
            : 'Aligning moments and unlocking your timeline...'}
        </p>

        {/* Four glowing glass verification boxes */}
        <div className="mt-8 flex items-center justify-center gap-3.5 sm:gap-4">
          {codeDigits.map((digit, index) => {
            const isActive = index < revealedCount;
            return (
              <div
                key={index}
                className={`flex h-16 w-13 items-center justify-center rounded-2xl border font-mono text-2xl font-medium transition-all duration-400 sm:h-18 sm:w-15 ${
                  unlocked
                    ? 'border-[#287BFF] bg-[#287BFF]/25 text-white shadow-[0_0_32px_rgba(40,123,255,0.55)]'
                    : isActive
                      ? 'border-[#75B7FF]/65 bg-[#102344]/85 text-white shadow-[0_0_24px_rgba(40,123,255,0.38)]'
                      : 'border-[#75B7FF]/20 bg-[#050914]/70 text-[#A9B8CE]/30'
                }`}
              >
                {isActive ? digit : '•'}
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mx-auto mt-8 max-w-sm">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#102344]">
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
          <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#A9B8CE]/80">
            <span>{unlocked ? 'VERIFIED' : 'CHECKING'}</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </PopupShell>
  );
};
