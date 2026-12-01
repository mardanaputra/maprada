import React from 'react';

interface OrnamentDividerProps {
  className?: string;
  color?: string;
  width?: number;
  height?: number;
}

/**
 * Clean botanical leaf sprig divider matching the authentic Balinese invitation reference design.
 */
export const OrnamentDivider: React.FC<OrnamentDividerProps> = ({
  className = '',
  color = '#85664B',
  width = 96,
  height = 26,
}) => {
  return (
    <div className={`flex justify-center items-center ${className}`} aria-hidden="true">
      <svg
        width={width}
        height={height}
        viewBox="0 0 120 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-80"
      >
        {/* Central gentle vine stem */}
        <path
          d="M 8 16 Q 40 12 70 17 T 112 15"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Delicate leaves along the vine */}
        <path
          d="M 28 15 C 26 8 36 7 38 15"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M 37 16 C 39 24 49 23 47 16"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M 52 14 C 51 6 62 6 63 15"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M 64 16 C 66 25 77 24 75 16"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M 78 15 C 78 8 88 8 88 15"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M 89 16 C 92 23 100 22 99 15"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M 104 15 C 107 12 114 13 112 16"
          stroke={color}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
