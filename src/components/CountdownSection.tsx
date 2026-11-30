import React, { useState, useEffect } from 'react';
import { invitationData } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * CountdownSection Component:
 * Real-time countdown timer toward the auspicious event date in warm rounded brown cards,
 * with closing invitation statement and family signature.
 */
export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(invitationData.event.targetDateTime).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative px-5 py-8 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10">
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Leaf Divider */}
        <OrnamentDivider className="mb-3 scale-90" />

        {/* Closing invitation statement */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed mb-2.5 max-w-sm font-normal">
          {invitationData.closing.appreciationText}
        </p>
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed mb-4 font-normal">
          {invitationData.closing.thankYouText}
        </p>

        {/* Om Shanti */}
        <h4 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] my-1.5 leading-tight">
          {invitationData.closing.salamClosing}
        </h4>

        {/* Big Family Signature */}
        <p className="font-serif-elegant italic text-xs text-[#524337] mt-2 mb-0.5 font-normal">
          Kami yang berbahagia
        </p>
        <p className="font-serif-elegant italic text-sm sm:text-base font-semibold text-[#3D2E24] mb-5">
          {invitationData.closing.familySignature}
        </p>

        {/* Heading: Menuju Acara */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mt-1 mb-2.5 leading-snug">
          Menuju Acara
        </h3>

        {/* 4 Brown Rounded Countdown Boxes */}
        <div className="grid grid-cols-4 gap-2 sm:gap-2.5 w-full max-w-xs mb-1">
          {/* Days */}
          <div className="bg-[#85664B] text-white rounded-lg py-2.5 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Hari</span>
          </div>

          {/* Hours */}
          <div className="bg-[#85664B] text-white rounded-lg py-2.5 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Jam</span>
          </div>

          {/* Minutes */}
          <div className="bg-[#85664B] text-white rounded-lg py-2.5 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Menit</span>
          </div>

          {/* Seconds */}
          <div className="bg-[#85664B] text-white rounded-lg py-2.5 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Detik</span>
          </div>
        </div>
      </div>
    </section>
  );
};
