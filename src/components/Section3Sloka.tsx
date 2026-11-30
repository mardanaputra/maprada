import React from 'react';
import { OrnamentDivider } from './OrnamentDivider';

export const Section3Sloka: React.FC = () => {
  return (
    <section
      id="section-3"
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Leaf Divider */}
        <OrnamentDivider className="mb-4 scale-90" />

        {/* Sacred Sloka Box */}
        <div className="bg-[#F6F1EA] border border-[#E5DACD] rounded-2xl p-5 sm:p-6 shadow-sm">
          <blockquote className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed mb-2 font-normal">
            &ldquo;Bhadraṁ karṇebhiḥ śṛṇuyāma devāḥ, bhadraṁ paśyemākṣabhir yajatrāḥ, sthirair aṅgais tuṣṭuvāṁsas tanūbhiḥ, vyaśema devahitaṁ yad āyuḥ.&rdquo;
          </blockquote>

          <cite className="font-serif-elegant font-semibold text-xs sm:text-sm text-[#85664B] block my-2 not-italic">
            — (Yajur Veda 19.9)
          </cite>

          <p className="font-serif-elegant italic text-xs sm:text-sm text-[#524337] leading-relaxed font-normal">
            (Ya Tuhan Yang Maha Suci, semoga dengan telinga ini ia senantiasa mendengar kebaikan, dengan mata ini ia selalu melihat kebajikan, dan dengan tubuh yang kokoh ia menjalani seluruh kehidupan yang dianugerahkan oleh Tuhan.)
          </p>
        </div>
      </div>
    </section>
  );
};
