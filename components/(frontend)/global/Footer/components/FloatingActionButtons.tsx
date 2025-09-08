"use client";

// icons
import { WhatsappSVG } from "@/common/svgs/svg";
import { Headphones } from "lucide-react";

// utils
import { mobileContact, whatsappContact } from "@/common/utils/_contactDetails";

// components
import Link from "next/link";

export default function FloatingActionButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <Link
        href={whatsappContact()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Contact us on WhatsApp"
      >
        <WhatsappSVG
          strokeWidth={1}
          dimensions={28}
          className="text-white"
        />
      </Link>

      {/* Support Button */}
      <Link
        href={mobileContact()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-purple-500 hover:bg-purple-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Contact support"
      >
        <Headphones
          strokeWidth={1.5}
          width={28}
          height={28}
          className="text-white"
        />
      </Link>
    </div>
  );
}
