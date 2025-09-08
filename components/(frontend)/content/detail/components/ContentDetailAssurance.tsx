// icons
import { BadgeIndianRupee, DoorOpen, HandHeart, Users } from "lucide-react";

export default function ContentDetailAssurance({ isMobile }: { isMobile?: true }) {
  return (
    <div className={`${isMobile ? "lg:hidden" : "max-lg:hidden mt-3"}`}>
      <div className={` grid grid-cols-3 grid-rows-[auto_auto] gap-2 gap-y-3 p-6 px-3 text-charcoal-3 items-start justify-center text-center text-sm my-4 *:cursor-default ${isMobile ? "bg-sienna-3/15" : "bg-green-400/15 rounded-xl"}`}>

        <div className="flex items-center justify-center">
          <HandHeart
            strokeWidth="1.5"
            width={28}
            height={28}
          />
        </div>
        <div className="flex items-center justify-center">
          <BadgeIndianRupee
            strokeWidth="1.5"
            width={28}
            height={28}
          />
        </div>
        <div className="flex items-center justify-center">
          <DoorOpen
            strokeWidth="1.5"
            width={28}
            height={28}
          />
        </div>
        <span className="text-[13px] sm:text-sm">All India <br />Trust</span>
        <span className="text-[13px] sm:text-sm">
          Safe, Secure <br />Transactions
        </span>
        <span className="text-[13px] sm:text-sm">
          Doorstep<br />Delivery
        </span>
      </div>
    </div>
  );
}
