import React, { useEffect, useState } from 'react';
import { invitationData } from '../data/invitationData';
import { MailOpen } from 'lucide-react';

export interface CoverHeroProps {
  onOpen?: () => void;
  onOpenInvitation?: () => void;
  isOpen?: boolean;
}

/**
 * CoverHero Component:
 * Fullscreen cover page with circular ornate photo frame, dynamic greeting (?to=Guest+Name),
 * and the "Buka Undangan" action button.
 */
export const CoverHero: React.FC<CoverHeroProps> = ({ onOpen, onOpenInvitation, isOpen = false }) => {
  const [guestName, setGuestName] = useState<string>('Kamu');

  useEffect(() => {
    // Read dynamic guest name from URL query params: ?to=Nama+Tamu, ?nama=, or ?u=
    const params = new URLSearchParams(window.location.search);
    const rawTo = params.get('to') || params.get('nama') || params.get('untuk') || params.get('u');
    if (rawTo && rawTo.trim().length > 0) {
      setGuestName(rawTo.trim());
    }
  }, []);

  const handleOpen = () => {
    if (onOpen) onOpen();
    if (onOpenInvitation) onOpenInvitation();
  };

  if (isOpen) return null;

  return (
    <section className="relative min-h-screen w-full box-border flex flex-col justify-between items-center text-center px-6 py-8 bg-[#FAF8F5] overflow-hidden">
      {/* Top-Left Botanical Floral Line Art */}
      <svg
        className="absolute -top-4 -left-4 w-32 sm:w-40 h-auto opacity-35 pointer-events-none text-[#85664B]"
        viewBox="0 0 160 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M10 10 C40 20, 70 50, 85 85 C95 110, 110 140, 150 150" />
        <path d="M30 25 C50 10, 75 20, 70 45 C65 65, 40 60, 30 25 Z" />
        <path d="M55 55 C80 40, 105 50, 100 75 C95 95, 70 90, 55 55 Z" />
        <path d="M15 60 C10 85, 30 105, 50 95 C65 85, 55 65, 15 60 Z" />
        <path d="M75 95 C95 90, 120 105, 115 125 C110 140, 85 135, 75 95 Z" />
      </svg>

      {/* Bottom-Right Botanical Leaves Line Art */}
      <svg
        className="absolute -bottom-4 -right-4 w-32 sm:w-40 h-auto opacity-35 pointer-events-none text-[#85664B]"
        viewBox="0 0 160 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M150 150 C120 140, 90 110, 75 75 C65 50, 50 20, 10 10" />
        <path d="M130 135 C110 150, 85 140, 90 115 C95 95, 120 100, 130 135 Z" />
        <path d="M105 105 C80 120, 55 110, 60 85 C65 65, 90 70, 105 105 Z" />
        <path d="M145 100 C150 75, 130 55, 110 65 C95 75, 105 95, 145 100 Z" />
      </svg>

      {/* Top Spacer */}
      <div className="w-full pt-1"></div>

      {/* Main Center Content */}
      <div className="relative z-10 flex flex-col items-center max-w-sm w-full my-auto py-1">
        {/* Circular Baby Photo with Leaf Wreath */}
        <div className="relative w-48 h-48 sm:w-52 sm:h-52 mb-4 flex items-center justify-center">
          {/* Leaf Wreath Frame */}
          <div className="absolute inset-0 rounded-full border-[1.5px] border-[#9C7A5B]/40 pointer-events-none scale-105"></div>
          <svg
            className="absolute inset-0 w-full h-full text-[#85664B] opacity-75 pointer-events-none"
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <circle cx="100" cy="100" r="92" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M100 6 C96 15, 104 22, 100 28 C96 22, 104 15, 100 6 Z" fill="#85664B" fillOpacity="0.25" />
            <path d="M165 35 C158 40, 162 50, 156 54 C152 48, 160 40, 165 35 Z" fill="#85664B" fillOpacity="0.25" />
            <path d="M194 100 C185 96, 178 104, 172 100 C178 96, 185 104, 194 100 Z" fill="#85664B" fillOpacity="0.25" />
            <path d="M165 165 C160 158, 150 162, 146 156 C152 152, 160 160, 165 165 Z" fill="#85664B" fillOpacity="0.25" />
            <path d="M100 194 C104 185, 96 178, 100 172 C104 178, 96 185, 100 194 Z" fill="#85664B" fillOpacity="0.25" />
            <path d="M35 165 C40 158, 36 150, 42 146 C46 152, 38 160, 35 165 Z" fill="#85664B" fillOpacity="0.25" />
            <path d="M6 100 C15 104, 22 96, 28 100 C22 104, 15 96, 6 100 Z" fill="#85664B" fillOpacity="0.25" />
            <path d="M35 35 C42 40, 46 48, 54 44 C48 40, 40 32, 35 35 Z" fill="#85664B" fillOpacity="0.25" />
          </svg>

          {/* Actual Baby Portrait */}
          <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden shadow-md border-4 border-[#FAF8F5]">
            <img
              src={invitationData.child.profilePhoto}
              alt={`Foto ${invitationData.child.fullName}`}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Title "Undangan Tigang Sasih" */}
        <h2 className="font-serif-elegant text-base sm:text-lg text-[#3D2E24] font-normal mb-0.5">
          {invitationData.ceremony.title}
        </h2>

        {/* Nickname "Baskara" */}
        <h1 className="font-calligraphy text-4xl sm:text-5xl text-[#85664B] my-1 leading-tight">
          {invitationData.child.nickname}
        </h1>

        {/* "Kepada Bapak/Ibu/Saudara/i [Nama Tamu]" */}
        <div className="mt-3 mb-1">
          <p className="font-serif-elegant text-xs sm:text-sm text-[#3D2E24] font-semibold">Kepada</p>
          <p className="font-serif-elegant italic text-xs sm:text-sm text-[#3D2E24] font-normal">Bapak/Ibu/Saudara/i</p>
          <p className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] pt-0.5 leading-snug">
            {guestName}
          </p>
        </div>

        {/* CTA Button "Buka Undangan" */}
        <div className="mt-5 w-full max-w-xs">
          <button
            type="button"
            onClick={handleOpen}
            className="w-full py-2.5 px-6 rounded-full bg-[#85664B] text-[#FAF8F5] font-serif-elegant text-sm sm:text-base font-medium shadow-md hover:bg-[#6E5038] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MailOpen size={16} />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="relative z-10 text-[10px] font-serif-elegant text-[#85664B]/80 pb-1 tracking-wide">
        mapradainvitation
      </footer>
    </section>
  );
};
