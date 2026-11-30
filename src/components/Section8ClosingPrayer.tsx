import React from 'react';
import { OrnamentDivider } from './OrnamentDivider';

export const Section8ClosingPrayer: React.FC = () => {
  return (
    <section
      id="section-8"
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Leaf Divider */}
        <OrnamentDivider className="mb-4 scale-90" />

        {/* Appreciation Paragraph 1 */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed mb-3 max-w-sm font-normal">
          Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/ Ibu/ Saudara/i berkenan hadir untuk memberikan doa restu.
        </p>

        {/* Appreciation Paragraph 2 */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed mb-6 font-normal">
          Atas kehadiran dan doa restunya kami ucapkan terimakasih.
        </p>

        {/* Om Shanti */}
        <h4 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] my-2 leading-tight">
          Om Shanti Shanti Shanti Om
        </h4>

        {/* Kami yang berbahagia */}
        <p className="font-serif-elegant italic text-xs text-[#524337] mt-3 mb-1 font-normal">
          Kami yang berbahagia
        </p>

        {/* Keluarga Besar */}
        <p className="font-serif-elegant italic text-sm sm:text-base font-semibold text-[#3D2E24]">
          Keluarga Besar Komang Wahyu Ari Suputra
        </p>
      </div>
    </section>
  );
};
