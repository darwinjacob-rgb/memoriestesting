import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { MEMORIES, type MemoryItem } from '../../config/memories';
import { MemoryImage } from './MemoryImage';

interface HorizontalGalleryProps {
  onSelectPhoto: (index: number) => void;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}

const FLOAT_CLASSES = [
  'animate-float-a',
  'animate-float-b',
  'animate-float-c',
] as const;

export const HorizontalGallery: React.FC<HorizontalGalleryProps> = ({
  onSelectPhoto,
  scrollContainerRef,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    dragStateRef.current = {
      active: true,
      startX: e.pageX - container.offsetLeft,
      scrollLeft: container.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.35;
    if (Math.abs(walk) > 6) {
      dragStateRef.current.moved = true;
    }
    container.scrollLeft = dragStateRef.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleCardClick = (index: number) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    onSelectPhoto(index);
  };

  const scrollByAmount = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const offset = direction === 'left' ? -380 : 380;
    container.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="memories-gallery"
      aria-label="Horizontal Floating Photo Gallery"
      className="relative w-full py-12 sm:py-16"
    >
      {/* Section Header */}
      <div className="mx-auto mb-10 flex max-w-6xl items-end justify-between px-6 md:px-12">
        <div>
          <p className="text-[10px] font-medium tracking-[0.32em] text-[#75B7FF] uppercase">
            Floating Archive
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-wide text-white sm:text-4xl">
            Moments in Motion
          </h2>
        </div>

        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label="Scroll gallery left"
            className="glass-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#A9B8CE] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label="Scroll gallery right"
            className="glass-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#A9B8CE] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Drag & Swipe Track */}
      <div
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`no-scrollbar flex snap-x snap-mandatory items-center gap-6 overflow-x-auto px-6 pb-10 pt-4 sm:gap-9 md:px-16 ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        {MEMORIES.map((memory: MemoryItem, index: number) => {
          const floatClass = FLOAT_CLASSES[index % FLOAT_CLASSES.length];
          return (
            <button
              key={memory.id}
              type="button"
              onClick={() => handleCardClick(index)}
              aria-label={`Open ${memory.label} in photo viewer`}
              className={`group navy-glass-window relative shrink-0 snap-center cursor-pointer overflow-hidden rounded-[1.75rem] p-3 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-[#75B7FF]/45 hover:shadow-[0_24px_70px_rgba(40,123,255,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF] sm:p-4 ${floatClass}`}
            >
              {/* Subtle blue reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#287BFF]/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-50"
              />

              <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#050914]/80">
                <MemoryImage
                  memory={memory}
                  lazy
                  className="h-[260px] w-auto max-w-[78vw] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[340px] sm:max-w-[460px]"
                />

                {/* Hover expand badge */}
                <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#75B7FF]/35 bg-[#050914]/75 text-[#75B7FF] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between px-1.5">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#75B7FF]">
                  {memory.label}
                </span>
                <span className="text-[10px] tracking-[0.2em] text-[#A9B8CE]/70 uppercase">
                  {String(index + 1).padStart(2, '0')} / {MEMORIES.length}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
