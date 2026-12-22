import React from 'react';
import { RotateCcw } from 'lucide-react';

interface FloatingNavProps {
  onReplayIntro: () => void;
  onOpenJourney: () => void;
  onOpenAppusJourney: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({
  onReplayIntro,
  onOpenJourney,
  onOpenAppusJourney,
}) => {
  const scrollToHero = () => {
    document
      .getElementById('heart-hero')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-30 flex justify-center px-3 sm:top-6 sm:px-6">
      <nav
        aria-label="Primary Floating Navigation"
        className="dynamic-island animate-float-a pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full px-2.5 py-2 sm:flex-nowrap sm:gap-2 sm:px-4 sm:py-2.5"
      >
        <button
          type="button"
          onClick={scrollToHero}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-white uppercase transition-colors duration-200 hover:bg-[#287BFF]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF] sm:px-3 sm:text-[11px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#287BFF] shadow-[0_0_10px_#287BFF]" />
          <span>APPU</span>
        </button>

        <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenAppusJourney}
          className="cursor-pointer whitespace-nowrap rounded-full border border-[#287BFF]/40 bg-[#102344]/60 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-white uppercase shadow-[0_0_18px_rgba(40,123,255,0.2)] transition-all duration-200 hover:border-[#75B7FF]/75 hover:bg-[#287BFF]/25 hover:shadow-[0_0_24px_rgba(40,123,255,0.4)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF] sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em]"
        >
          APPU&apos;S JOURNEY
        </button>

        <button
          type="button"
          onClick={onOpenJourney}
          className="cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#A9B8CE] uppercase transition-all duration-200 hover:bg-white/5 hover:text-white active:scale-95 sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em]"
        >
          LOVE JOURNEY
        </button>

        <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />

        <button
          type="button"
          onClick={onReplayIntro}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#75B7FF]/25 bg-[#287BFF]/12 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.15em] text-[#75B7FF] uppercase transition-all duration-200 hover:border-[#75B7FF]/55 hover:bg-[#287BFF]/25 hover:text-white active:scale-95 sm:px-3.5 sm:text-[11px]"
        >
          <RotateCcw className="h-3 w-3 shrink-0" />
          <span className="hidden sm:inline">REPLAY INTRO</span>
          <span className="sm:hidden">REPLAY</span>
        </button>
      </nav>
    </header>
  );
};
