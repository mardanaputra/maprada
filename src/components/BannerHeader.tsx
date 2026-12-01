import React from 'react';
import { invitationData } from '../data/invitationData';

export const BannerHeader: React.FC = () => {
  return (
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
        <p className="font-serif-elegant text-xs sm:text-sm text-white/95 font-normal">
          {invitationData.event.dateOnly}
        </p>
        <p
          lang="ban"
          className="font-balinese text-sm sm:text-base text-white/90 drop-shadow-sm mt-1.5 tracking-wide"
        >
          ᬢᬶᬕᬂᬲᬲᬶᬄᬩᬮᬶ
        </p>
      </div>
    </div>
  );
};
