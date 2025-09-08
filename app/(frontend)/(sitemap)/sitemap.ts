// config
import { GENERATE_SITEMAP } from "@/config/sitemap";

// constants
import { DOMAIN } from "@/common/constants/environmentVariables";

// types
import { type Sitemap } from "@/common/types/sitemap";

export default function Sitemap(): Sitemap {
  if (GENERATE_SITEMAP) {
    return [
      {
        url: DOMAIN,
        changeFrequency: "daily",
        lastModified: new Date().toISOString(),
        priority: 1
      },
      {
        url: `${DOMAIN}/products/sitemap.xml`,
        changeFrequency: "hourly",
        lastModified: new Date().toISOString(),
        priority: 0.9
      },
      {
        url: `${DOMAIN}/categories/sitemap.xml`,
        changeFrequency: "daily",
        lastModified: new Date().toISOString(),
        priority: 0.8
      },
      {
        url: `${DOMAIN}/blogs/sitemap.xml`,
        changeFrequency: "daily",
        lastModified: new Date().toISOString(),
        priority: 0.7
      },
      {
        url: `${DOMAIN}/images/sitemap.xml`,
        changeFrequency: "daily",
        lastModified: new Date().toISOString(),
        priority: 0.6
      }
    ];
  }

  return [];
}
