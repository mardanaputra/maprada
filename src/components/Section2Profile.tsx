import React from 'react';
import { invitationData } from '../data/invitationData';

export const Section2Profile: React.FC = () => {
  const { child } = invitationData;

  return (
    <section
      id="section-2"
      className="relative w-full box-border px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10"
    >
      <div className="w-full mx-auto flex flex-col items-center">
        {/* Child Full Name */}
        <h4 className="font-calligraphy text-2xl sm:text-3xl text-[#85664B] font-normal mb-1 leading-snug px-2">
          {child.fullName}
        </h4>

        {/* Tanggal Lahir */}
        <p className="font-serif-elegant italic text-xs text-[#85664B] font-normal mb-4">
          Lahir: {child.birthDateFormatted}
        </p>

        {/* Parents Intro */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#524337] mb-1 font-normal">
          Putra dari pasangan
        </p>

        {/* Father */}
        <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#3D2E24] mb-0.5">
          {child.parents.father}
        </p>

        {/* Ampersand */}
        <p className="font-serif-elegant italic text-sm text-[#85664B] my-0.5">&amp;</p>

        {/* Mother */}
        <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#3D2E24]">
          {child.parents.mother}
        </p>
      </div>
    </section>
  );
};
