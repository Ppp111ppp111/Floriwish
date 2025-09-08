// config
import { RENDERING_STRATEGY } from "@/config/renderingStrategy";

// requests
import { fetchHeader } from "@/request/page/header";

// constants

// utils
import { memo } from "react";

// components
import HeaderClient from "./components/HeaderClient";

// types
import { HeaderNavLinkSectionDocument } from "@/common/types/documentation/nestedDocuments/headerNavLinkSection";
import { HeaderNavLinkSectionLinkDocument } from "@/common/types/documentation/nestedDocuments/headerNavLinkSectionLink";
import { type HeaderNavLinkDocument } from "@/common/types/documentation/pages/headerNavLink";

async function getNavLinks() {
  try {
    const response = await fetchHeader(RENDERING_STRATEGY);

    if (response.data) {
      return response.data as HeaderNavLinkDocument[];
    }
  } catch (error) {
    return [];
  }

  return [];
}

export type SearchBarInitialContentsType = {
  aiTags: { _id: string; name: string }[];
  categories: { name: string; slug: string }[];
  trendingKeywords: { label: string; path: string }[];
};


async function Header({ searchResults }: { searchResults: SearchBarInitialContentsType | null }) {
  // const navLinks: HeaderNavLinkDocument[] = await getNavLinks();
  const navLinks: HeaderNavLinkDocument[] = [
    {
      label: "WEDDINGS",
      order: 1,
      sections: [
        {
          heading: "Wedding Top Picks",
          links: [
            { label: "Wedding House Decoration", path: `/wedding/house-decoration` },
            { label: "Wedding Car Decorations", path: `/wedding/car-decorations` },
            { label: "Wedding Varmala", path: `/wedding/varmala` },
            { label: "Wedding Flowers", path: `/wedding/flowers` },
            { label: "Wedding Cakes", path: `/wedding/cakes` },
            { label: "Wedding Photography", path: `/wedding/photography` },
          ] as HeaderNavLinkSectionLinkDocument[]
        }
      ] as HeaderNavLinkSectionDocument[]
    },
    {
      label: "FLOWERS",
      order: 2,
      sections: [
        {
          heading: "Flower Categories",
          links: [
            { label: "Rose Bouquets", path: `/flowers/rose-bouquets` },
            { label: "Mixed Flower Bouquets", path: `/flowers/mixed-bouquets` },
            { label: "Chocolate Bouquets", path: `/flowers/chocolate-bouquets` },
            { label: "Seasonal Flowers", path: `/flowers/seasonal-flowers` },
            { label: "Premium Arrangements", path: `/flowers/premium-arrangements` },
            { label: "Flower Baskets", path: `/flowers/baskets` },
          ] as HeaderNavLinkSectionLinkDocument[]
        }
      ] as HeaderNavLinkSectionDocument[]
    },
    {
      label: "CAKES",
      order: 3,
      sections: [
        {
          heading: "Cake Categories",
          links: [
            { label: "Birthday Cakes", path: `/cakes/birthday-cakes` },
            { label: "Anniversary Cakes", path: `/cakes/anniversary-cakes` },
            { label: "Wedding Cakes", path: `/cakes/wedding-cakes` },
            { label: "Chocolate Cakes", path: `/cakes/chocolate-cakes` },
            { label: "Vanilla Cakes", path: `/cakes/vanilla-cakes` },
            { label: "Custom Designer Cakes", path: `/cakes/custom-designer-cakes` },
          ] as HeaderNavLinkSectionLinkDocument[]
        }
      ] as HeaderNavLinkSectionDocument[]
    },
    {
      label: "DECORATIONS",
      order: 4,
      sections: [
        {
          heading: "Decoration Services",
          links: [
            { label: "Birthday Decorations", path: `/decorations/birthday-decorations` },
            { label: "Party Decorations", path: `/decorations/party-decorations` },
            { label: "Wedding Decorations", path: `/decorations/wedding-decorations` },
            { label: "Anniversary Decorations", path: `/decorations/anniversary-decorations` },
            { label: "Balloon Decorations", path: `/decorations/balloon-decorations` },
            { label: "Home Decorations", path: `/decorations/home-decorations` },
          ] as HeaderNavLinkSectionLinkDocument[]
        }
      ] as HeaderNavLinkSectionDocument[]
    },
    {
      label: "EXPERIENCE",
      order: 5,
      sections: [
        {
          heading: "Special Experiences",
          links: [
            { label: "Surprise Planning", path: `/experience/surprise-planning` },
            { label: "Event Management", path: `/experience/event-management` },
            { label: "Photography Services", path: `/experience/photography-services` },
            { label: "Venue Decoration", path: `/experience/venue-decoration` },
            { label: "Complete Party Packages", path: `/experience/party-packages` },
            { label: "Customized Celebrations", path: `/experience/customized-celebrations` },
          ] as HeaderNavLinkSectionLinkDocument[]
        }
      ] as HeaderNavLinkSectionDocument[]
    },
    {
      label: "GIFTS",
      order: 6,
      sections: [
        {
          heading: "Gift Categories",
          links: [
            { label: "Personalized Gifts", path: `/gifts/personalized-gifts` },
            { label: "Chocolate Gift Boxes", path: `/gifts/chocolate-gift-boxes` },
            { label: "Flower Gift Combos", path: `/gifts/flower-gift-combos` },
            { label: "Gift Hampers", path: `/gifts/gift-hampers` },
            { label: "Corporate Gifts", path: `/gifts/corporate-gifts` },
            { label: "Anniversary Gifts", path: `/gifts/anniversary-gifts` },
          ] as HeaderNavLinkSectionLinkDocument[]
        }
      ] as HeaderNavLinkSectionDocument[]
    }
  ] as HeaderNavLinkDocument[];

  return (
    <HeaderClient
      navLinks={navLinks}
      searchResults={searchResults}
    />
  );
}

export default memo(Header);
