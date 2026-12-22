import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MEMORIES } from '../../config/memories';
import { MemoryImage } from './MemoryImage';

interface PhotoViewerModalProps {
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const PhotoViewerModal: React.FC<PhotoViewerModalProps> = ({
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = activeIndex !== null;
  const total = MEMORIES.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, isOpen, onClose, onNavigate, total]);

  if (!isOpen || activeIndex === null) return null;

  const memory = MEMORIES[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${memory.label} viewer`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/85 p-4 backdrop-blur-2xl sm:p-8"
      onClick={onClose}
    >
      {/* Top bar inside viewer */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dynamic-island pointer-events-auto rounded-full px-4 py-1.5">
          <span className="font-mono text-xs tracking-[0.2em] text-[#75B7FF]">
            {memory.label}
          </span>
          <span className="ml-3 text-[11px] tracking-[0.18em] text-[#A9B8CE]">
            {String(activeIndex + 1).padStart(2, '0')} / {total}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="glass-button pointer-events-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white hover:border-[#75B7FF]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Previous button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(prevIndex);
        }}
        aria-label="Previous photograph"
        className="glass-button fixed left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white sm:left-7 sm:h-12 sm:w-12"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Large cinematic image container */}
      <div
        key={memory.id}
        onClick={(e) => e.stopPropagation()}
        className="animate-viewer-zoom navy-glass-window relative flex max-h-[84vh] max-w-[90vw] flex-col items-center overflow-hidden rounded-3xl p-2.5 sm:p-4"
      >
        <MemoryImage
          memory={memory}
          lazy={false}
          className="max-h-[76vh] w-auto max-w-[84vw] rounded-2xl object-contain"
        />
      </div>

      {/* Next button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(nextIndex);
        }}
        aria-label="Next photograph"
        className="glass-button fixed right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white sm:right-7 sm:h-12 sm:w-12"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
};
