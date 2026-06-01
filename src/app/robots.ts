import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  // Replace this with your actual production domain
  const baseUrl = "https://noorifs.com"

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Disallow any private routes, admin dashboards, or API routes if you add them later
      disallow: ["/api/", "/admin/", "/private/"], 
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}