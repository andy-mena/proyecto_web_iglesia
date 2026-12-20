import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const ROUTES = [
  { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
  { path: "/soy-nuevo", changeFrequency: "monthly" as const, priority: 0.9 },
  {
    path: "/sobre-nosotros",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
  { path: "/ministerios", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/contacto", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/privacidad", changeFrequency: "yearly" as const, priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.flatMap(({ path, changeFrequency, priority }) => {
    const esUrl = `${SITE_URL}/es${path}`;
    const enUrl = `${SITE_URL}/en${path}`;

    return [
      {
        url: esUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: {
          languages: {
            es: esUrl,
            en: enUrl,
          },
        },
      },
      {
        url: enUrl,
        lastModified,
        changeFrequency,
        priority,
        alternates: {
          languages: {
            es: esUrl,
            en: enUrl,
          },
        },
      },
    ];
  });
}
