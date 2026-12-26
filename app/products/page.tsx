import { Suspense } from "react"
import { ProductsView } from "@/components/products-view"
export default function ProductsPage() { return <Suspense fallback={<p>جارٍ التحميل...</p>}><ProductsView /></Suspense> }