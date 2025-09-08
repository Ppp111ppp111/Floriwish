"use client";

// icons
import { Search } from "lucide-react";

// utils
import { memo } from "react";

// hooks
import { useState } from "react";

// components
import SearchContentDialog from "./SearchContentDialog";

// types
import { type SearchBarInitialContentsType } from "../../../../Header";

function SearchDesktop({
  searchResults
}: {
  searchResults: SearchBarInitialContentsType | null;
}) {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <>
      <div
        className="z-20 max-lg:hidden flex-1 max-w-2xl mx-4"
        onClick={() => {
          setIsFocused(true);
        }}
      >
        <div
          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 flex items-center gap-3 hover:border-gray-400 transition-colors duration-300 cursor-text shadow-sm"
        >
          <Search
            width={20}
            height={20}
            className="text-gray-400"
          />
          <input
            className="w-full outline-none focus:outline-none bg-transparent text-base text-gray-700 placeholder-gray-500"
            autoComplete="off"
            type="text"
            name="search"
            placeholder="Search 'Cakes'"
          />
        </div>
      </div>
      <SearchContentDialog
        isFocused={isFocused}
        searchResults={searchResults}
        onChangeIsFocused={setIsFocused}
      />
    </>
  );
}

export default memo(SearchDesktop);
