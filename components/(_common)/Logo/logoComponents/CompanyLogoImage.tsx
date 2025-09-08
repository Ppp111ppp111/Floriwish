// utils
import { memo } from "react";

// components
import {
  getLogoAlt,
  LOGO_ICON
} from "@/common/constants/logoConfig";
import Image from "next/image";

interface CompanyLogoImageProps {
  theme?: 'light' | 'dark';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

function CompanyLogoImage({
  theme = 'light',
  size = 'medium',
  className = ""
}: CompanyLogoImageProps) {
  const dimensions = {
    small: { width: 24, height: 24 },
    medium: { width: 40, height: 40 },
    large: { width: 60, height: 60 }
  }[size];

  return (
    <Image
      src={LOGO_ICON}
      alt={getLogoAlt('mobile')}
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

CompanyLogoImage.displayName = 'CompanyLogoImage';

export default memo(CompanyLogoImage);
