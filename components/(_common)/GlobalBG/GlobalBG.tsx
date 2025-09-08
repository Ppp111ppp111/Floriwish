"use client";

import { FRONTEND_LINKS } from "@/common/routes/frontend/staticLinks";
import { Children } from "@/common/types/reactTypes";
import { BASE_HOME_BG_COLOR } from "@/components/pages/(frontend)/Home/static/pallette";
import { usePathname } from "next/navigation";

export default function GlobalBG({ children }: { children: Children }) {
  const currPath = usePathname();
  const SMOKEN_BG_ROUTES = /^\/([a-zA-Z]{2,}(?!\/).*)?$/;

  const smokenBg =
    SMOKEN_BG_ROUTES.test(currPath) ||
    currPath.startsWith(FRONTEND_LINKS.SERVICE_PAGE) ||
    currPath.startsWith(FRONTEND_LINKS.PRODUCT_PAGE);

  const showStickyButtons = currPath !== "/cart";

  return (
    <div
      className={`relative flex flex-col items-stretch justify-start ${currPath.includes("/vendor/registration") ? "min-h-[3050px] sm:min-h-[2250px]" : "min-h-device"} relative ${smokenBg ? BASE_HOME_BG_COLOR : "bg-ivory-1"}`}
    >
      {children}

      {/* Floating buttons removed - only keeping the footer floating action buttons */}
    </div>
  );
}
