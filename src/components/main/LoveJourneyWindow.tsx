import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';

interface LoveJourneyWindowProps {
  journeyStarted: boolean;
  onEnterJourney: () => void;
}

export const LoveJourneyWindow: React.FC<LoveJourneyWindowProps> = ({
  journeyStarted,
  onEnterJourney,
}) => {
  const [isExpanding, setIsExpanding] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleEnter = () => {
    if (isExpanding) return;
    setIsExpanding(true);
    onEnterJourney();

    timerRef.current = window.setTimeout(() => {
      setIsExpanding(false);
      document
        .getElementById('first-date')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 620);
  };

  return (
    <section
      id="love-journey"
      aria-label="Our Love Journey"
      className="relative flex min-h-[82vh] w-full items-center justify-center px-5 py-24 sm:px-8"
    >
      {/* Background blur veil during cinematic zoom transition */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-30 bg-[#050914]/65 backdrop-blur-xl transition-opacity duration-500 ${
          isExpanding ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        className={`navy-glass-window relative z-30 w-full max-w-2xl overflow-hidden rounded-[2rem] px-8 py-14 text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-14 sm:py-20 ${
          isExpanding
            ? 'scale-[1.06] border-[#75B7FF]/55 shadow-[0_0_90px_rgba(40,123,255,0.35)]'
            : 'scale-100'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-x-14 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.5), transparent)',
          }}
        />

        {/* Animated heart emblem */}
        <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#75B7FF]/25 bg-[#102344]/65 shadow-[0_0_30px_rgba(40,123,255,0.22)]">
          <Heart className="animate-heart-pulse h-6 w-6 fill-[#287BFF]/40 text-[#75B7FF]" />
        </div>

        <p className="mb-3 text-[10px] font-medium tracking-[0.32em] text-[#75B7FF] uppercase">
          Chapter I
        </p>

        <h2 className="font-serif text-3xl font-normal tracking-[0.08em] text-white uppercase sm:text-5xl">
          OUR LOVE JOURNEY
        </h2>

        <p className="mx-auto mt-5 max-w-md text-base font-light leading-relaxed tracking-wide text-[#A9B8CE]">
          &ldquo;A collection of moments that make our story special.&rdquo;
        </p>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={handleEnter}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#75B7FF]/45 bg-[#287BFF]/20 px-8 py-4 text-xs font-medium tracking-[0.22em] text-white uppercase shadow-[0_0_32px_rgba(40,123,255,0.26)] transition-all duration-300 hover:border-[#75B7FF]/80 hover:bg-[#287BFF]/32 hover:shadow-[0_0_46px_rgba(40,123,255,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <span>
              {journeyStarted ? 'CONTINUE OUR JOURNEY' : 'ENTER OUR JOURNEY'}
            </span>
            <ArrowRight className="h-4 w-4 text-[#75B7FF] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
