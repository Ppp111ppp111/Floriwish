// utils
import { memo } from "react";

// components
import Link from "next/link";

// types
import { type HeaderNavLinkDocument } from "@/common/types/documentation/pages/headerNavLink";

function HeaderNavLink({
  navLink: { _id, label, path }
}: {
  navLink: HeaderNavLinkDocument;
}) {
  return (
    <Link
      key={_id as string}
      href={path as string}
      prefetch={false}
      className="px-6 py-4 text-gray-700 font-semibold text-sm hover:text-sienna hover:bg-gray-50 transition-all duration-300 border-b-2 border-transparent hover:border-sienna"
    >
      {label}
    </Link>
  );
}

export default memo(HeaderNavLink);
