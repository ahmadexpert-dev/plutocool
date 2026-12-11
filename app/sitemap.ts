import type { MetadataRoute } from "next";

import { SERVICES, serviceHref } from "@/lib/services";

const SITE = "https://www.plutocool.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: SITE, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICES.map(({ slug }) => ({
      url: `${SITE}${serviceHref(slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE}/about`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];
}
