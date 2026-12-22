import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AmbientBackdrop } from './AmbientBackdrop';

interface HeroScreenProps {
  onBegin: () => void;
}

export const HeroScreen: React.FC<HeroScreenProps> = ({ onBegin }) => {
  return (
    <section
      aria-label="Cinematic Hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-16"
    >
      <AmbientBackdrop intensity="elevated" />

      <div className="animate-cinematic-in relative z-10 mx-auto w-full max-w-2xl">
        <div className="glass-panel relative overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-14 sm:py-20">
          {/* Subtle top edge highlight */}
          <div
            className="pointer-events-none absolute inset-x-12 top-0 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(117, 183, 255, 0.45) 50%, transparent 100%)',
            }}
          />

          <p className="mb-6 text-[11px] font-medium tracking-[0.34em] text-[#75B7FF] uppercase">
            Private Invitation
          </p>

          <h1 className="font-serif text-4xl font-medium tracking-[0.04em] text-white sm:text-6xl">
            HEY APPU! <span aria-hidden="true">🖤</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-base font-light leading-relaxed tracking-[0.18em] text-[#A9B8CE] sm:text-lg">
            ELLAM UNAKAGA <span aria-hidden="true">❤️</span>
          </p>

          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={onBegin}
              className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#75B7FF]/40 bg-[#287BFF]/18 px-9 py-4 text-xs font-medium tracking-[0.26em] text-white uppercase shadow-[0_0_32px_rgba(40,123,255,0.22)] transition-all duration-300 hover:border-[#75B7FF]/75 hover:bg-[#287BFF]/30 hover:shadow-[0_0_44px_rgba(40,123,255,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
            >
              <span>LET&apos;S BEGIN</span>
              <ArrowRight className="h-4 w-4 text-[#75B7FF] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
