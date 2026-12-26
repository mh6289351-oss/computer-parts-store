import type { Metadata } from "next"
import { siteLink } from "@/lib/site"
export const metadata: Metadata = {title: "جميع قطع الكمبيوتر", description: "تصفح كروت الشاشة والمعالجات وتجميعات الكمبيوتر وأسعارها بالجنيه المصري", alternates: {canonical: siteLink("/products")}}
import { Suspense } from "react"
import { ProductsView } from "@/components/products-view"
export default function ProductsPage() { return <Suspense fallback={<p>جارٍ التحميل...</p>}><ProductsView /></Suspense> }