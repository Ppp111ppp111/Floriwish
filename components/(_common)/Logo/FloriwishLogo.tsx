// utils
import { memo } from "react";

// components
import {
  getLogoAlt,
  getLogoDimensions,
  getLogoPath,
  LOGO_CONFIG
} from "@/common/constants/logoConfig";
import Image from "next/image";
import Link from "next/link";

interface FloriwishLogoProps {
  className?: string;
  theme?: 'light' | 'dark';
  context?: 'header' | 'footer' | 'auth' | 'admin' | 'blog';
  showAsImage?: boolean;
}

function FloriwishLogo({
  className = "",
  theme = 'light',
  context = 'header',
  showAsImage = true
}: FloriwishLogoProps) {
  const logoPath = getLogoPath(context, theme);
  const dimensions = getLogoDimensions(context);
  const altText = getLogoAlt(context);

  return (
    <Link
      href="/"
      className={`flex items-center gap-2 transition-all duration-300 hover:scale-105 ${className}`}
      title="DecorWish - Home Decoration Services"
    >
      {showAsImage ? (
        <Image
          src={logoPath}
          alt={altText}
          width={dimensions.width}
          height={dimensions.height}
          priority={LOGO_CONFIG[context].priority}
          className="h-auto object-contain object-center"
          sizes="(max-width: 640px) 100px, (max-width: 1024px) 120px, 140px"
        />
      ) : (
        // Fallback SVG for backwards compatibility or when image fails to load
        <svg
          width="120"
          height="40"
          viewBox="0 0 120 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-auto"
        >
          {/* Decorative icon */}
          <g transform="translate(5, 5)">
            {/* Circular pattern */}
            <circle cx="15" cy="15" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="15" cy="15" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="15" cy="15" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />

            {/* Center dot */}
            <circle cx="15" cy="15" r="2" fill="currentColor" />

            {/* Stem */}
            <line x1="15" y1="27" x2="15" y2="35" stroke="currentColor" strokeWidth="2" />
          </g>

          {/* Company name */}
          <text
            x="35"
            y="25"
            fontFamily="Arial, sans-serif"
            fontSize="16"
            fill="#dc2626"
            fontWeight="bold"
          >
            DecorWish
          </text>

          {/* Decorative line */}
          <path
            d="M 5 35 Q 20 30 35 35 Q 50 40 65 35"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      )}
    </Link>
  );
}

FloriwishLogo.displayName = 'FloriwishLogo';

export default memo(FloriwishLogo);
