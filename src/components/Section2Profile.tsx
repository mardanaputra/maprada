import React from 'react';
import { OrnamentDivider } from './OrnamentDivider';

export const Section2Profile: React.FC = () => {
  return (
    <section
      id="section-2"
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Baby Portrait Photo in Elegant Rounded Frame */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#85664B]/30 shadow-md mb-4 bg-[#EDE5DA]">
          <img
            src="/images/baskara_portrait.jpg"
            alt="I Putu Baskara Yudha Mahendra"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* Botanical Divider */}
        <OrnamentDivider className="mb-3 scale-80" />

        {/* Child Full Name - Disproportionately large font reduced to fit cleanly and full */}
        <h4 className="font-calligraphy text-2xl sm:text-3xl text-[#85664B] font-normal mb-1 leading-snug px-2">
          I Putu Baskara Yudha Mahendra
        </h4>

        {/* Tanggal Lahir */}
        <p className="font-serif-elegant italic text-xs text-[#85664B] font-normal mb-4">
          Lahir: Rabu, 16 September 2026
        </p>

        {/* Parents Intro */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#524337] mb-1 font-normal">
          Putra dari pasangan
        </p>

        {/* Father */}
        <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#3D2E24] mb-0.5">
          Komang Wahyu Ari Suputra
        </p>

        {/* Ampersand */}
        <p className="font-serif-elegant italic text-sm text-[#85664B] my-0.5">&amp;</p>

        {/* Mother */}
        <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#3D2E24]">
          Kadek Erina Satyani
        </p>
      </div>
    </section>
  );
};
