import React from 'react';
import { ArrowLeft, X } from 'lucide-react';

interface PopupShellProps {
  stepLabel: string;
  onBack?: () => void;
  onClose?: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const PopupShell: React.FC<PopupShellProps> = ({
  stepLabel,
  onBack,
  onClose,
  maxWidthClass = 'max-w-xl',
  children,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={stepLabel}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#000000]/75 p-4 backdrop-blur-xl sm:p-6"
    >
      <div
        className={`animate-viewer-zoom navy-glass-window relative w-full ${maxWidthClass} overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10`}
      >
        {/* Top subtle blue hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.55), transparent)',
          }}
        />

        {/* Top bar: Back button + Step indicator + Optional Close */}
        <div className="mb-7 flex items-center justify-between gap-3">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="glass-button inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#A9B8CE] uppercase hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#75B7FF]" />
              <span>Back</span>
            </button>
          ) : (
            <span className="w-16" aria-hidden="true" />
          )}

          <span className="font-mono text-[10px] font-medium tracking-[0.28em] text-[#75B7FF] uppercase">
            {stepLabel}
          </span>

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="glass-button flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#A9B8CE] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="w-8" aria-hidden="true" />
          )}
        </div>

        {children}
      </div>
    </div>
  );
};
