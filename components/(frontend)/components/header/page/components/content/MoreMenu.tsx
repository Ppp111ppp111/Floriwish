// icons
import { Grid3X3 } from "lucide-react";

// utils
import { memo, useState } from "react";

// components
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from "next/link";

function MoreMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="flex flex-col items-center justify-center gap-1 cursor-pointer hover:text-sienna transition-colors duration-300">
          <Grid3X3 width={20} height={20} strokeWidth={1.5} />
          <span className="text-xs">More</span>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-2" align="end">
        <div className="flex flex-col gap-1">
          <Link
            href="/more/about-us"
            className="px-3 py-2 text-sm hover:bg-gray-100 rounded transition-colors"
            onClick={() => setOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/more/contact-us"
            className="px-3 py-2 text-sm hover:bg-gray-100 rounded transition-colors"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/more/help"
            className="px-3 py-2 text-sm hover:bg-gray-100 rounded transition-colors"
            onClick={() => setOpen(false)}
          >
            Help & Support
          </Link>
          <Link
            href="/blog/page/1"
            className="px-3 py-2 text-sm hover:bg-gray-100 rounded transition-colors"
            onClick={() => setOpen(false)}
          >
            Blog
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default memo(MoreMenu);