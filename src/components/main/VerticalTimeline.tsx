import React, { useEffect, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { MEMORIES, type MemoryItem } from '../../config/memories';
import { MemoryImage } from './MemoryImage';

interface VerticalTimelineProps {
  onSelectPhoto: (index: number) => void;
}

interface EditableMeta {
  caption: string;
  date: string;
}

export const VerticalTimeline: React.FC<VerticalTimelineProps> = ({
  onSelectPhoto,
}) => {
  const [visibleIds, setVisibleIds] = useState<Set<number>>(() => new Set());
  const [metaById, setMetaById] = useState<Record<number, EditableMeta>>({});
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idAttr = entry.target.getAttribute('data-memory-id');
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
      { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const updateMeta = (
    id: number,
    field: keyof EditableMeta,
    value: string
  ) => {
    setMetaById((prev) => ({
      ...prev,
      [id]: {
        caption: prev[id]?.caption ?? '',
        date: prev[id]?.date ?? '',
        [field]: value,
      },
    }));
  };

  return (
    <section
      id="memory-timeline"
      aria-label="Vertical Memory Timeline"
      className="relative mx-auto max-w-6xl px-5 pb-32 pt-16 sm:px-8 md:px-12"
    >
      {/* Header */}
      <div className="mb-16 text-center md:mb-24">
        <p className="text-[10px] font-medium tracking-[0.32em] text-[#75B7FF] uppercase">
          Chapter Timeline
        </p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-wide text-white sm:text-5xl">
          Every Frame Along the Way
        </h2>
      </div>

      {/* Timeline container */}
      <div className="relative">
        {/* Glowing vertical blue spine: left on mobile, center on desktop */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-4 top-0 w-px md:left-1/2 md:-translate-x-1/2"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, #287BFF 8%, #75B7FF 50%, #287BFF 92%, transparent 100%)',
            boxShadow: '0 0 18px rgba(40, 123, 255, 0.55)',
          }}
        />

        <div className="space-y-14 md:space-y-20">
          {MEMORIES.map((memory: MemoryItem, index: number) => {
            const isLeftDesktop = index % 2 === 0;
            const isVisible = visibleIds.has(memory.id);
            const meta = metaById[memory.id] ?? {
              caption: memory.caption ?? '',
              date: memory.date ?? '',
            };

            return (
              <div
                key={memory.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                data-memory-id={memory.id}
                className={`relative flex items-center pl-12 md:pl-0 ${
                  isLeftDesktop ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-4 top-10 h-3 w-3 -translate-x-1/2 rounded-full border border-[#75B7FF] transition-all duration-700 md:left-1/2 ${
                    isVisible
                      ? 'scale-100 bg-[#287BFF] shadow-[0_0_18px_#287BFF]'
                      : 'scale-75 bg-[#050914]'
                  }`}
                />

                {/* Milestone floating glass panel */}
                <article
                  className={`navy-glass-window w-full rounded-[1.75rem] p-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-5 md:w-[44%] ${
                    isVisible
                      ? 'translate-x-0 translate-y-0 opacity-100'
                      : isLeftDesktop
                        ? 'translate-y-6 opacity-0 md:-translate-x-8'
                        : 'translate-y-6 opacity-0 md:translate-x-8'
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#75B7FF]">
                      {memory.label}
                    </span>

                    <input
                      type="text"
                      value={meta.date}
                      onChange={(e) =>
                        updateMeta(memory.id, 'date', e.target.value)
                      }
                      placeholder="Optional date"
                      aria-label={`Optional date for ${memory.label}`}
                      className="w-32 bg-transparent text-right font-mono text-[11px] tracking-wider text-[#A9B8CE] placeholder-[#A9B8CE]/35 outline-none focus:text-white"
                    />
                  </div>

                  {/* Clickable photograph */}
                  <button
                    type="button"
                    onClick={() => onSelectPhoto(index)}
                    aria-label={`View ${memory.label} in full screen`}
                    className="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-[#050914]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
                  >
                    <MemoryImage
                      memory={memory}
                      lazy
                      className="max-h-[380px] w-auto max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#75B7FF]/35 bg-[#050914]/75 text-[#75B7FF] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  {/* Optional editable caption */}
                  <div className="mt-3 px-1">
                    <input
                      type="text"
                      value={meta.caption}
                      onChange={(e) =>
                        updateMeta(memory.id, 'caption', e.target.value)
                      }
                      placeholder="Add an optional caption..."
                      aria-label={`Optional caption for ${memory.label}`}
                      className="w-full bg-transparent text-sm font-light tracking-wide text-[#A9B8CE] placeholder-[#A9B8CE]/35 outline-none focus:text-white"
                    />
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
