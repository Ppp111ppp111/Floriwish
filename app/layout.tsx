import "@/app/globals.css";
import { WEBSITE_NAME } from "@/common/constants/environmentVariables";
import { FAVICON, LOGO_ICON } from "@/common/constants/logoConfig";
import { type Children } from "@/common/types/reactTypes";
import { type Metadata } from "next";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900", "100", "200", "300"]
});

export const metadata: Metadata = {
  title: WEBSITE_NAME,
  icons: {
    icon: [
      {
        url: FAVICON,
        sizes: "32x32",
        type: "image/x-icon"
      },
      {
        url: LOGO_ICON,
        sizes: "192x192",
        type: "image/png"
      }
    ]
  }
};

export default function RootLayout({ children }: { children: Children }) {
  return (
    <html lang="en">
      <body className={`relative ${outfit.className}`}>{children}</body>
    </html>
  );
}
