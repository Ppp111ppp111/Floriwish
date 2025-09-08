"use client";

// utils
import Link from "next/link";
import { memo, useState } from "react";

// icons
import { ChevronDown } from "lucide-react";

function SellWithUsButton() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const businessOpportunities = [
    { label: "Become a Seller", path: "/more/become-seller" },
    { label: "Become a Vendor", path: "/more/become-vendor" },
    { label: "Get a Franchise", path: "/more/get-franchise" },
  ];

  return (
    <div className="relative" onMouseLeave={() => setIsDropdownOpen(false)}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        onMouseEnter={() => setIsDropdownOpen(true)}
        className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-medium rounded-md sm:rounded-lg text-xs sm:text-sm transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-1 sm:gap-2 whitespace-nowrap min-w-0 flex-shrink"
      >
        <span className="hidden sm:inline">Sell with Us</span>
        <span className="sm:hidden">Sell</span>
        <ChevronDown
          className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div
          className="absolute top-full right-0 mt-1 w-56 sm:w-64 rounded-lg shadow-2xl z-[9999]"
          style={{
            backgroundColor: '#000000',
            border: '2px solid #333333'
          }}
        >
          <div className="py-3">
            <div className="px-4 py-2 text-sm font-semibold text-white border-b border-gray-600 mb-1">
              Business Opportunities
            </div>
            {businessOpportunities.map((opportunity, index) => (
              <Link
                key={index}
                href={opportunity.path}
                className="block px-4 py-3 text-sm text-white hover:bg-gray-800 transition-colors duration-200 font-medium"
                onClick={() => setIsDropdownOpen(false)}
              >
                {opportunity.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(SellWithUsButton);