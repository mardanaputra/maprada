import React from 'react';
import { invitationData } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';

/**
 * EventIntroAndProfile Section:
 * Full banner baby photo with "Tigang Sasih" & date overlay,
 * "Om Swastiastu", child and parents' profile, and sacred Bhagavad Gita sloka.
 */
export const EventIntroAndProfile: React.FC = () => {
  return (
    <section id="profile-section" className="relative w-full bg-[#FAF8F5] text-[#3D2E24]">
      {/* Top Baby Hero Photo Banner */}
      <div className="relative w-full overflow-hidden shadow-sm">
        <img
          src={invitationData.media.introPhoto}
          alt={invitationData.child.fullName}
          className="w-full h-auto max-h-[460px] object-cover object-top"
          loading="lazy"
        />

        {/* Gradient Overlay at Bottom of Photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end items-center pb-6 px-6 text-center text-white">
          <h2 className="font-calligraphy text-4xl sm:text-5xl text-white drop-shadow-md mb-0.5 leading-snug">
            Tigang Sasih
          </h2>
          <p className="font-serif-elegant text-xs sm:text-sm text-white/95 font-normal mb-1.5">
            {invitationData.event.dateFormatted}
          </p>

          {/* White Leaf Branch Divider */}
          <OrnamentDivider color="#FFFFFF" className="my-0 opacity-90 scale-75" />
        </div>
      </div>

      {/* Greetings & Sacred Invitation Content */}
      <div className="px-5 py-7 max-w-md mx-auto text-center flex flex-col items-center">
        {/* Om Swastiastu */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-3 leading-tight">
          {invitationData.quotes.greeting}
        </h3>

        {/* Intro Paragraph */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed max-w-sm mb-5 font-normal">
          {invitationData.quotes.introText}
        </p>

        {/* Child Full Name */}
        <h4 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] font-normal mb-0.5 leading-snug">
          {invitationData.child.fullName}
        </h4>

        {/* Tanggal Lahir */}
        {invitationData.child.birthDate && (
          <p className="font-serif-elegant italic text-xs text-[#85664B] font-normal mb-2.5">
            Lahir: {invitationData.child.birthDateFormatted || invitationData.child.birthDate}
          </p>
        )}

        {/* Parents */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#524337] mb-1.5 font-normal">
          Putra dari pasangan
        </p>
        <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#3D2E24] mb-0.5">
          {invitationData.child.parents.father}
        </p>
        <p className="font-serif-elegant italic text-sm text-[#85664B] my-0.5">&amp;</p>
        <p className="font-serif-elegant text-sm sm:text-base font-semibold text-[#3D2E24] mb-4">
          {invitationData.child.parents.mother}
        </p>

        {/* Botanical Divider */}
        <OrnamentDivider className="my-1 scale-90" />

        {/* Sacred Sloka */}
        <div className="mt-2 px-2">
          <blockquote className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed mb-1.5 font-normal">
            &ldquo;{invitationData.quotes.sloka}&rdquo;
          </blockquote>

          <cite className="font-serif-elegant italic font-semibold text-xs sm:text-sm text-[#85664B] block my-1.5 not-italic">
            {invitationData.quotes.slokaSource}
          </cite>

          <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] leading-relaxed font-normal">
            ({invitationData.quotes.slokaMeaning})
          </p>
        </div>
      </div>
    </section>
  );
};
