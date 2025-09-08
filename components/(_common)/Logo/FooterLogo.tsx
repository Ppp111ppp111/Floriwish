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

interface FooterLogoProps {
  theme?: 'light' | 'dark';
  className?: string;
  showTagline?: boolean;
}

function FooterLogo({
  theme = 'light',
  className = "",
  showTagline = false
}: FooterLogoProps) {
  const logoPath = getLogoPath('footer', theme);
  const dimensions = getLogoDimensions('footer');
  const altText = getLogoAlt('footer');

  return (
    <Link
      href={"/"}
      prefetch={false}
      className={`flex flex-col items-center sm:items-start gap-2 min-w-fit max-w-fit transition-all duration-300 hover:opacity-80 ${theme === 'dark' ? 'brightness-100' : 'contrast-125 brightness-75'
        } max-sm:mb-3 max-sm:mt-5 ${className}`}
      title="DecorWish - Home Decoration Services"
    >
      <div className="flex items-center gap-1.5">
        <Image
          src={logoPath}
          alt={altText}
          width={dimensions.width}
          height={dimensions.height}
          priority={LOGO_CONFIG.footer.priority}
          quality={85}
          className="h-auto object-contain object-center"
          sizes="(max-width: 640px) 80px, 100px"
        />
      </div>
      {showTagline && (
        <p className="text-xs text-gray-600 dark:text-gray-400 text-center sm:text-left max-w-[200px]">
          India's #1 Home Decoration Service
        </p>
      )}
    </Link>
  );
}

FooterLogo.displayName = 'FooterLogo';

export default memo(FooterLogo);
