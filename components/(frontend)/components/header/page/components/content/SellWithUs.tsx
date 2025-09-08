// icons
import { Store } from "lucide-react";

// utils
import { memo } from "react";

// components
import Link from "next/link";

function SellWithUs() {
  return (
    <Link
      href="/more/vendor"
      prefetch={false}
      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-medium rounded-lg text-sm transition-all duration-300 shadow-sm hover:shadow-md"
    >
      <Store width={16} height={16} strokeWidth={1.5} />
      <span>Sell with Us</span>
    </Link>
  );
}

export default memo(SellWithUs);