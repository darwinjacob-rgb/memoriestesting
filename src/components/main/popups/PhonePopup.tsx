import React, { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { PopupShell } from './PopupShell';

interface PhonePopupProps {
  countryCode: string;
  phoneNumber: string;
  onChangeCountryCode: (code: string) => void;
  onChangePhoneNumber: (value: string) => void;
  onContinue: () => void;
  onBack: () => void;
}

const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'US / CA (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+61', label: 'Australia (+61)' },
] as const;

export const PhonePopup: React.FC<PhonePopupProps> = ({
  countryCode,
  phoneNumber,
  onChangeCountryCode,
  onChangePhoneNumber,
  onContinue,
  onBack,
}) => {
  const [error, setError] = useState<string>('');
  const [shakeKey, setShakeKey] = useState<number>(0);

  const handlePhoneInput = (raw: string) => {
    const numericOnly = raw.replace(/\D/g, '').slice(0, 15);
    onChangePhoneNumber(numericOnly);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const minDigits = countryCode === '+91' ? 10 : 7;
    if (phoneNumber.length < minDigits) {
      setError(
        countryCode === '+91'
          ? 'Please enter a valid 10-digit phone number.'
          : 'Please enter a valid phone number.'
      );
      setShakeKey((k) => k + 1);
      return;
    }
    onContinue();
  };

  return (
    <PopupShell stepLabel="Step 01 of 03" onBack={onBack} onClose={onBack}>
      <form onSubmit={handleSubmit} className="text-center">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#75B7FF]/25 bg-[#102344]/70 shadow-[0_0_26px_rgba(40,123,255,0.2)]">
          <Phone className="h-5 w-5 text-[#75B7FF]" />
        </div>

        <h2 className="font-serif text-2xl font-normal tracking-[0.06em] text-white uppercase sm:text-3xl">
          FIRST, TELL ME WHO YOU ARE...
        </h2>

        <p className="mt-3 text-sm font-light tracking-wide text-[#A9B8CE] sm:text-base">
          Enter your phone number, Appu.
        </p>

        <div
          key={shakeKey}
          className={`mt-8 flex flex-col gap-3 sm:flex-row ${
            error ? 'animate-otp-shake' : ''
          }`}
        >
          <select
            aria-label="Country code"
            value={countryCode}
            onChange={(e) => onChangeCountryCode(e.target.value)}
            className="h-13 rounded-2xl border border-[#75B7FF]/25 bg-[#050914]/75 px-4 font-mono text-sm text-white outline-none transition-all duration-200 focus:border-[#287BFF] focus:shadow-[0_0_24px_rgba(40,123,255,0.35)] sm:w-44"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code} className="bg-[#0B1730]">
                {c.label}
              </option>
            ))}
          </select>

          <input
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            value={phoneNumber}
            onChange={(e) => handlePhoneInput(e.target.value)}
            placeholder="Phone number"
            aria-label="Phone number"
            autoFocus
            className="h-13 flex-1 rounded-2xl border border-[#75B7FF]/25 bg-[#050914]/75 px-5 font-mono text-base tracking-wider text-white placeholder-[#A9B8CE]/40 outline-none transition-all duration-200 focus:border-[#287BFF] focus:bg-[#0B1730]/85 focus:shadow-[0_0_26px_rgba(40,123,255,0.4)]"
          />
        </div>

        <div className="mt-4 min-h-[20px]">
          {error && (
            <p
              role="alert"
              className="text-xs font-medium tracking-[0.12em] text-rose-300"
            >
              {error}
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="submit"
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#75B7FF]/45 bg-[#287BFF]/22 px-8 py-3.5 text-xs font-medium tracking-[0.22em] text-white uppercase shadow-[0_0_30px_rgba(40,123,255,0.25)] transition-all duration-300 hover:border-[#75B7FF]/80 hover:bg-[#287BFF]/35 hover:shadow-[0_0_42px_rgba(40,123,255,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF]"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4 text-[#75B7FF] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </PopupShell>
  );
};
