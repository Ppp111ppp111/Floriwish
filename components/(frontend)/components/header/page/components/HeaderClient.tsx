"use client";

// utils
import { lazy, memo, Suspense, useState } from "react";

// hooks
import { useAppStates } from "@/hooks/useAppState/useAppState";

// components
import HeaderLogo from "@/components/(_common)/Logo/HeaderLogo";
import WidthWrapper from "@/components/(frontend)/components/wrapper/WidthWrapper";
import SelectCityDesktop from "@/components/(frontend)/global/SelectCity/SelectCityDesktop";
import SelectCityMobile from "@/components/(frontend)/global/SelectCity/SelectCityMobile";
import MobileHeaderDrawer from "./MobileDrawer/MobileHeaderDrawer";
import HeaderCart from "./content/HeaderCart";

import HeaderUserContent from "./content/HeaderUserContent";
import MoreMenu from "./content/MoreMenu";
import SellWithUsButton from "./content/SellWithUsButton";

import SearchDesktop from "./content/components/search/SearchDesktop";
import SearchMobile from "./content/components/search/SearchMobile";
import HeaderNavBar from "./navBar/HeaderNavBar";

// lazy components
const LazyPincodeDialog = lazy(
  () => import("@/components/(frontend)/global/SelectCity/cityModal/CityDialog")
);
const LazyPincodeDrawer = lazy(
  () => import("@/components/(frontend)/global/SelectCity/cityModal/CityDrawer")
);
const LazyCustomerAuthDialog = lazy(
  () => import("@/components/(frontend)/auth/components/CustomerAuthDialog")
);

// types
import { type HeaderNavLinkDocument } from "@/common/types/documentation/pages/headerNavLink";
import { type SearchBarInitialContentsType } from "../Header";

function HeaderClient({
  navLinks,
  searchResults
}: {
  navLinks: HeaderNavLinkDocument[];
  searchResults: SearchBarInitialContentsType | null;
}) {
  // hooks
  const {
    isTablet,
    auth: {
      data: { showAuth, isAuthenticated, userName },
      method: { onChangeShowAuth }
    },
    location: {
      data: { selectedCity }
    },
    profile: {
      data: { customer }
    }
  } = useAppStates();

  // states
  const [showCitiesList, setShowCitiesList] = useState<boolean>(false);

  return (
    <>
      <header
        className={`!z-50 bg-white border-b border-gray-200 shadow-sm`}
      >
        {/* Top Header Bar */}
        <div className="bg-white">
          <WidthWrapper>
            <div className="flex items-center justify-between py-3 px-2 sm:px-4 gap-2">
              {/* Left Section - Logo and City Selector */}
              <div className="flex items-center gap-2 sm:gap-6 flex-shrink-0">
                <MobileHeaderDrawer
                  isAuthenticated={isAuthenticated}
                  customerName={userName}
                  customer={customer}
                  navLinks={navLinks}
                  onOpenCitySelector={() => setShowCitiesList(true)}
                />
                <div className="flex-shrink-0">
                  <HeaderLogo />
                </div>
                <div className="hidden sm:block">
                  <SelectCityDesktop
                    selectedCity={selectedCity}
                    onClick={() => {
                      setShowCitiesList(true);
                    }}
                  />
                </div>
              </div>

              {/* Center Section - Search Bar (Hidden on Mobile) */}
              <div className="hidden lg:block flex-1 max-w-2xl mx-4">
                <SearchDesktop searchResults={searchResults} />
              </div>

              {/* Right Section - Actions */}
              <div className="flex items-center gap-1 sm:gap-4 flex-shrink-0">
                <div className="hidden sm:block">
                  <SellWithUsButton />
                </div>
                <div className="flex items-center gap-1 sm:gap-3">
                  <SearchMobile searchResults={searchResults} />
                  <HeaderUserContent
                    isAuthenticated={isAuthenticated}
                    userName={userName}
                    onClick={() => {
                      onChangeShowAuth(true);
                    }}
                  />
                  <HeaderCart />
                  <MoreMenu />
                </div>
              </div>
            </div>
          </WidthWrapper>
        </div>

        {/* Mobile City Selector */}
        <SelectCityMobile
          selectedCity={selectedCity}
          onClick={() => {
            setShowCitiesList(true);
          }}
        />

        {/* Navigation Bar */}
        <HeaderNavBar navLinks={navLinks} />
      </header>
      {isTablet ? (
        <Suspense fallback={<></>}>
          <LazyPincodeDrawer
            showDrawer={showCitiesList}
            onToggleShowDrawer={setShowCitiesList}
          />
        </Suspense>
      ) : (
        <Suspense fallback={<></>}>
          <LazyPincodeDialog
            showDialog={showCitiesList}
            onToggleShowDialog={setShowCitiesList}
          />
        </Suspense>
      )}
      <Suspense fallback={<></>}>
        <LazyCustomerAuthDialog
          showDialog={showAuth}
          onChangeShowDialog={onChangeShowAuth}
        />
      </Suspense>
    </>
  );
}

export default memo(HeaderClient);
