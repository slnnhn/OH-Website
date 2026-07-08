import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1.0 },
  { path: "/request-demo", priority: 0.9 },
  { path: "/for-users", priority: 0.7 },
  { path: "/for-care-teams", priority: 0.7 },
  { path: "/for-organizations", priority: 0.7 },
  { path: "/how-it-works", priority: 0.7 },
  { path: "/privacy-trust", priority: 0.7 },
  { path: "/devices", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
