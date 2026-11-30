import React from 'react';
import { invitationData } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';
import { MapPin } from 'lucide-react';

export const Section4EventDetails: React.FC = () => {
  return (
    <section
      id="section-4"
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] text-center border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Leaf Divider */}
        <OrnamentDivider className="mb-2 scale-90" />

        {/* Section Heading */}
        <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-5 leading-tight">
          Waktu &amp; Tempat
        </h3>

        {/* Day & Date */}
        <p className="font-serif-elegant italic text-2xl sm:text-3xl text-[#85664B] font-normal mb-1">
          {invitationData.event.day}
        </p>
        <p className="font-serif-elegant text-sm sm:text-base text-[#3D2E24] font-normal mb-2">
          {invitationData.event.dateFormatted}
        </p>

        {/* Thin Divider Line */}
        <div className="w-24 h-[1px] bg-[#3D2E24]/60 mx-auto my-3" />

        {/* Time */}
        <p className="font-serif-elegant italic text-xl sm:text-2xl text-[#85664B] font-normal mb-1">
          Pukul
        </p>
        <p className="font-serif-elegant italic text-sm sm:text-base text-[#3D2E24] font-normal mb-2">
          {invitationData.event.time}
        </p>

        {/* Thin Divider Line */}
        <div className="w-24 h-[1px] bg-[#3D2E24]/60 mx-auto my-3" />

        {/* Location Address */}
        <p className="font-serif-elegant italic text-xs sm:text-sm text-[#524337] mb-1.5 font-normal">
          Bertempat di
        </p>
        <p className="font-serif-elegant italic text-sm sm:text-base text-[#3D2E24] font-normal max-w-xs leading-relaxed mb-6">
          {invitationData.event.address}
        </p>

        {/* Map Lokasi Acara Pill Button */}
        <a
          href={invitationData.event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 py-2.5 px-8 rounded-full bg-[#85664B] text-[#FAF8F5] font-serif-elegant text-xs sm:text-sm font-medium shadow-md hover:bg-[#6E5038] active:scale-[0.98] transition-all duration-300"
        >
          <MapPin size={15} />
          <span>Map Lokasi Acara</span>
        </a>
      </div>
    </section>
  );
};
