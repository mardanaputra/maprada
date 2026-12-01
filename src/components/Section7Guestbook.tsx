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
      className="relative w-full box-border px-6 py-12 bg-[#FAF8F5] text-[#3D2E24] border-t border-[#85664B]/10"
    >
      <div className="w-full box-border">
        {/* Ucapan Doa Header */}
        <div className="text-center mb-6">
          <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] leading-tight mb-2">
            Ucapan Doa
          </h3>
          {/* Botanical leaf ornament with generous bottom spacing */}
          <OrnamentDivider className="mb-8" />
        </div>

        {/* List of Chat Bubbles with symmetrical width & generous vertical spacing */}
        <div className="w-full space-y-6 text-left">
          {greetings.map((item) => (
            <div key={item.id} className="w-full flex flex-col items-start">
              {/* Brown Speech Bubble with box-sizing border-box & generous inner padding */}
              <div className="relative w-full box-border bg-[#85664B] text-white rounded-xl px-5 py-4 shadow-sm">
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

              {/* Sender Name & Attendance Status */}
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
