// icons
import { ChevronDown, MapPinIcon } from "lucide-react";

// utils
import { memo } from "react";

// types
import { type CityDocument } from "@/common/types/documentation/presets/city";

function SelectCityDesktop({
  selectedCity,
  onClick
}: {
  selectedCity: CityDocument | null;
  onClick: () => void;
}) {
  return (
    <div
      className="relative text-charcoal-3/90 flex items-center justify-start text-sm cursor-pointer"
      onClick={onClick}
    >
      <div
        className={`hidden lg:flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 hover:border-gray-400 transition-colors duration-300 bg-white min-w-[160px]`}
      >
        <MapPinIcon
          width={16}
          height={16}
          className="text-gray-500"
        />
        <div className="flex flex-col">
          <span className="text-xs text-gray-500 font-medium">
            Select City
          </span>
          {selectedCity ? (
            <span className="text-sm font-medium text-gray-800 truncate max-w-[100px]">
              {selectedCity.name}
            </span>
          ) : (
            <span className="text-sm text-red-500 font-medium">
              Not Selected
            </span>
          )}
        </div>
        <ChevronDown
          width={16}
          height={16}
          className="text-gray-500 ml-auto"
        />
      </div>
    </div>
  );
}

export default memo(SelectCityDesktop);
