// libraries
import Link from "next/link";

// icons
import { User } from "lucide-react";

// utils
import { memo } from "react";

// hooks
import { FRONTEND_LINKS } from "@/common/routes/frontend/staticLinks";
import { useMemo } from "react";

function HeaderUserContent({
  isAuthenticated,
  userName,
  onClick
}: {
  isAuthenticated: boolean;
  userName: string | null;
  onClick: () => void;
}) {
  // variables
  const userNameToShow = useMemo(
    () => userName?.split(" ")[0] || "Guest",
    [userName]
  );

  return (
    <>
      {isAuthenticated ? (
        <Link
          href={FRONTEND_LINKS.DASHBOARD}
          prefetch={false}
          className="max-lg:hidden"
        >
          <div className="flex flex-col items-center justify-center gap-1 hover:text-sienna transition-colors duration-300">
            <div className="w-6 h-6 bg-gradient-to-br from-sienna to-sienna-1 text-white rounded-full flex items-center justify-center text-sm font-medium">
              {userName?.slice(0, 1).toUpperCase()}
            </div>
            <span className="text-xs text-gray-600">
              Login
            </span>
          </div>
        </Link>
      ) : (
        <div
          onClick={onClick}
          className="cursor-pointer max-lg:hidden"
        >
          <div className="flex flex-col items-center justify-center gap-1 hover:text-sienna transition-colors duration-300">
            <User strokeWidth={1.5} height={24} width={24} className="text-gray-600" />
            <span className="text-xs text-gray-600">
              Login
            </span>
          </div>
        </div>
      )}
    </>
  );
}

export default memo(HeaderUserContent);
