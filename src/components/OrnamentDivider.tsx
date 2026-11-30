import React from 'react';

interface OrnamentDividerProps {
  className?: string;
  color?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/**
 * Botanical leaf ornament divider inspired by the minimal hand-drawn Balinese invitation aesthetic.
 */
export const OrnamentDivider: React.FC<OrnamentDividerProps> = ({
  className = '',
  color = '#8A6D52',
  width = 110,
  height = 36,
  style,
}) => {
  return (
    <div
      className={`ornament-divider flex justify-center items-center my-3 ${className}`}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '12px auto',
        ...style,
      }}
      aria-hidden="true"
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 140 45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible', maxWidth: '100%' }}
      >
        {/* Main curved central vine stem */}
        <path
          d="M 10 26 Q 50 16 90 23 T 130 18"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Leaf 1 (Top Left) */}
        <path
          d="M 32 23 C 30 14 42 12 44 21 C 42 22 35 24 32 23 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />
        {/* Leaf 2 (Bottom Left) */}
        <path
          d="M 42 24 C 44 32 54 32 52 23 C 49 23 44 23 42 24 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />

        {/* Leaf 3 (Top Middle-Left) */}
        <path
          d="M 58 20 C 58 11 70 10 71 19 C 68 20 62 21 58 20 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />
        {/* Leaf 4 (Bottom Middle-Left) */}
        <path
          d="M 68 22 C 72 31 82 30 79 21 C 76 21 71 21 68 22 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />

        {/* Leaf 5 (Top Middle-Right) */}
        <path
          d="M 85 22 C 86 13 97 13 97 22 C 94 22 88 23 85 22 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />
        {/* Leaf 6 (Bottom Middle-Right) */}
        <path
          d="M 94 24 C 98 33 108 31 105 22 C 102 22 97 23 94 24 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />

        {/* Leaf 7 (Top Right) */}
        <path
          d="M 112 21 C 114 14 123 15 122 21 C 120 22 115 22 112 21 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />
        {/* Leaf 8 (Terminal bud tip) */}
        <path
          d="M 128 19 C 133 17 138 18 136 21 C 133 22 129 20 128 19 Z"
          stroke={color}
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
    </div>
  );
};
