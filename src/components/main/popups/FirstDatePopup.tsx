import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarHeart, CheckCircle2 } from 'lucide-react';
import { PopupShell } from './PopupShell';

interface FirstDatePopupProps {
  selectedMonth: string;
  selectedDay: string;
  onChangeMonth: (month: string) => void;
  onChangeDay: (day: string) => void;
  onSuccess: () => void;
  onBack: () => void;
  onClose: () => void;
}

const MONTHS = [
  { value: '1', label: 'January' },
  { value: '2', label: 'February' },
  { value: '3', label: 'March' },
  { value: '4', label: 'April' },
  { value: '5', label: 'May' },
  { value: '6', label: 'June' },
  { value: '7', label: 'July' },
  { value: '8', label: 'August' },
  { value: '9', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
] as const;

const DAYS = Array.from({ length: 31 }, (_, i) => ({
  value: String(i + 1),
  label: String(i + 1).padStart(2, '0'),
}));

export const FirstDatePopup: React.FC<FirstDatePopupProps> = ({
  selectedMonth,
  selectedDay,
  onChangeMonth,
  onChangeDay,
  onSuccess,
  onBack,
  onClose,
}) => {
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [shakeKey, setShakeKey] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'success') return;

    if (selectedMonth === '1' && selectedDay === '3') {
      setStatus('success');
      timerRef.current = window.setTimeout(() => {
        onSuccess();
      }, 950);
    } else {
      setStatus('error');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <PopupShell stepLabel="Step 02 of 03" onBack={onBack} onClose={onClose}>
      <form onSubmit={handleSubmit} className="text-center">
        <div
          className={`mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-500 ${
            status === 'success'
              ? 'scale-110 border-[#287BFF] bg-[#287BFF]/25 shadow-[0_0_32px_rgba(40,123,255,0.55)]'
              : 'border-[#75B7FF]/25 bg-[#102344]/70 shadow-[0_0_26px_rgba(40,123,255,0.2)]'
          }`}
        >
          {status === 'success' ? (
            <CheckCircle2 className="h-6 w-6 text-[#75B7FF]" />
          ) : (
            <CalendarHeart className="h-5 w-5 text-[#75B7FF]" />
          )}
        </div>

        <h2 className="font-serif text-2xl font-normal tracking-[0.06em] text-white uppercase sm:text-3xl">
          ONE LITTLE QUESTION...
        </h2>

        <p className="mt-3 text-sm font-light tracking-wide text-[#A9B8CE] sm:text-base">
          Appu, nama pesuna first date eppo?
        </p>

        {/* Month & Day selection (no year invented) */}
        <div
          key={shakeKey}
          className={`mt-8 grid grid-cols-2 gap-3.5 ${
            status === 'error' ? 'animate-otp-shake' : ''
          }`}
        >
          <div className="text-left">
            <label
              htmlFor="first-date-month"
              className="mb-1.5 block px-1 text-[10px] font-medium tracking-[0.22em] text-[#A9B8CE]/75 uppercase"
            >
              Month
            </label>
            <select
              id="first-date-month"
              value={selectedMonth}
              disabled={status === 'success'}
              onChange={(e) => {
                onChangeMonth(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              className={`h-13 w-full rounded-2xl border bg-[#050914]/75 px-4 text-sm text-white outline-none transition-all duration-200 focus:border-[#287BFF] focus:shadow-[0_0_24px_rgba(40,123,255,0.35)] ${
                status === 'error'
                  ? 'border-rose-500/75'
                  : status === 'success'
                    ? 'border-[#287BFF] shadow-[0_0_24px_rgba(40,123,255,0.45)]'
                    : 'border-[#75B7FF]/25'
              }`}
            >
              <option value="" className="bg-[#0B1730]">
                Select month
              </option>
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value} className="bg-[#0B1730]">
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="text-left">
            <label
              htmlFor="first-date-day"
              className="mb-1.5 block px-1 text-[10px] font-medium tracking-[0.22em] text-[#A9B8CE]/75 uppercase"
            >
              Day
            </label>
            <select
              id="first-date-day"
              value={selectedDay}
              disabled={status === 'success'}
              onChange={(e) => {
                onChangeDay(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              className={`h-13 w-full rounded-2xl border bg-[#050914]/75 px-4 font-mono text-sm text-white outline-none transition-all duration-200 focus:border-[#287BFF] focus:shadow-[0_0_24px_rgba(40,123,255,0.35)] ${
                status === 'error'
                  ? 'border-rose-500/75'
                  : status === 'success'
                    ? 'border-[#287BFF] shadow-[0_0_24px_rgba(40,123,255,0.45)]'
                    : 'border-[#75B7FF]/25'
              }`}
            >
              <option value="" className="bg-[#0B1730]">
                Select day
              </option>
              {DAYS.map((d) => (
                <option key={d.value} value={d.value} className="bg-[#0B1730]">
                  {d.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5 min-h-[22px]">
          {status === 'error' && (
            <p
              role="alert"
              className="text-xs font-medium tracking-[0.12em] text-rose-300"
            >
              Not quite that day — think back to our very first date.
            </p>
          )}
          {status === 'success' && (
            <p
              role="status"
              className="text-xs font-medium tracking-[0.2em] text-[#75B7FF] uppercase"
            >
              January 03 — Yes, that&apos;s our day!
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="submit"
            disabled={status === 'success'}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#75B7FF]/45 bg-[#287BFF]/22 px-8 py-3.5 text-xs font-medium tracking-[0.22em] text-white uppercase shadow-[0_0_30px_rgba(40,123,255,0.25)] transition-all duration-300 hover:border-[#75B7FF]/80 hover:bg-[#287BFF]/35 hover:shadow-[0_0_42px_rgba(40,123,255,0.45)] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <span>Verify Date</span>
            <ArrowRight className="h-4 w-4 text-[#75B7FF] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </PopupShell>
  );
};
