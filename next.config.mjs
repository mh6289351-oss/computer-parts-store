const pages = process.env.GITHUB_PAGES === "true"
const nextConfig = {
  ...(pages ? { output: "export", trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || "" } : {}),
  images: { unoptimized: pages, domains: ["images.unsplash.com", "m.media-amazon.com"] },
}
export default nextConfig