import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  // Replace this with your actual production domain
  const baseUrl = "https://noorifs.com"

  // Base routes for the application
  const routes = [
    "",
    "/about",
    "/services",
    "/services/ifpd",
    "/services/saa",
    "/services/isb",
    "/services/imfc",
    "/services/takaful",
    "/services/sukuk",
    "/events",
    "/events/training",
    "/events/training/fintech",
    "/events/training/takaful",
    "/events/training/visits",
    "/events/webinars",
    "/resources",
    "/resources/gallery",
    "/resources/knowledge-center",
    "/join",
    "/contact",
    "/blogs",
    "/privacy",
    "/cookies",
    "/terms",
    "/registration"
  ]

  // Map the routes to the required Sitemap format
  const sitemapEntries = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const, // Type assertion required by Next.js
    priority: route === "" ? 1 : 0.8, // Give the homepage the highest priority
  }))

  return sitemapEntries
}