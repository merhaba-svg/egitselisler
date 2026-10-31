import React from 'react';

interface FixokuLogoProps {
  className?: string;
  variant?: 'default' | 'white' | 'dark';
  showSlogan?: boolean;
  showEmblem?: boolean;
  layout?: 'stacked' | 'horizontal' | 'compact';
}

export const FixokuLogo: React.FC<FixokuLogoProps> = ({
  className = 'h-16',
  variant = 'default',
  showSlogan = true,
  showEmblem = true,
  layout = 'stacked',
}) => {
  const isWhite = variant === 'white';
  const orange = '#F15A24'; // Exact Fixoku brand orange
  const black = isWhite ? '#FFFFFF' : '#111827';
  const grayText = isWhite ? '#F3F4F6' : '#1F2937';

  // Compact / Horizontal Layout (for Navbar, Top-bar banner, or inline chips)
  if (layout === 'compact' || layout === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-3 select-none ${className}`}>
        {/* Full vector mark */}
        <svg
          viewBox="0 0 580 340"
          className="h-full w-auto max-h-full aspect-[580/340] flex-shrink-0"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ================= 1. EMBLEM (F + Tech Wave) ================= */}
          {showEmblem && (
            <g transform="translate(190, 20)">
              {/* Black F */}
              <path
                d="M10 5 H46 V19 H24 V42 H40 V56 H24 V95 H10 Z"
                fill={black}
              />
              {/* Inner Arc */}
              <path
                d="M48 20 A 32 32 0 0 1 48 80"
                stroke={orange}
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
              {/* Outer Arc */}
              <path
                d="M60 8 A 46 46 0 0 1 60 92"
                stroke={orange}
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              {/* Top Node */}
              <path
                d="M72 16 L88 16 L102 8"
                stroke={orange}
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="107" cy="6" r="6.5" fill={orange} />

              {/* Upper-Middle Node */}
              <path
                d="M80 34 L114 34"
                stroke={orange}
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <circle cx="120" cy="34" r="6.5" fill={orange} />

              {/* Lower-Middle Node */}
              <path
                d="M80 66 L108 66"
                stroke={orange}
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <circle cx="114" cy="66" r="6.5" fill={orange} />

              {/* Bottom Node */}
              <path
                d="M72 84 L88 84 L98 92"
                stroke={orange}
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="103" cy="95" r="6.5" fill={orange} />
            </g>
          )}

          {/* ================= 2. WORDMARK: FiX OKU ® ================= */}
          <g transform="translate(20, 160)">
            {/* --- FiX in Orange --- */}
            {/* Letter 'F' with smooth rounded top-left curve */}
            <path
              d="M15 90 V24 Q15 6 33 6 H80 Q85 6 85 12 Q85 18 80 18 H33 Q25 18 25 26 V44 H68 Q73 44 73 50 Q73 56 68 56 H25 V90 Q25 96 19 96 Q15 96 15 90 Z"
              fill={orange}
            />

            {/* Letter 'i' */}
            {/* Dot */}
            <circle cx="120" cy="8" r="8" fill={orange} />
            {/* Stem */}
            <rect x="113" y="24" width="14" height="72" rx="7" fill={orange} />

            {/* Letter 'X' */}
            <path
              d="M150 24 L215 96"
              stroke={orange}
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M215 24 L150 96"
              stroke={orange}
              strokeWidth="15"
              strokeLinecap="round"
            />

            {/* --- OKU in Black/Dark --- */}
            {/* Letter 'O' (Squircle / Rounded box) */}
            <rect
              x="250"
              y="10"
              width="82"
              height="86"
              rx="22"
              stroke={black}
              strokeWidth="14"
              fill="none"
            />

            {/* Letter 'K' */}
            <path
              d="M365 8 V98"
              stroke={black}
              strokeWidth="14"
              strokeLinecap="square"
            />
            <path
              d="M428 10 L370 54 L432 98"
              stroke={black}
              strokeWidth="14"
              strokeLinecap="square"
              strokeLinejoin="miter"
              fill="none"
            />

            {/* Letter 'U' */}
            <path
              d="M465 10 V66 C465 88 480 98 502 98 C524 98 539 88 539 66 V10"
              stroke={black}
              strokeWidth="14"
              strokeLinecap="square"
              fill="none"
            />

            {/* Registered Symbol ® */}
            <circle cx="560" cy="18" r="16" stroke={black} strokeWidth="3" fill="none" />
            <text
              x="560"
              y="23"
              fontSize="16"
              fontWeight="900"
              fontFamily="Arial, sans-serif"
              textAnchor="middle"
              fill={black}
            >
              R
            </text>
          </g>

          {/* ================= 3. SLOGAN ================= */}
          {showSlogan && (
            <text
              x="290"
              y="312"
              textAnchor="middle"
              fontSize="29"
              fontWeight="500"
              letterSpacing="0.02em"
              fontFamily="'Plus Jakarta Sans', 'Inter', 'Montserrat', -apple-system, sans-serif"
              fill={grayText}
            >
              Okuyan, Anlayan, Gelişen Nesiller
            </text>
          )}
        </svg>
      </div>
    );
  }

  // Full Stacked Layout (Exact replication of the user's uploaded official brand image)
  return (
    <div className={`inline-flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 600 350"
        className="w-full h-auto max-w-full drop-shadow-xs"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ================= 1. TOP EMBLEM ================= */}
        {showEmblem && (
          <g transform="translate(210, 16)">
            {/* Black F */}
            <path
              d="M10 6 H48 V21 H25 V45 H42 V60 H25 V98 H10 Z"
              fill={black}
            />

            {/* Inner Orange Arc */}
            <path
              d="M50 22 A 34 34 0 0 1 50 82"
              stroke={orange}
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Outer Orange Arc */}
            <path
              d="M62 9 A 48 48 0 0 1 62 95"
              stroke={orange}
              strokeWidth="7.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* 1. Top Angled Node */}
            <path
              d="M74 18 L91 18 L106 9"
              stroke={orange}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="112" cy="6" r="7" fill={orange} />

            {/* 2. Upper Middle Node */}
            <path
              d="M83 37 L118 37"
              stroke={orange}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="125" cy="37" r="7" fill={orange} />

            {/* 3. Lower Middle Node */}
            <path
              d="M83 70 L112 70"
              stroke={orange}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="119" cy="70" r="7" fill={orange} />

            {/* 4. Bottom Angled Node */}
            <path
              d="M74 88 L91 88 L101 97"
              stroke={orange}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="107" cy="100" r="7" fill={orange} />
          </g>
        )}

        {/* ================= 2. WORDMARK: FiX OKU ® ================= */}
        <g transform="translate(30, 165)">
          {/* --- FiX in Orange --- */}
          {/* Letter 'F' with smooth rounded top curve */}
          <path
            d="M15 92 V24 Q15 6 34 6 H82 Q88 6 88 12 Q88 18 82 18 H34 Q25 18 25 26 V44 H70 Q76 44 76 50 Q76 56 70 56 H25 V92 Q25 98 19 98 Q15 98 15 92 Z"
            fill={orange}
          />

          {/* Letter 'i' */}
          {/* Dot */}
          <circle cx="122" cy="8" r="8.5" fill={orange} />
          {/* Stem */}
          <rect x="114.5" y="24" width="15" height="74" rx="7.5" fill={orange} />

          {/* Letter 'X' */}
          <path
            d="M152 24 L218 98"
            stroke={orange}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M218 24 L152 98"
            stroke={orange}
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* --- OKU in Black/Dark --- */}
          {/* Letter 'O' (Squircle) */}
          <rect
            x="254"
            y="10"
            width="84"
            height="88"
            rx="23"
            stroke={black}
            strokeWidth="15"
            fill="none"
          />

          {/* Letter 'K' */}
          <path
            d="M372 8 V98"
            stroke={black}
            strokeWidth="15"
            strokeLinecap="square"
          />
          <path
            d="M436 10 L377 54 L440 98"
            stroke={black}
            strokeWidth="15"
            strokeLinecap="square"
            strokeLinejoin="miter"
            fill="none"
          />

          {/* Letter 'U' */}
          <path
            d="M472 10 V66 C472 89 488 99 510 99 C532 99 548 89 548 66 V10"
            stroke={black}
            strokeWidth="15"
            strokeLinecap="square"
            fill="none"
          />

          {/* Registered Mark ® */}
          <circle cx="568" cy="18" r="17" stroke={black} strokeWidth="3.2" fill="none" />
          <text
            x="568"
            y="23"
            fontSize="17"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            fill={black}
          >
            R
          </text>
        </g>

        {/* ================= 3. SLOGAN: Okuyan, Anlayan, Gelişen Nesiller ================= */}
        {showSlogan && (
          <text
            x="300"
            y="318"
            textAnchor="middle"
            fontSize="30"
            fontWeight="500"
            letterSpacing="0.015em"
            fontFamily="'Plus Jakarta Sans', 'Inter', 'Montserrat', -apple-system, sans-serif"
            fill={grayText}
          >
            Okuyan, Anlayan, Gelişen Nesiller
          </text>
        )}
      </svg>
    </div>
  );
};

export default FixokuLogo;
