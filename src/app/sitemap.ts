import type { MetadataRoute } from "next";
import { mandatoryDocs } from "@/data/mandatoryDocs";
import { recentNewsItems } from "@/data/schoolContent";

export const dynamic = "force-static";

const baseUrl = "https://s7arlen.github.io/sds";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/about/manager",
    "/about/principal",
    "/about/chairman",
    "/academics",
    "/admissions",
    "/careers",
    "/contact",
    "/facilities",
    "/faculty",
    "/gallery",
    "/mandatory-details",
    "/news",
    "/parent-login",
    "/testimonials",
    "/videos",
  ];

  const docRoutes = mandatoryDocs.map(
    (doc) => `/mandatory-details/${doc.slug}`
  );
  const newsRoutes = recentNewsItems.map((post) => `/news/${post.slug}`);

  const allRoutes = [...staticRoutes, ...docRoutes, ...newsRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: route === "" || route === "/news" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.split("/").length <= 2 ? 0.8 : 0.6,
  }));
}
