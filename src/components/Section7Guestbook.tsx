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
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto">
        {/* Ucapan Doa Header */}
        <div className="text-center mb-6">
          <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-1.5 leading-tight">
            Ucapan Doa
          </h3>
          <OrnamentDivider className="mb-6 scale-90" />
        </div>

        {/* List of Chat Bubbles */}
        <div className="space-y-5 text-left">
          {greetings.map((item) => (
            <div key={item.id} className="flex flex-col items-start">
              {/* Speech Bubble */}
              <div className="relative w-full bg-[#85664B] text-white rounded-xl px-4 py-3 shadow-sm">
                <span className="font-serif-elegant text-base opacity-85 mr-0.5">&ldquo;</span>
                <span className="font-serif-elegant italic text-xs sm:text-sm leading-relaxed text-[#FFFDF9]">
                  {item.message}
                </span>
                <span className="font-serif-elegant text-base opacity-85 ml-0.5">&rdquo;</span>

                {/* Speech Bubble Arrow Tail */}
                <div className="absolute -bottom-2 left-5 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[9px] border-t-[#85664B]" />
              </div>

              {/* Sender Name & Attendance Status */}
              <div className="mt-2.5 pl-2 font-serif-elegant text-xs sm:text-sm text-[#3D2E24]">
                <strong className="font-semibold">{item.name}</strong>,{' '}
                <span className="italic text-[#574639]">
                  {item.attendance.includes('hadir') || item.attendance.includes('ragu')
                    ? item.attendance
                    : `Saya akan ${item.attendance.toLowerCase()}`}
                </span>
                {item.timestamp && (
                  <span className="text-[11px] text-[#887768] ml-1.5">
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
