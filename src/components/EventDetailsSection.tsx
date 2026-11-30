import React from 'react';
import { invitationData } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';

/**
 * EventDetailsSection:
 * "Waktu & Tempat", Day & Date with thin horizontal divider line,
 * Time, Location Address, and "Map Lokasi Acara" pill button.
 */
export const EventDetailsSection: React.FC = () => {
  return (
    <section className="relative px-5 py-8 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10">
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Leaf Divider */}
        <OrnamentDivider className="mb-1 scale-90" />

        {/* Section Heading */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-4 leading-tight">
          Waktu &amp; Tempat
        </h3>

        {/* Day & Date */}
        <p className="font-serif-elegant italic text-2xl sm:text-3xl text-[#85664B] font-normal mb-0.5">
          {invitationData.event.day}
        </p>
        <p className="font-serif-elegant text-sm sm:text-base text-[#3D2E24] font-normal mb-1.5">
          {invitationData.event.dateFormatted}
        </p>

        {/* Thin Divider Line */}
        <div className="w-24 h-[1px] bg-[#3D2E24]/70 mx-auto my-3" />

        {/* Time */}
        <p className="font-serif-elegant italic text-xl sm:text-2xl text-[#85664B] font-normal mb-0.5">
          Pukul
        </p>
        <p className="font-serif-elegant italic text-sm sm:text-base text-[#3D2E24] font-normal mb-1.5">
          {invitationData.event.time}
        </p>

        {/* Thin Divider Line */}
        <div className="w-24 h-[1px] bg-[#3D2E24]/70 mx-auto my-3" />

        {/* Location Address */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#524337] mb-1 font-normal">
          Bertempat di
        </p>
        <p className="font-serif-elegant italic text-sm sm:text-base text-[#3D2E24] font-normal max-w-xs leading-relaxed mb-5">
          {invitationData.event.address}
        </p>

        {/* "Map Lokasi Acara" Pill Button */}
        <a
          href={invitationData.event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block py-2.5 px-7 rounded-full bg-[#85664B] text-[#FAF8F5] font-serif-elegant text-xs sm:text-sm font-medium shadow-md hover:bg-[#6E5038] active:scale-[0.98] transition-all duration-300"
        >
          Map Lokasi Acara
        </a>
      </div>
    </section>
  );
};
