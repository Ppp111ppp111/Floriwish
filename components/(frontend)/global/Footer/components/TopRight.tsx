// components
import Link from "next/link";

// type
import { type FooterSectionDocument } from "@/common/types/documentation/pages/footerSection";

export default function FooterTopRight({
  footerSections: footerSections
}: {
  footerSections: FooterSectionDocument[];
}) {
  return (
    <section className="grid grid-cols-2 sm:flex sm:flex-wrap *:min-w-fit items-start justify-start sm:justify-end gap-x-6 gap-y-8 sm:gap-10 text-gray-700 pb-5 sm:pb-12 max-sm:px-1">
      {/* Policy Info Section */}
      <div className="flex flex-col items-start justify-start gap-3 sm:pr-8">
        <h3 className="text-lg font-bold text-blue-800 mb-2">
          Policy Info
        </h3>
        <div className="flex flex-col items-start justify-start gap-2 text-gray-600">
          <Link
            href="/terms-conditions"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Terms & Conditions
          </Link>
          <Link
            href="/privacy-policy"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Privacy Policy
          </Link>
          <Link
            href="/disclaimer"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Disclaimer
          </Link>
          <Link
            href="/shipping-policy"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Shipping Policy
          </Link>
          <Link
            href="/cancellation-policy"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Cancellation Policy
          </Link>
        </div>
      </div>

      {/* About Company Section */}
      <div className="flex flex-col items-start justify-start gap-3 sm:pr-8">
        <h3 className="text-lg font-bold text-blue-800 mb-2">
          About Company
        </h3>
        <div className="flex flex-col items-start justify-start gap-2 text-gray-600">
          <Link
            href="/about-us"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            About Us
          </Link>
          <Link
            href="/blogs"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Latest Blogs
          </Link>
          <Link
            href="/contact-us"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Contact Us
          </Link>
          <Link
            href="/vendor"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Vendor
          </Link>
          <Link
            href="/sitemap"
            className="text-sm hover:text-blue-600 transition-colors duration-300"
          >
            Sitemap
          </Link>
        </div>
      </div>

      {/* Dynamic Footer Sections */}
      {footerSections.map(({ _id, heading, links }) => (
        <div
          key={_id as string}
          className="flex flex-col items-start justify-start gap-3 sm:pr-8"
        >
          <h3 className="text-lg font-bold text-blue-800 mb-2">
            {heading}
          </h3>
          <div className="flex flex-col items-start justify-start gap-2 text-gray-600">
            {links &&
              links.map(({ _id, label, path }) => (
                <Link
                  key={_id as string}
                  href={path}
                  className="text-sm hover:text-blue-600 transition-colors duration-300"
                >
                  {label}
                </Link>
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}
