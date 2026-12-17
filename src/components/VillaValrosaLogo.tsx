interface VillaValrosaLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

/**
 * Logótipo vectorial fiel à identidade oficial do Villa Valrosa Resort:
 * palmeiras gémeas douradas à esquerda, tipografia serifada VILLA VALROSA RESORT
 * e a rosa magenta dentro do "O" de VALROSA.
 */
export function VillaValrosaLogo({
  variant = 'dark',
  compact = false,
  className = '',
}: VillaValrosaLogoProps) {
  const textColor = variant === 'light' ? '#FDF9F2' : '#3A2309';
  const goldColor = variant === 'light' ? '#E4B75F' : '#B68022';
  const roseColor = '#D63B94';
  const roseHighlight = '#F9C6E2';

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <svg
          width="36"
          height="36"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Base mound */}
          <path d="M10 56 C16 53 26 53 32 56 Z" fill={goldColor} />
          {/* Twin palm trunks */}
          <path
            d="M19 55 C19 42 17 31 14 22 C16 22 18 23 19 25 C20 33 21 44 21 55 Z"
            fill={goldColor}
          />
          <path
            d="M22 55 C23 41 25 30 30 20 C31 21 32 22 31 24 C27 33 25 44 24 55 Z"
            fill={goldColor}
          />
          {/* Left palm fronds */}
          <path
            d="M15 22 C9 18 4 19 2 23 C6 22 11 22 15 23 Z"
            fill={goldColor}
          />
          <path
            d="M15 22 C8 15 5 12 4 15 C8 16 12 19 15 22 Z"
            fill={goldColor}
          />
          <path
            d="M15 22 C13 14 14 9 18 8 C17 13 17 18 16 22 Z"
            fill={goldColor}
          />
          <path
            d="M15 22 C18 15 22 13 25 14 C21 16 18 19 16 22 Z"
            fill={goldColor}
          />
          <path
            d="M14 23 C10 25 6 29 6 32 C9 29 12 26 15 24 Z"
            fill={goldColor}
          />
          {/* Right palm fronds */}
          <path
            d="M30 20 C25 13 20 12 17 14 C22 15 26 18 30 21 Z"
            fill={goldColor}
          />
          <path
            d="M30 20 C29 12 31 7 35 6 C33 11 32 16 31 20 Z"
            fill={goldColor}
          />
          <path
            d="M30 20 C35 14 40 12 44 15 C39 16 35 18 31 21 Z"
            fill={goldColor}
          />
          <path
            d="M31 21 C37 19 42 21 45 25 C40 23 36 22 31 22 Z"
            fill={goldColor}
          />
          <path
            d="M31 21 C35 24 38 28 38 32 C35 28 33 25 30 22 Z"
            fill={goldColor}
          />
          {/* Valrosa Rose emblem */}
          <g transform="translate(36, 30)">
            <circle cx="13" cy="13" r="10.5" fill={roseColor} />
            <path
              d="M13 6 C16 6 18.5 8 18.5 10.5 C18.5 13 16 14.5 13 14.5 C10 14.5 8 12.5 8.5 10 C9 7.5 11 6 13 6 Z"
              fill={roseHighlight}
              opacity="0.45"
            />
            <path
              d="M9 11 C9 15 11.5 18.5 15 19 C12 20 7.5 18 7 13.5 C6.8 11.5 7.8 9.8 9 11 Z"
              fill="#FFF"
              opacity="0.35"
            />
            <path
              d="M13 9.5 C14.5 9.5 15.5 10.6 15.5 11.8 C15.5 13.2 14.2 14 12.8 14 C11.4 14 10.5 13 10.8 11.6"
              stroke="#FFF"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
        <span
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0"
          style={{ color: textColor }}
        >
          Villa Valrosa
        </span>
      </span>
    );
  }

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${className}`}
      role="img"
      aria-label="Logótipo oficial Villa Valrosa Resort"
    >
      <svg
        viewBox="0 0 380 140"
        className="w-full max-w-[300px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Twin palms on the left */}
        <path d="M18 112 C34 106 60 106 76 112 Z" fill={goldColor} />
        <path
          d="M42 110 C42 82 37 58 29 36 C33 35 37 37 39 42 C44 62 46 86 47 110 Z"
          fill={goldColor}
        />
        <path
          d="M49 110 C51 80 56 56 68 32 C71 33 72 36 70 40 C61 62 56 86 55 110 Z"
          fill={goldColor}
        />
        {/* Left palm crown */}
        <path d="M31 36 C19 28 8 30 3 38 C12 35 22 36 31 38 Z" fill={goldColor} />
        <path d="M31 36 C18 22 10 16 7 21 C15 24 23 30 30 37 Z" fill={goldColor} />
        <path d="M31 36 C27 19 30 9 37 6 C35 16 35 26 33 36 Z" fill={goldColor} />
        <path d="M32 36 C39 22 47 17 54 19 C45 23 39 29 34 37 Z" fill={goldColor} />
        <path d="M29 38 C20 43 12 51 11 58 C18 51 24 44 31 39 Z" fill={goldColor} />
        {/* Right palm crown */}
        <path d="M68 32 C57 18 46 16 39 19 C49 21 58 27 67 34 Z" fill={goldColor} />
        <path d="M68 32 C66 15 71 5 79 3 C75 13 73 23 70 33 Z" fill={goldColor} />
        <path d="M68 32 C78 19 90 15 99 20 C88 22 79 27 70 34 Z" fill={goldColor} />
        <path d="M70 34 C83 30 95 34 102 42 C91 38 81 37 70 36 Z" fill={goldColor} />
        <path d="M70 35 C79 41 86 50 86 58 C79 50 74 42 68 36 Z" fill={goldColor} />

        {/* VILLA text */}
        <text
          x="224"
          y="39"
          textAnchor="middle"
          fill={textColor}
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="24"
          fontWeight="600"
          letterSpacing="5"
        >
          VILLA
        </text>

        {/* VALR + Rose O + SA */}
        <text
          x="166"
          y="96"
          textAnchor="middle"
          fill={textColor}
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="58"
          fontWeight="600"
          letterSpacing="-1"
        >
          VALR
        </text>

        {/* Rose inside the O */}
        <g transform="translate(244, 52)">
          <circle cx="24" cy="24" r="21" stroke={goldColor} strokeWidth="2.4" fill="none" />
          <circle cx="24" cy="24" r="17.5" fill={roseColor} />
          <path
            d="M24 10 C30 10 35 14 35 19.5 C35 25 30 28 24 28 C18 28 14 24 15 19 C16 14 19.5 10 24 10 Z"
            fill={roseHighlight}
            opacity="0.45"
          />
          <path
            d="M15 21 C15 29 20 35 28 36 C21 38 12.5 34 11.5 25.5 C11 21.5 13 18.5 15 21 Z"
            fill="#FFFFFF"
            opacity="0.35"
          />
          <path
            d="M24 16.5 C27 16.5 29 18.5 29 21 C29 23.8 26.5 25.5 23.8 25.5 C21 25.5 19 23.5 19.5 20.8"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>

        <text
          x="325"
          y="96"
          textAnchor="middle"
          fill={textColor}
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="58"
          fontWeight="600"
          letterSpacing="-1"
        >
          SA
        </text>

        {/* RESORT flanked by hairline rules */}
        <line x1="106" y1="120" x2="178" y2="120" stroke={goldColor} strokeWidth="1.4" />
        <text
          x="234"
          y="125"
          textAnchor="middle"
          fill={textColor}
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="16"
          fontWeight="500"
          letterSpacing="6"
        >
          RESORT
        </text>
        <line x1="292" y1="120" x2="364" y2="120" stroke={goldColor} strokeWidth="1.4" />
      </svg>
    </div>
  );
}
