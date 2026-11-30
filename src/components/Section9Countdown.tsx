import React, { useState, useEffect } from 'react';
import { invitationData } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const Section9Countdown: React.FC = () => {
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
    <section
      id="section-9"
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Leaf Divider */}
        <OrnamentDivider className="mb-2 scale-90" />

        {/* Heading: Menuju Acara */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-4 leading-snug">
          Menuju Acara
        </h3>

        {/* 4 Brown Rounded Countdown Boxes */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-xs mb-8">
          {/* Days */}
          <div className="bg-[#85664B] text-white rounded-lg py-3 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Hari</span>
          </div>

          {/* Hours */}
          <div className="bg-[#85664B] text-white rounded-lg py-3 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Jam</span>
          </div>

          {/* Minutes */}
          <div className="bg-[#85664B] text-white rounded-lg py-3 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Menit</span>
          </div>

          {/* Seconds */}
          <div className="bg-[#85664B] text-white rounded-lg py-3 px-1 flex flex-col items-center justify-center shadow-sm">
            <span className="font-serif-elegant text-xl sm:text-2xl font-bold leading-none mb-1">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="font-serif-elegant text-[10px] sm:text-[11px] text-white/90">Detik</span>
          </div>
        </div>

        {/* Calligraphic "Matur Suksma" */}
        <h3 className="font-calligraphy text-4xl sm:text-5xl text-[#85664B] mt-2 leading-tight">
          Matur Suksma
        </h3>
      </div>
    </section>
  );
};
