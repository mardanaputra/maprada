import React from 'react';
import { GuestbookEntry } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';

interface Section7GuestbookProps {
  greetings: GuestbookEntry[];
}

export const Section7Guestbook: React.FC<Section7GuestbookProps> = ({ greetings }) => {
  return (
    <section
      id="section-7"
      className="relative px-6 sm:px-8 py-12 bg-[#FDFBF7] text-[#3D2E24] border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto">
        {/* Ucapan Doa Header */}
        <div className="text-center mb-6">
          <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] leading-tight mb-2">
            Ucapan Doa
          </h3>
          {/* Botanical leaf ornament with generous bottom spacing */}
          <OrnamentDivider className="mb-8" />
        </div>

        {/* List of Chat Bubbles with generous vertical gap */}
        <div className="space-y-6 text-left">
          {greetings.map((item) => (
            <div key={item.id} className="flex flex-col items-start w-full">
              {/* Brown Speech Bubble with generous inner padding (px-5 py-4 / 16px 20px) */}
              <div className="relative w-full bg-[#85664B] text-white rounded-xl px-5 py-4 shadow-sm">
                <p className="font-serif-elegant italic text-xs sm:text-sm leading-relaxed text-[#FFFDF9] break-words">
                  <span className="font-serif text-base not-italic opacity-80 select-none mr-1 inline-block">
                    &ldquo;
                  </span>
                  {item.message}
                  <span className="font-serif text-base not-italic opacity-80 select-none ml-1 inline-block">
                    &rdquo;
                  </span>
                </p>

                {/* Speech Bubble Arrow Tail */}
                <div className="absolute -bottom-2.5 left-6 w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-t-[10px] border-t-[#85664B]" />
              </div>

              {/* Sender Name & Attendance Status with clear spacing from the bubble tail */}
              <div className="mt-3.5 pl-2 font-serif-elegant text-xs sm:text-sm text-[#3D2E24]">
                <strong className="font-semibold text-[#3D2E24]">{item.name}</strong>,{' '}
                <span className="italic text-[#574639]">
                  {item.attendance.includes('hadir') || item.attendance.includes('ragu')
                    ? item.attendance
                    : `Saya akan ${item.attendance.toLowerCase()}`}
                </span>
                {item.timestamp && (
                  <span className="text-[11px] text-[#887768] ml-2">
                    • {item.timestamp}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
