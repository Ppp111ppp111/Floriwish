// utils
import { memo } from "react";

// components
import HeaderNavLink from "./components/HeaderNavLink";
import HeaderNavMenu from "./components/HeaderNavMenu";

// types
import { type HeaderNavLinkDocument } from "@/common/types/documentation/pages/headerNavLink";

function HeaderNavBar({ navLinks }: { navLinks: HeaderNavLinkDocument[] }) {
  return (
    <nav
      className={`bg-white border-t border-gray-100 max-lg:hidden py-0 flex items-center justify-center gap-8`}
    >
      {navLinks.map((navLink) =>
        navLink.path ? (
          <HeaderNavLink
            key={navLink._id as string}
            navLink={navLink}
          />
        ) : (
          <HeaderNavMenu
            key={navLink._id as string}
            navLink={navLink}
          />
        )
      )}
    </nav>
  );
}

export default memo(HeaderNavBar);
