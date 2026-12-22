import React from 'react';
import { ChevronDown, Heart } from 'lucide-react';

export const HeartHero: React.FC = () => {
  const scrollToJourney = () => {
    document
      .getElementById('love-journey')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="heart-hero"
      aria-label="Welcome to my heart"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 pb-16 pt-28 sm:px-8"
    >
      {/* Subtle floating decorative heart accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Heart
          aria-hidden="true"
          className="animate-float-a absolute left-[12%] top-[24%] h-4 w-4 text-[#75B7FF]/25"
        />
        <Heart
          aria-hidden="true"
          className="animate-float-b absolute right-[14%] top-[30%] h-5 w-5 text-[#287BFF]/25"
        />
        <Heart
          aria-hidden="true"
          className="animate-float-c absolute bottom-[22%] left-[20%] h-3.5 w-3.5 text-[#75B7FF]/20"
        />
      </div>

      {/* Main Dynamic-Island inspired floating glass window */}
      <div className="animate-cinematic-in navy-glass-window relative z-10 w-full max-w-3xl overflow-hidden rounded-[2rem] px-7 py-16 text-center sm:px-14 sm:py-24">
        {/* Top subtle blue light hairline */}
        <div
          className="pointer-events-none absolute inset-x-16 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.55), transparent)',
          }}
        />

        {/* Animated heart pill */}
        <div className="mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#75B7FF]/20 bg-[#050914]/60 px-4 py-1.5">
          <Heart className="animate-heart-pulse h-3.5 w-3.5 fill-[#287BFF] text-[#75B7FF]" />
          <span className="text-[10px] font-medium tracking-[0.3em] text-[#75B7FF] uppercase">
            For Appu
          </span>
        </div>

        <h1 className="font-serif text-4xl font-normal leading-[1.12] tracking-[0.05em] text-white sm:text-6xl md:text-7xl">
          WELCOME TO MY HEART <span aria-hidden="true">🖤</span>
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base font-light leading-relaxed tracking-wide text-[#A9B8CE] sm:text-lg">
          &ldquo;Every little moment has a story. This one is yours.&rdquo;
        </p>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={scrollToJourney}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#75B7FF]/25 bg-[#0B1730]/70 px-6 py-3 text-[11px] font-medium tracking-[0.24em] text-[#A9B8CE] uppercase transition-all duration-300 hover:border-[#75B7FF]/60 hover:bg-[#287BFF]/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#75B7FF] transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
