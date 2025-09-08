// utils
import { memo } from "react";

function RegisterButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-medium rounded-lg text-sm transition-all duration-300 shadow-sm hover:shadow-md"
    >
      Register
    </button>
  );
}

export default memo(RegisterButton);