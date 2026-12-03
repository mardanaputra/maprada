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
 * Fullscreen cover page with double-ring floral/leaf portrait frame,
 * dynamic greeting (?to=Guest+Name), and the "Buka Undangan" action button.
 */
export const CoverHero: React.FC<CoverHeroProps> = ({ onOpen, onOpenInvitation, isOpen = false }) => {
  const [guestName, setGuestName] = useState<string>('Kamu');

  useEffect(() => {
    // Read dynamic guest name from URL query params: ?to=Nama+Tamu, ?nama=, or ?u=
    const params = new URLSearchParams(window.location.search);
    const rawTo = params.get('to') || params.get('nama') || params.get('untuk') || params.get('u');
    if (rawTo && rawTo.trim().length > 0) {
      const cleanName = rawTo.trim();
      setGuestName(cleanName);
      document.title = `Kepada ${cleanName} • Undangan Tigang Sasih ${invitationData.child.nickname}`;
    }
  }, []);

  const handleOpen = () => {
    if (onOpen) onOpen();
    if (onOpenInvitation) onOpenInvitation();
  };

  if (isOpen) return null;

  return (
    <section className="relative min-h-dvh w-full box-border flex flex-col justify-between items-center text-center px-6 py-6 sm:py-8 bg-gradient-to-b from-[#FAF8F5] via-[#F6F1E9] to-[#EDE5D7] overflow-hidden">
      {/* Top Spacer */}
      <div className="w-full h-2 shrink-0" />

      {/* Main Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-sm mx-auto my-auto py-3">
        {/* Double-Ring Portrait Frame with Organic Leaf Accents */}
        <div className="relative w-48 h-48 sm:w-52 sm:h-52 mb-5 flex items-center justify-center">
          {/* Botanical Leaves + Concentric Double Gold-Brown Rings */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle layered leaf cluster at top-right outer rim */}
            <g transform="translate(110 110)" fill="#9C7A5B">
              <path d="M36 -84 C50 -92, 62 -82, 52 -70 C44 -74, 38 -78, 36 -84 Z" fillOpacity="0.45" />
              <path d="M52 -74 C68 -78, 76 -64, 62 -56 C56 -62, 52 -68, 52 -74 Z" fillOpacity="0.6" />
              <path d="M64 -58 C82 -58, 86 -42, 72 -38 C66 -46, 64 -52, 64 -58 Z" fillOpacity="0.5" />
              <path d="M74 -40 C90 -36, 90 -20, 76 -18 C72 -26, 72 -34, 74 -40 Z" fillOpacity="0.65" />
              <path d="M78 -20 C92 -12, 88 4, 74 2 C72 -6, 74 -14, 78 -20 Z" fillOpacity="0.45" />
              <path d="M44 -90 C54 -102, 68 -96, 62 -82 C54 -84, 48 -86, 44 -90 Z" fillOpacity="0.35" />
            </g>

            {/* Subtle layered leaf cluster at bottom-left outer rim */}
            <g transform="translate(110 110) rotate(180)" fill="#85664B">
              <path d="M36 -84 C50 -92, 62 -82, 52 -70 C44 -74, 38 -78, 36 -84 Z" fillOpacity="0.45" />
              <path d="M52 -74 C68 -78, 76 -64, 62 -56 C56 -62, 52 -68, 52 -74 Z" fillOpacity="0.6" />
              <path d="M64 -58 C82 -58, 86 -42, 72 -38 C66 -46, 64 -52, 64 -58 Z" fillOpacity="0.5" />
              <path d="M74 -40 C90 -36, 90 -20, 76 -18 C72 -26, 72 -34, 74 -40 Z" fillOpacity="0.6" />
              <path d="M44 -90 C54 -102, 68 -96, 62 -82 C54 -84, 48 -86, 44 -90 Z" fillOpacity="0.35" />
            </g>

            {/* Double Concentric Thin Rings with 4px gap around portrait */}
            <ellipse
              cx="110"
              cy="110"
              rx="92"
              ry="89"
              transform="rotate(-12 110 110)"
              stroke="#A6896B"
              strokeWidth="1.25"
              strokeOpacity="0.7"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="88"
              ry="91"
              transform="rotate(8 110 110)"
              stroke="#8C6D4F"
              strokeWidth="1.15"
              strokeOpacity="0.8"
            />
          </svg>

          {/* Clean Circular Inner Baby Portrait */}
          <div className="relative z-10 w-[156px] h-[156px] sm:w-[170px] sm:h-[170px] rounded-full overflow-hidden shadow-md ring-1 ring-[#8C6D4F]/25 border-[4px] border-[#FAF8F5] bg-[#EFE8DC]">
            <img
              src={invitationData.child.profilePhoto}
              alt={`Foto ${invitationData.child.fullName}`}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Title "Undangan Tigang Sasih" */}
        <h2 className="font-serif-elegant text-base sm:text-lg text-[#3D2E24] font-normal tracking-wide mb-0.5">
          {invitationData.ceremony.title}
        </h2>

        {/* Child Nickname */}
        <h1 className="font-calligraphy text-4xl sm:text-5xl text-[#85664B] my-0.5 leading-tight">
          {invitationData.child.nickname}
        </h1>

        {/* "Kepada Bapak/Ibu/Saudara/i [Nama Tamu]" */}
        <div className="mt-4 mb-2 px-2">
          <p className="font-serif-elegant text-xs sm:text-sm text-[#3D2E24] font-semibold mb-0.5">
            Kepada
          </p>
          <p className="font-serif-elegant text-xs sm:text-sm text-[#524337] font-normal">
            Bapak/Ibu/Saudara/i
          </p>
          <p className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] pt-1 leading-snug break-words">
            {guestName}
          </p>
        </div>

        {/* CTA Pill Button "Buka Undangan" */}
        <div className="mt-5">
          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#85664B] text-[#FAF8F5] font-serif-elegant text-sm font-medium shadow-md hover:bg-[#6E5038] hover:shadow-lg active:scale-[0.98] transition-all duration-300"
          >
            <MailOpen size={16} className="shrink-0" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="relative z-10 text-[11px] font-serif-elegant text-[#85664B]/80 pt-2 pb-1 tracking-wide shrink-0">
        mapradainvitation
      </footer>
    </section>
  );
};
