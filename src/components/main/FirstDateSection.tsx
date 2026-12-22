import React from 'react';
import { ArrowDown } from 'lucide-react';

export const FirstDateSection: React.FC = () => {
  const scrollToGallery = () => {
    document
      .getElementById('memories-gallery')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="first-date"
      aria-label="First Date — January 03"
      className="relative flex flex-col items-center px-5 pb-12 pt-16 sm:px-8"
    >
      {/* Top glowing timeline connector */}
      <div
        aria-hidden="true"
        className="mb-10 h-20 w-px"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, #287BFF 60%, #75B7FF 100%)',
          boxShadow: '0 0 16px rgba(40, 123, 255, 0.5)',
        }}
      />

      <div className="animate-cinematic-in navy-glass-window relative w-full max-w-3xl overflow-hidden rounded-[2rem] px-7 py-16 text-center sm:px-14 sm:py-20">
        <div
          className="pointer-events-none absolute inset-x-16 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.5), transparent)',
          }}
        />

        <p className="text-[11px] font-medium tracking-[0.34em] text-[#75B7FF] uppercase">
          DO YOU REMEMBER, APPU?
        </p>

        <h2 className="mt-6 font-serif text-5xl font-normal tracking-[0.1em] text-white sm:text-7xl md:text-8xl">
          JANUARY 03
        </h2>

        <p className="mx-auto mt-6 max-w-md text-base font-light leading-relaxed tracking-wide text-[#A9B8CE] sm:text-lg">
          &ldquo;Our first date. A memory worth keeping forever.&rdquo;
        </p>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={scrollToGallery}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#75B7FF]/30 bg-[#102344]/60 px-6 py-3 text-[11px] font-medium tracking-[0.22em] text-[#A9B8CE] uppercase transition-all duration-300 hover:border-[#75B7FF]/65 hover:bg-[#287BFF]/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <span>View Memory Frames</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#75B7FF] transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Animated timeline line transitioning into the photo gallery */}
      <div className="mt-10 flex flex-col items-center" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#75B7FF] shadow-[0_0_16px_#287BFF]" />
        <div
          className="h-24 w-px animate-pulse"
          style={{
            background:
              'linear-gradient(180deg, #75B7FF 0%, #287BFF 55%, transparent 100%)',
            boxShadow: '0 0 18px rgba(40, 123, 255, 0.55)',
          }}
        />
      </div>
    </section>
  );
};
