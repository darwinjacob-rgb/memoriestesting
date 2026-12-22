import React, { useEffect } from 'react';
import { ArrowLeft, Heart, X } from 'lucide-react';
import { HorizontalGallery } from '../HorizontalGallery';
import { VerticalTimeline } from '../VerticalTimeline';

interface MemoriesWindowProps {
  onSelectPhoto: (index: number) => void;
  galleryScrollRef: React.RefObject<HTMLDivElement | null>;
  onBack: () => void;
  onClose: () => void;
}

export const MemoriesWindow: React.FC<MemoriesWindowProps> = ({
  onSelectPhoto,
  galleryScrollRef,
  onBack,
  onClose,
}) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Our Beautiful Memories"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#000000]/80 p-3 backdrop-blur-2xl sm:p-6"
    >
      <div className="animate-viewer-zoom navy-glass-window relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[2rem]">
        {/* Top subtle blue hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-16 top-0 z-20 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.55), transparent)',
          }}
        />

        {/* Sticky header inside the final memory window */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#050914]/75 px-5 py-4 backdrop-blur-xl sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="glass-button inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#A9B8CE] uppercase hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#75B7FF]" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2 text-center">
            <Heart className="animate-heart-pulse hidden h-3.5 w-3.5 fill-[#287BFF] text-[#75B7FF] sm:inline-block" />
            <span className="font-mono text-[10px] font-medium tracking-[0.26em] text-[#75B7FF] uppercase sm:text-[11px]">
              Unlocked Chapter
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close memories window"
            className="glass-button flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#A9B8CE] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body containing Heading + Horizontal Gallery + Vertical Timeline */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="px-6 pb-4 pt-12 text-center sm:px-10 sm:pt-16">
            <p className="text-[11px] font-medium tracking-[0.34em] text-[#75B7FF] uppercase">
              January 03 &amp; Beyond
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-[0.06em] text-white sm:text-5xl md:text-6xl">
              OUR BEAUTIFUL MEMORIES <span aria-hidden="true">🖤</span>
            </h2>
          </div>

          <HorizontalGallery
            onSelectPhoto={onSelectPhoto}
            scrollContainerRef={galleryScrollRef}
          />

          <VerticalTimeline onSelectPhoto={onSelectPhoto} />
        </div>
      </div>
    </div>
  );
};
