import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { APPUS_JOURNEY_IMAGES } from '../../../config/appusJourney';
import { MemoryImage } from '../MemoryImage';

interface AppusJourneyPopupProps {
  onClose: () => void;
}

export const AppusJourneyPopup: React.FC<AppusJourneyPopupProps> = ({
  onClose,
}) => {
  const [visibleIds, setVisibleIds] = useState<Set<number>>(
    () => new Set([0])
  );
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idAttr = entry.target.getAttribute('data-journey-id');
            if (idAttr !== null) {
              const id = Number(idAttr);
              setVisibleIds((prev) => {
                if (prev.has(id)) return prev;
                const next = new Set(prev);
                next.add(id);
                return next;
              });
            }
          }
        });
      },
      {
        root: rootEl,
        threshold: 0.18,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    frameRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Appu's Journey"
      onClick={onClose}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#000000]/80 p-3 backdrop-blur-2xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-viewer-zoom navy-glass-window relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem]"
      >
        {/* Top subtle blue hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-16 top-0 z-20 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.6), transparent)',
          }}
        />

        {/* Sticky top header with close button */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#050914]/75 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#75B7FF]" />
            <span className="font-mono text-[10px] font-medium tracking-[0.26em] text-[#75B7FF] uppercase sm:text-[11px]">
              APPU&apos;S JOURNEY
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Appu's Journey popup"
            className="glass-button flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#A9B8CE] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable vertical photo flow */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto overflow-x-hidden px-5 pb-16 pt-10 sm:px-10 sm:pt-14"
        >
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            <h2 className="font-serif text-3xl font-normal tracking-[0.08em] text-white uppercase sm:text-5xl">
              FROM{' '}
              <span className="text-[#75B7FF] drop-shadow-[0_0_18px_rgba(40,123,255,0.45)]">
                DEC 22
              </span>{' '}
              OF 2026
            </h2>
            <div
              aria-hidden="true"
              className="mx-auto mt-6 h-px w-24"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.55), transparent)',
              }}
            />
          </div>

          <div className="mx-auto flex max-w-2xl flex-col items-center space-y-12 sm:space-y-16">
            {APPUS_JOURNEY_IMAGES.map((item, index) => {
              const isVisible = visibleIds.has(item.id);
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    frameRefs.current[index] = el;
                  }}
                  data-journey-id={item.id}
                  className={`relative w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isVisible
                      ? 'translate-y-0 scale-100 opacity-100'
                      : 'translate-y-10 scale-[0.95] opacity-0'
                  }`}
                >
                  {/* Subtle blue ambient glow behind each photo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-[2.25rem] opacity-35 blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(40, 123, 255, 0.28) 0%, transparent 72%)',
                    }}
                  />

                  <div className="navy-glass-window relative overflow-hidden rounded-[1.75rem] p-3 sm:p-4">
                    <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-[#050914]/80">
                      <MemoryImage
                        memory={item}
                        lazy={index > 1}
                        className="max-h-[72vh] w-auto max-w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
