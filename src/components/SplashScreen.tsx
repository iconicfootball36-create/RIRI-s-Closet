import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const displayMs = prefersReducedMotion ? 350 : 1350;
    const fadeMs = 350;

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, displayMs);

    const finishTimer = window.setTimeout(() => {
      onFinish();
    }, displayMs + fadeMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish]);

  const handleDismiss = () => {
    setIsExiting(true);
    window.setTimeout(onFinish, 250);
  };

  return (
    <div
      onClick={handleDismiss}
      role="status"
      aria-label="Loading RIRI’s Closet"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 bg-gradient-to-b from-[#FFF8FA] via-[#FDF0F5] to-[#FCE7F0] transition-opacity duration-350 cursor-pointer select-none ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle radial glow behind logo */}
      <div className="relative flex flex-col items-center">
        <div className="absolute inset-0 rounded-full bg-[#D9467A]/15 blur-2xl scale-110 pointer-events-none" />

        <div
          className={`relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white p-2 shadow-xl shadow-[#D9467A]/15 ring-2 ring-[#D9467A]/25 transition-transform duration-500 ${
            isExiting ? 'scale-105' : 'scale-100'
          }`}
        >
          <img
            src="/logo.jpg"
            alt="RIRI’s Closet Logo"
            className="w-full h-full rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <p className="mt-6 text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#8A737D] text-center">
          Cute Shorts · Cozy Vibez
        </p>

        {/* Minimal loading hairline */}
        <div className="mt-4 w-24 h-[2px] rounded-full bg-[#F3E4E9] overflow-hidden">
          <div className="h-full w-full bg-[#D9467A] origin-left animate-[pulse_1.2s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
};
