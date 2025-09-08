/**
 * ✨ SIMPLIFIED SINGLE LOGO SYSTEM ✨
 * 
 * 🎯 INSTRUCTIONS FOR USER:
 * 1. Replace the file: /public/logo.png with your actual logo image
 * 2. Your logo will automatically appear EVERYWHERE in the application!
 * 3. Recommended logo size: 200x60px (horizontal layout)
 * 4. Make sure your logo works on both light and dark backgrounds
 * 
 * 📍 LOGO FILE LOCATION: /public/logo.png
 */

// ✅ SINGLE LOGO FILE - Replace /public/logo.png with your actual logo
export const MAIN_LOGO = "/logo.png";

// All components use the same logo file (simplified approach)
export const LOGO_MAIN = MAIN_LOGO;
export const LOGO_DARK = MAIN_LOGO;
export const LOGO_ICON = MAIN_LOGO;
export const LOGO_TEXT = MAIN_LOGO;
export const LOGO_MAIN_PNG = MAIN_LOGO;
export const FAVICON = "/favicon.ico";

// Logo dimensions for different usage contexts
export const LOGO_DIMENSIONS = {
  main: { width: 200, height: 60 },
  header: { width: 120, height: 36 },
  footer: { width: 100, height: 30 },
  icon: { width: 40, height: 40 },
  auth: { width: 150, height: 45 },
  blog: { width: 100, height: 30 },
  admin: { width: 140, height: 42 },
  favicon: { width: 32, height: 32 }
} as const;

// Simplified configuration - all contexts use the same logo file
export const LOGO_CONFIG = {
  header: {
    light: MAIN_LOGO,
    dark: MAIN_LOGO,
    dimensions: LOGO_DIMENSIONS.header,
    alt: "DecorWish Logo",
    priority: true
  },
  footer: {
    light: MAIN_LOGO,
    dark: MAIN_LOGO,
    dimensions: LOGO_DIMENSIONS.footer,
    alt: "DecorWish",
    priority: false
  },
  auth: {
    light: MAIN_LOGO,
    dark: MAIN_LOGO,
    dimensions: LOGO_DIMENSIONS.auth,
    alt: "DecorWish - Home Decoration Services",
    priority: true
  },
  admin: {
    light: MAIN_LOGO,
    dark: MAIN_LOGO,
    dimensions: LOGO_DIMENSIONS.admin,
    alt: "DecorWish Admin",
    priority: true
  },
  blog: {
    light: MAIN_LOGO,
    dark: MAIN_LOGO,
    dimensions: LOGO_DIMENSIONS.blog,
    alt: "DecorWish Blog",
    priority: true
  },
  mobile: {
    icon: MAIN_LOGO,
    dimensions: LOGO_DIMENSIONS.icon,
    alt: "DecorWish App",
    priority: true
  },
  og: {
    light: MAIN_LOGO,
    dark: MAIN_LOGO,
    dimensions: LOGO_DIMENSIONS.main,
    alt: "DecorWish - India's #1 Home Decoration Service",
    priority: false
  }
} as const;

// Helper functions (simplified to always return the same logo)
export const getLogoPath = (
  context: keyof typeof LOGO_CONFIG = 'header',
  theme: 'light' | 'dark' = 'light'
): string => {
  return MAIN_LOGO; // Always return the same logo file
};

export const getLogoDimensions = (context: keyof typeof LOGO_CONFIG = 'header') => {
  return LOGO_CONFIG[context].dimensions;
};

export const getLogoAlt = (context: keyof typeof LOGO_CONFIG = 'header'): string => {
  return LOGO_CONFIG[context].alt;
};

// Backward compatibility exports
export const DEFAULT_LOGO_URL = MAIN_LOGO;
export const DEFAULT_LOGO_DIMENSIONS = LOGO_DIMENSIONS.header;
export const DEFAULT_LOGO_ALT = "DecorWish Logo";
export const COMPANY_LOGO_URL_FALLBACK = MAIN_LOGO;