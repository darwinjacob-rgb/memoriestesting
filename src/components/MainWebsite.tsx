import React, { useCallback, useRef, useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { AmbientBackdrop } from './AmbientBackdrop';
import { FloatingNav } from './main/FloatingNav';
import { PhotoViewerModal } from './main/PhotoViewerModal';
import { FirstDatePopup } from './main/popups/FirstDatePopup';
import { AppusJourneyPopup } from './main/popups/AppusJourneyPopup';
import { MemoriesWindow } from './main/popups/MemoriesWindow';
import { PhonePopup } from './main/popups/PhonePopup';
import { VerificationPopup } from './main/popups/VerificationPopup';

interface MainWebsiteProps {
  onReplayIntro: () => void;
}

type JourneyStep =
  | 'idle'
  | 'appus-journey'
  | 'phone'
  | 'first-date'
  | 'verifying'
  | 'memories';

export const MainWebsite: React.FC<MainWebsiteProps> = ({ onReplayIntro }) => {
  const [step, setStep] = useState<JourneyStep>('idle');

  // Persisted form state so Back navigation never loses entered values
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const [selectedDay, setSelectedDay] = useState<string>('');

  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const galleryScrollRef = useRef<HTMLDivElement | null>(null);
  const savedGalleryScrollLeftRef = useRef<number>(0);

  const handleOpenPhoto = useCallback((index: number) => {
    if (galleryScrollRef.current) {
      savedGalleryScrollLeftRef.current = galleryScrollRef.current.scrollLeft;
    }
    setViewerIndex(index);
  }, []);

  const handleClosePhoto = useCallback(() => {
    setViewerIndex(null);
    window.requestAnimationFrame(() => {
      if (galleryScrollRef.current) {
        galleryScrollRef.current.scrollLeft = savedGalleryScrollLeftRef.current;
      }
    });
  }, []);

  const isPopupOpen = step !== 'idle';

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050914] text-white">
      <AmbientBackdrop intensity="elevated" />

      <FloatingNav
        onReplayIntro={onReplayIntro}
        onOpenJourney={() => setStep('phone')}
        onOpenAppusJourney={() => setStep('appus-journey')}
      />

      {/* Main Website Canvas — blurs and dims when any popup is active */}
      <main
        id="heart-hero"
        className={`relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-5 pb-16 pt-28 transition-all duration-500 sm:px-8 ${
          isPopupOpen ? 'scale-[0.985] opacity-35 blur-md pointer-events-none' : ''
        }`}
      >
        {/* Decorative floating heart accents */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Heart
            aria-hidden="true"
            className="animate-float-a absolute left-[12%] top-[24%] h-4 w-4 text-[#75B7FF]/25"
          />
          <Heart
            aria-hidden="true"
            className="animate-float-b absolute right-[14%] top-[28%] h-5 w-5 text-[#287BFF]/25"
          />
          <Heart
            aria-hidden="true"
            className="animate-float-c absolute bottom-[22%] left-[18%] h-3.5 w-3.5 text-[#75B7FF]/20"
          />
        </div>

        <div className="animate-cinematic-in relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
          <h1 className="font-serif text-4xl font-normal leading-[1.12] tracking-[0.05em] text-white sm:text-6xl md:text-7xl">
            WELCOME TO MY HEART <span aria-hidden="true">🖤</span>
          </h1>

          {/* One prominent floating glassmorphism window: OUR LOVE JOURNEY */}
          <button
            type="button"
            onClick={() => setStep('phone')}
            className="navy-glass-window group relative mt-12 w-full max-w-xl cursor-pointer overflow-hidden rounded-[2rem] px-8 py-12 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[#75B7FF]/45 hover:shadow-[0_32px_96px_rgba(40,123,255,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75B7FF] sm:px-12 sm:py-14"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-14 top-0 h-px"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(117, 183, 255, 0.55), transparent)',
              }}
            />

            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#75B7FF]/25 bg-[#102344]/70 shadow-[0_0_28px_rgba(40,123,255,0.22)]">
              <Heart className="animate-heart-pulse h-6 w-6 fill-[#287BFF]/45 text-[#75B7FF]" />
            </div>

            <h2 className="font-serif text-3xl font-normal tracking-[0.08em] text-white uppercase sm:text-4xl">
              OUR LOVE JOURNEY
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed tracking-wide text-[#A9B8CE] sm:text-base">
              &ldquo;A special little journey is waiting for you.&rdquo;
            </p>

            <span className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#75B7FF]/40 bg-[#287BFF]/20 px-7 py-3 text-xs font-medium tracking-[0.22em] text-white uppercase transition-all duration-300 group-hover:border-[#75B7FF]/75 group-hover:bg-[#287BFF]/35">
              <span>Begin Journey</span>
              <ArrowRight className="h-4 w-4 text-[#75B7FF] transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      </main>

      {/* One popup at a time */}
      {step === 'appus-journey' && (
        <AppusJourneyPopup onClose={() => setStep('idle')} />
      )}

      {step === 'phone' && (
        <PhonePopup
          countryCode={countryCode}
          phoneNumber={phoneNumber}
          onChangeCountryCode={setCountryCode}
          onChangePhoneNumber={setPhoneNumber}
          onContinue={() => setStep('first-date')}
          onBack={() => setStep('idle')}
        />
      )}

      {step === 'first-date' && (
        <FirstDatePopup
          selectedMonth={selectedMonth}
          selectedDay={selectedDay}
          onChangeMonth={setSelectedMonth}
          onChangeDay={setSelectedDay}
          onSuccess={() => setStep('verifying')}
          onBack={() => setStep('phone')}
          onClose={() => setStep('idle')}
        />
      )}

      {step === 'verifying' && (
        <VerificationPopup
          onVerified={() => setStep('memories')}
          onBack={() => setStep('first-date')}
          onClose={() => setStep('idle')}
        />
      )}

      {step === 'memories' && (
        <MemoriesWindow
          onSelectPhoto={handleOpenPhoto}
          galleryScrollRef={galleryScrollRef}
          onBack={() => setStep('first-date')}
          onClose={() => setStep('idle')}
        />
      )}

      <PhotoViewerModal
        activeIndex={viewerIndex}
        onClose={handleClosePhoto}
        onNavigate={setViewerIndex}
      />
    </div>
  );
};
