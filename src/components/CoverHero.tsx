import React, { useEffect, useState } from 'react';
import { invitationData } from '../data/invitationData';
import { MailOpen } from 'lucide-react';

export interface CoverHeroProps {
  onOpen?: () => void;
  onOpenInvitation?: () => void;
  isOpen?: boolean;
}

/**
 * Fine-line botanical rose & eucalyptus illustration for the top-left corner.
 * Supports external asset /ornament-top-left.svg if provided in /public.
 */
const TopLeftBotanical: React.FC = () => {
  const [useExternalSvg, setUseExternalSvg] = useState(false);

  useEffect(() => {
    fetch('/ornament-top-left.svg')
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('image/svg')) {
          setUseExternalSvg(true);
        }
      })
      .catch(() => {});
  }, []);

  if (useExternalSvg) {
    return (
      <img
        src="/ornament-top-left.svg"
        alt=""
        aria-hidden="true"
        className="absolute top-2 left-2 w-32 sm:w-40 h-auto opacity-60 pointer-events-none select-none z-0"
      />
    );
  }

  return (
    <svg
      className="absolute top-2 left-2 w-32 sm:w-40 h-auto opacity-55 pointer-events-none select-none z-0 text-[#8C6D4F]"
      viewBox="0 0 180 185"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Organic delicate curved stems */}
      <path d="M18 16 C32 32, 42 46, 54 62" />
      <path d="M62 56 C86 38, 114 26, 146 22" />
      <path d="M52 84 C44 114, 34 140, 26 164" />
      <path d="M88 38 C108 36, 124 44, 134 56" />

      {/* Center fine-line botanical blossom */}
      <path d="M58 58 C66 50, 74 56, 70 66 C66 74, 54 72, 54 63 C54 58, 57 56, 58 58 Z" />
      <path d="M50 54 C56 40, 74 40, 80 54 C84 64, 76 78, 62 78 C48 78, 44 64, 50 54 Z" />
      <path d="M40 52 C42 34, 68 28, 84 40 C98 50, 96 76, 78 86 C60 96, 36 86, 36 66 C36 58, 38 55, 40 52 Z" />
      <path d="M30 48 C28 30, 48 18, 66 24" />
      <path d="M92 48 C104 54, 106 72, 94 84" />
      <path d="M42 90 C54 102, 74 100, 86 90" />

      {/* Slender leaves & veins */}
      <path d="M114 28 C124 14, 138 14, 146 22 C134 28, 122 30, 114 28 Z" />
      <path d="M118 26 L138 22" strokeWidth="0.8" />

      <path d="M98 38 C102 24, 116 18, 124 22 C118 32, 108 38, 98 38 Z" />
      <path d="M102 35 L118 24" strokeWidth="0.8" />

      <path d="M46 100 C30 106, 22 122, 24 134 C36 128, 46 114, 46 100 Z" />
      <path d="M42 106 L28 128" strokeWidth="0.8" />

      <path d="M40 124 C50 132, 50 148, 40 158 C34 148, 34 134, 40 124 Z" />
      <path d="M40 130 L40 152" strokeWidth="0.8" />

      {/* Delicate tiny buds */}
      <circle cx="150" cy="20" r="2.2" />
      <circle cx="137" cy="59" r="2" />
      <circle cx="24" cy="168" r="2" />
    </svg>
  );
};

/**
 * Fine-line botanical leaf sprig illustration for the bottom-right corner.
 * Supports external asset /ornament-bottom-right.svg if provided in /public.
 */
const BottomRightBotanical: React.FC = () => {
  const [useExternalSvg, setUseExternalSvg] = useState(false);

  useEffect(() => {
    fetch('/ornament-bottom-right.svg')
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('image/svg')) {
          setUseExternalSvg(true);
        }
      })
      .catch(() => {});
  }, []);

  if (useExternalSvg) {
    return (
      <img
        src="/ornament-bottom-right.svg"
        alt=""
        aria-hidden="true"
        className="absolute bottom-3 right-3 w-24 sm:w-32 h-auto opacity-60 pointer-events-none select-none z-0"
      />
    );
  }

  return (
    <svg
      className="absolute bottom-3 right-3 w-24 sm:w-32 h-auto opacity-55 pointer-events-none select-none z-0 text-[#8C6D4F]"
      viewBox="0 0 150 175"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Organic upward-flowing main stem and secondary twig */}
      <path d="M126 164 C118 134, 108 98, 104 54 C102 40, 104 28, 110 18" />
      <path d="M114 118 C92 108, 72 90, 58 68" />
      <path d="M106 82 C120 70, 130 58, 136 44" />

      {/* Leaf 1 (Upper terminal) */}
      <path d="M110 18 C118 28, 118 42, 106 50 C100 38, 102 26, 110 18 Z" />
      <path d="M109 24 L107 46" strokeWidth="0.8" />

      {/* Leaf 2 (Left mid-high) */}
      <path d="M104 54 C88 46, 78 32, 82 20 C94 26, 102 40, 104 54 Z" />
      <path d="M100 48 L86 26" strokeWidth="0.8" />

      {/* Leaf 3 (Left branch main leaf) */}
      <path d="M58 68 C46 78, 44 96, 56 108 C64 96, 66 80, 58 68 Z" />
      <path d="M58 74 L56 102" strokeWidth="0.8" />

      {/* Leaf 4 (Lower left sweeping leaf) */}
      <path d="M96 112 C76 118, 66 134, 72 150 C86 142, 96 128, 96 112 Z" />
      <path d="M92 118 L76 144" strokeWidth="0.8" />

      {/* Leaf 5 (Right side accent leaf) */}
      <path d="M116 104 C128 96, 136 82, 132 70 C120 78, 114 90, 116 104 Z" />
      <path d="M118 98 L128 76" strokeWidth="0.8" />

      {/* Tiny botanical buds */}
      <circle cx="137" cy="40" r="2" />
      <circle cx="55" cy="63" r="1.8" />
    </svg>
  );
};

/**
 * CoverHero Component:
 * Fullscreen cover page with double-ring floral/leaf portrait frame,
 * fine-line corner botanicals, dynamic greeting (?to=Guest+Name),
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
    <section className="relative min-h-dvh w-full box-border flex flex-col justify-between items-center text-center px-6 py-6 sm:py-8 bg-gradient-to-b from-[#FAF8F5] via-[#F6F1E9] to-[#EDE5D7] overflow-hidden">
      {/* Top-Left & Bottom-Right Fine-Line Botanical Illustrations */}
      <TopLeftBotanical />
      <BottomRightBotanical />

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

        {/* Nickname "Baskara" */}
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
