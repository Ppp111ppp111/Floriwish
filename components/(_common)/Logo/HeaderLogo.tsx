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

interface HeaderLogoProps {
  atFooter?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

function HeaderLogo({
  atFooter = false,
  theme = 'light',
  className = ""
}: HeaderLogoProps) {
  const context = atFooter ? 'footer' : 'header';
  const logoPath = getLogoPath(context, theme);
  const dimensions = getLogoDimensions(context);
  const altText = getLogoAlt(context);

  return (
    <Link
      href={"/"}
      prefetch={false}
      className={`flex items-center gap-1.5 lg:gap-3 min-w-fit max-w-fit ${!atFooter && "max-lg:translate-x-5"
        } ${className}`}
      title="DecorWish - Home Decoration Services"
    >
      <Image
        src={logoPath}
        alt={altText}
        width={dimensions.width}
        height={dimensions.height}
        priority={LOGO_CONFIG[context].priority}
        className="h-auto object-contain object-center transition-all duration-300 hover:scale-105"
        sizes="(max-width: 640px) 100px, (max-width: 1024px) 120px, 140px"
      />
    </Link>
  );
}

HeaderLogo.displayName = 'HeaderLogo';

export default memo(HeaderLogo);
