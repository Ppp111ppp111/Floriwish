"use client";

// icons

// utils

// components
import { COMPANY_NAME } from "@/common/constants/companyDetails";
import { DOMAIN } from "@/common/constants/domain";
import {
    CATEGORY_PAGE_REGEX,
    PRODUCT_PAGE_REGEX
} from "@/common/constants/regex";
import { fromSlug } from "@/common/utils/slugOperations";
import { getLocalStorage } from "@/common/utils/storage/local";
import { useAppStates } from "@/hooks/useAppState/useAppState";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function StickyButtons() {
  const currPath = usePathname();
  const {
    location: {
      data: { selectedCity }
    }
  } = useAppStates();

  const [data, setData] = useState<object>({});
  const [msg, setMsg] = useState<string>("");

  const url = `${DOMAIN}${currPath}`;

  const isProductPage = PRODUCT_PAGE_REGEX.test(url);
  const isCategoryPage = !isProductPage ? CATEGORY_PAGE_REGEX.test(url) : false;

  useEffect(() => {
    if (isProductPage)
      setTimeout(() => {
        setData((prev) => getLocalStorage({ key: "whatsapp" }));
      }, 1000);
    else if (isCategoryPage)
      setData((prev) => ({
        link: url,
        name: fromSlug(currPath.split("/")[1]),
        city: selectedCity ? selectedCity.name : ""
      }));
    else setData((prev) => ({}));
  }, [url, selectedCity, isProductPage, isCategoryPage, currPath]);

  useEffect(() => {
    const whatsappMessage =
      typeof data === "object" && data && Object?.keys(data)?.length > 0
        ? isProductPage
          ? // @ts-ignore
          `Hi, I'm interested in the following product from ${COMPANY_NAME}:\nName: ${data?.name || ""}\nPrice: ${data?.price || "-"}\nCity: ${data?.city || "__Not selected__"}\n\n${data?.link || ""}`
          : isCategoryPage
            ? // @ts-ignore
            `Hi, I'm looking for ${data?.name || "items"} in ${COMPANY_NAME}${data?.city ? `\nCity: ${data?.city || ""}` : ""}`
            : ""
        : "";
    setMsg((prev) => whatsappMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  return (
    <div
      className={`text-white sticky bottom-0 left-full flex flex-col justify-start gap-3 lg:gap-5 h-64 lg:h-44 w-fit pr-3 lg:pr-4 z-40`}
    >
      {/* <Catalogue /> */}
      {/* WhatsApp and Phone buttons removed - only keeping the last two buttons */}
    </div>
  );
}
