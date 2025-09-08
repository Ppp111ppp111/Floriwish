"use client";

// components
import MaxWidthWrapper from "../_MaxWidthWrapper/MaxWidthWrapper";
import FooterBottomLeft from "./components/BottomLeft";
import FooterBottomRight from "./components/BottomRight";
import FloatingActionButtons from "./components/FloatingActionButtons";
import FooterTopLeft from "./components/TopLeft";
import FooterTopRight from "./components/TopRight";
import WhyChooseUs from "./components/WhyChooseUs";

// type
import { FooterSectionDocument } from "@/common/types/documentation/pages/footerSection";

interface EnhancedFooterProps {
  footerSections?: FooterSectionDocument[];
  showWhyChooseUs?: boolean;
  showFloatingButtons?: boolean;
}

export default function EnhancedFooter({
  footerSections = [],
  showWhyChooseUs = true,
  showFloatingButtons = true
}: EnhancedFooterProps) {
  return (
    <>
      {/* Why Choose Us Section */}
      {showWhyChooseUs && <WhyChooseUs />}
      
      {/* Main Footer */}
      <footer className="relative overflow-hidden flex-none flex h-fit bg-white px-3 pb-4 pt-6 sm:px-5 sm:pb-5 sm:pt-8 md:pt-12 md:pb-8 1200:px-0 text-gray-800">
        <MaxWidthWrapper className="z-20">
          <div className="grid grid-rows-[auto_auto] grid-cols-1 sm:grid-cols-[1fr_3fr] md:grid-cols-[1fr_4fr] gap-1.5 sm:gap-x-6">
            <FooterTopLeft />
            <FooterTopRight footerSections={footerSections} />
            <FooterBottomLeft />
            <FooterBottomRight />
          </div>
        </MaxWidthWrapper>
      </footer>

      {/* Floating Action Buttons */}
      {showFloatingButtons && <FloatingActionButtons />}
    </>
  );
}
