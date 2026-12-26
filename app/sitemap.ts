import type { MetadataRoute } from "next"
import catalog from "@/lib/catalog"
import { siteLink } from "@/lib/site"
export const dynamic = "force-static"
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/products", "/contact", ...catalog.products.map(p => `/products/${p.slug}`)].map(path => ({url: siteLink(path)}))
}