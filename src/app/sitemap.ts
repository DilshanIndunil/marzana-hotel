import type { MetadataRoute } from "next";
import { MARZANA_ROOMS } from "@/data/rooms";

const BASE_URL = "https://marzana-hotel.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/stay",
    "/experience",
    "/dining",
    "/wellness",
    "/explore",
    "/about",
    "/booking",
    "/contact",
    "/faq",
    "/legal/privacy-policy",
    "/legal/terms-and-conditions",
    "/legal/cookie-policy",
  ];

  const roomRoutes = MARZANA_ROOMS.map((r) => `/stay/${r.slug}`);

  return [...staticRoutes, ...roomRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: route === "" || route === "/stay" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/legal") ? 0.3 : 0.8,
  }));
}
