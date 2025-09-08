"use client";

// icons
import { ShoppingCart } from "lucide-react";

// utils
import { memo } from "react";

// hooks
import { useAppStates } from "@/hooks/useAppState/useAppState";

// components
import Link from "next/link";

function HeaderCart() {
  // hooks
  const {
    isReady,
    cart: {
      data: { itemsCount }
    }
  } = useAppStates();

  return (
    <Link
      href={"/cart"}
      prefetch={false}
      className={`relative flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-sienna transition-colors duration-300 cursor-pointer`}
    >
      <ShoppingCart
        strokeWidth={1.5}
        width={24}
        height={24}
      />
      <span className="text-xs">Cart</span>
      {Boolean(isReady && itemsCount) && (
        <span className="absolute flex items-center justify-center -top-1 -right-1 rounded-full text-[10px] w-4 h-4 bg-red-500 text-white font-medium">
          {itemsCount > 9 ? '9+' : itemsCount}
        </span>
      )}
    </Link>
  );
}

export default memo(HeaderCart);
