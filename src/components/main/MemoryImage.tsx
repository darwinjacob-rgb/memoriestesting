import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { MemoryItem } from '../../config/memories';

interface MemoryImageProps {
  memory: MemoryItem;
  className?: string;
  lazy?: boolean;
}

/**
 * Renders a memory photograph preserving its original proportions,
 * falling back to fallbackSrc if the primary path fails, and showing
 * a clean editorial placeholder if neither file is available.
 */
export const MemoryImage: React.FC<MemoryImageProps> = ({
  memory,
  className = '',
  lazy = true,
}) => {
  const [activeSrc, setActiveSrc] = useState<string>(memory.src);
  const [failedBoth, setFailedBoth] = useState<boolean>(false);

  useEffect(() => {
    setActiveSrc(memory.src);
    setFailedBoth(false);
  }, [memory.src]);

  const handleError = () => {
    if (activeSrc !== memory.fallbackSrc) {
      setActiveSrc(memory.fallbackSrc);
    } else {
      setFailedBoth(true);
    }
  };

  if (failedBoth) {
    return (
      <div
        role="img"
        aria-label={`${memory.label} placeholder`}
        className={`flex min-h-[220px] min-w-[220px] flex-col items-center justify-center gap-3 rounded-xl border border-[#75B7FF]/15 bg-[#0B1730]/75 px-6 py-10 text-center ${className}`}
      >
        <ImageOff className="h-6 w-6 text-[#75B7FF]/60" />
        <p className="font-mono text-xs tracking-wider text-[#A9B8CE]">
          {memory.label}
        </p>
        <p className="max-w-[200px] text-[11px] font-light text-[#A9B8CE]/70">
          Add <code className="font-mono text-[#75B7FF]">{memory.fallbackSrc}</code>
        </p>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={memory.label}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      draggable={false}
      onError={handleError}
      className={className}
    />
  );
};
