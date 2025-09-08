// icons
import { WhatsappSVG } from "@/common/svgs/svg";
import { Phone } from "lucide-react";

// utils
import { mobileContact, whatsappContact } from "@/common/utils/_contactDetails";

// components
import FloriwishLogo from "@/components/(_common)/Logo/FloriwishLogo";
import Link from "next/link";

export default function FooterTopLeft() {
  return (
    <section className="flex flex-col items-center sm:items-start justify-start pb-6 sm:pb-10">
      {/* DecorWish Logo */}
      <div className="mb-6">
        <FloriwishLogo context="footer" showAsImage={true} />
      </div>

      {/* Tagline */}
      <p className="text-gray-700 text-sm mb-6 text-center sm:text-left">
        Gifting Scars Here!
      </p>

      {/* Copyright */}
      <p className="text-gray-500 text-xs mb-6 text-center sm:text-left">
        © 2023, DecorWish
      </p>

      {/* Contact Information */}
      <div className="space-y-3">
        <span className="text-gray-700 text-sm font-medium block">
          Reach out to us
        </span>

        <Link
          href={whatsappContact()}
          target="_blank"
          className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 hover:text-green-600 transition-colors duration-300"
        >
          <WhatsappSVG
            strokeWidth={1}
            dimensions={20}
            className="w-5 h-5"
          />
          <span className="text-sm">WhatsApp</span>
        </Link>

        <Link
          href={mobileContact()}
          target="_blank"
          className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 hover:text-blue-600 transition-colors duration-300"
        >
          <Phone
            strokeWidth={1.6}
            height={20}
            width={20}
            className="w-5 h-5"
          />
          <span className="text-sm">+91-9999999999</span>
        </Link>
      </div>

      {/* Security Badge */}
      <div className="mt-6 text-center sm:text-left">
        <p className="text-gray-700 text-sm font-medium">
          100% Secure Payments
        </p>
      </div>
    </section>
  );
}
