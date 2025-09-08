// utils
import { memo } from "react";

// components
import {
  getLogoAlt,
  LOGO_TEXT
} from "@/common/constants/logoConfig";
import Image from "next/image";

interface CompanyNameImageProps {
  theme?: 'light' | 'dark';
  context?: 'header' | 'footer' | 'auth' | 'admin' | 'blog';
  className?: string;
}

function CompanyNameImage({
  theme = 'light',
  context = 'header',
  className = ""
}: CompanyNameImageProps) {
  // Use text-only logo for name image
  const logoPath = LOGO_TEXT;
  const dimensions = { width: 160, height: 40 };
  const altText = getLogoAlt(context);

  return (
    <Image
      src={logoPath}
      alt={altText}
      width={dimensions.width}
      height={dimensions.height}
      priority
      loading="eager"
      decoding="sync"
      quality={90}
      className={`h-auto object-contain object-center ${className}`}
    />
  );
}

CompanyNameImage.displayName = 'CompanyNameImage';

export default memo(CompanyNameImage);
