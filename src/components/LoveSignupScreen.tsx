import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { OTP_LENGTH, SECRET_OTP } from '../config/secret';
import { AmbientBackdrop } from './AmbientBackdrop';

interface LoveSignupScreenProps {
  onSuccess: () => void;
}

type OtpStatus = 'idle' | 'error' | 'unlocked';

export const LoveSignupScreen: React.FC<LoveSignupScreenProps> = ({
  onSuccess,
}) => {
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length: OTP_LENGTH }, () => '')
  );
  const [status, setStatus] = useState<OtpStatus>('idle');
  const [shakeKey, setShakeKey] = useState<number>(0);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const timeoutRef = useRef<number | null>(null);
  const hasUnlockedRef = useRef<boolean>(false);

  useEffect(() => {
    inputRefs.current[0]?.focus();
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const verifyCode = useCallback(
    (nextDigits: string[]) => {
      if (hasUnlockedRef.current) return;
      const code = nextDigits.join('');
      if (code.length !== OTP_LENGTH) return;

      if (code === SECRET_OTP) {
        hasUnlockedRef.current = true;
        setStatus('unlocked');
        timeoutRef.current = window.setTimeout(() => {
          onSuccess();
        }, 1100);
      } else {
        setStatus('error');
        setShakeKey((k) => k + 1);
        timeoutRef.current = window.setTimeout(() => {
          setDigits(Array.from({ length: OTP_LENGTH }, () => ''));
          setStatus('idle');
          inputRefs.current[0]?.focus();
        }, 700);
      }
    },
    [onSuccess]
  );

  const handleChange = (index: number, rawValue: string) => {
    if (status === 'unlocked') return;

    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      const updated = [...digits];
      updated[index] = '';
      setDigits(updated);
      if (status === 'error') setStatus('idle');
      return;
    }

    // Handle multi-digit input (e.g. mobile autofill)
    if (cleaned.length > 1) {
      const updated = [...digits];
      for (let i = 0; i < OTP_LENGTH - index && i < cleaned.length; i += 1) {
        updated[index + i] = cleaned[i];
      }
      setDigits(updated);
      const nextIndex = Math.min(index + cleaned.length, OTP_LENGTH - 1);
      inputRefs.current[nextIndex]?.focus();
      if (updated.every((d) => d !== '')) {
        verifyCode(updated);
      }
      return;
    }

    const updated = [...digits];
    updated[index] = cleaned;
    setDigits(updated);
    if (status === 'error') setStatus('idle');

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (updated.every((d) => d !== '')) {
      verifyCode(updated);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (status === 'unlocked') return;

    if (e.key === 'Backspace') {
      if (digits[index]) {
        const updated = [...digits];
        updated[index] = '';
        setDigits(updated);
        if (status === 'error') setStatus('idle');
      } else if (index > 0) {
        e.preventDefault();
        const updated = [...digits];
        updated[index - 1] = '';
        setDigits(updated);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (status === 'unlocked') return;
    e.preventDefault();

    const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!pasted) return;

    const updated = Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] ?? '');
    setDigits(updated);
    if (status === 'error') setStatus('idle');

    const focusIdx = Math.min(pasted.length, OTP_LENGTH) - 1;
    if (focusIdx >= 0) {
      inputRefs.current[focusIdx]?.focus();
    }

    if (updated.every((d) => d !== '')) {
      verifyCode(updated);
    }
  };

  return (
    <section
      aria-label="Love Signup"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-16"
    >
      <AmbientBackdrop intensity="elevated" />

      <div className="animate-cinematic-in relative z-10 mx-auto w-full max-w-lg">
        <div
          className={`glass-panel relative overflow-hidden rounded-3xl px-8 py-12 text-center transition-all duration-500 sm:px-12 sm:py-16 ${
            status === 'unlocked'
              ? 'border-[#287BFF]/60 shadow-[0_0_80px_rgba(40,123,255,0.35)]'
              : ''
          }`}
        >
          {/* Unlock expanding ring */}
          {status === 'unlocked' && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="animate-unlock-ring h-40 w-40 rounded-full border border-[#75B7FF]/70 bg-[#287BFF]/15" />
            </div>
          )}

          {/* Lock / Unlock emblem */}
          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#75B7FF]/25 bg-[#102344]/60 shadow-[0_0_30px_rgba(40,123,255,0.18)] transition-all duration-500">
            {status === 'unlocked' ? (
              <Unlock className="h-6 w-6 text-[#75B7FF] transition-transform duration-300 scale-110" />
            ) : (
              <Lock
                className={`h-6 w-6 transition-colors duration-300 ${
                  status === 'error' ? 'text-rose-400' : 'text-[#75B7FF]'
                }`}
              />
            )}
          </div>

          <h1 className="font-serif text-3xl font-medium tracking-[0.14em] text-white uppercase sm:text-4xl">
            LOVE SIGNUP
          </h1>

          <p className="mt-3 text-sm font-light tracking-wide text-[#A9B8CE] sm:text-base">
            Enter the secret code, Appu.
          </p>

          {/* 4-digit OTP boxes */}
          <div
            key={shakeKey}
            className={`mt-10 flex items-center justify-center gap-3.5 sm:gap-4 ${
              status === 'error' ? 'animate-otp-shake' : ''
            }`}
          >
            {digits.map((digit, index) => {
              const boxStateClasses =
                status === 'unlocked'
                  ? 'border-[#287BFF] bg-[#287BFF]/20 text-white shadow-[0_0_32px_rgba(40,123,255,0.5)]'
                  : status === 'error'
                    ? 'border-rose-500/80 bg-rose-500/10 text-rose-200 shadow-[0_0_24px_rgba(244,63,94,0.35)]'
                    : 'border-[#75B7FF]/20 bg-[#0A1426]/70 text-white focus:border-[#287BFF] focus:bg-[#102344]/80 focus:shadow-[0_0_28px_rgba(40,123,255,0.42)]';

              return (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  disabled={status === 'unlocked'}
                  aria-label={`Secret code digit ${index + 1}`}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className={`h-16 w-14 rounded-2xl border text-center font-mono text-2xl font-medium transition-all duration-200 outline-none sm:h-18 sm:w-16 ${boxStateClasses}`}
                />
              );
            })}
          </div>

          {/* Status feedback */}
          <div className="mt-7 min-h-[24px]">
            {status === 'error' && (
              <p
                role="alert"
                className="text-xs font-medium tracking-[0.14em] text-rose-300 uppercase"
              >
                That code didn&apos;t match — try again
              </p>
            )}
            {status === 'unlocked' && (
              <p
                role="status"
                className="text-xs font-medium tracking-[0.2em] text-[#75B7FF] uppercase"
              >
                Unlocked — Entering your world...
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
