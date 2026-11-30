import React from 'react';
import { OrnamentDivider } from './OrnamentDivider';

export const Section1Greeting: React.FC = () => {
  return (
    <section
      id="section-1"
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Om Swastiastu */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-2 leading-tight">
          Om Swastiastu
        </h3>

        {/* Botanical Divider */}
        <OrnamentDivider className="mb-4 scale-90" />

        {/* Invitation Text */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed max-w-sm font-normal">
          Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa/Tuhan Yang Maha Esa kami bermaksud
          mengundang Bapak/Ibu/Saudara/i pada Upacara Manusa Yadnya Tigang Sasih (3 Bulanan) Putra kami.
        </p>
      </div>
    </section>
  );
};
