import React from 'react';

interface AmbientBackdropProps {
  intensity?: 'subtle' | 'medium' | 'elevated';
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({
  intensity = 'medium',
}) => {
  const glowOpacity =
    intensity === 'elevated'
      ? 'opacity-30'
      : intensity === 'medium'
        ? 'opacity-20'
        : 'opacity-12';

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050914]">
      {/* Deep navy radial base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 42%, rgba(16, 35, 68, 0.55) 0%, rgba(10, 20, 38, 0.72) 48%, #050914 100%)',
        }}
      />

      {/* Subtle electric-blue atmospheric light */}
      <div
        className={`absolute -top-1/4 left-1/2 h-[720px] w-[720px] -translate-x-1/2 rounded-full blur-[140px] ${glowOpacity}`}
        style={{
          background:
            'radial-gradient(circle, rgba(40, 123, 255, 0.55) 0%, rgba(117, 183, 255, 0.14) 45%, transparent 72%)',
        }}
      />

      {/* Secondary lower horizon glow */}
      <div
        className="absolute -bottom-1/3 right-[-10%] h-[540px] w-[540px] rounded-full opacity-15 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(117, 183, 255, 0.45) 0%, transparent 70%)',
        }}
      />

      {/* Fine film grain texture */}
      <div className="film-grain absolute inset-0 opacity-60" />
    </div>
  );
};
