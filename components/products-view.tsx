"use client"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import catalog from "@/lib/demo-catalog.json"
import { ProductCard } from "@/components/product-card"

export function ProductsView() {
  const searchParams = Object.fromEntries(useSearchParams().entries()); const router = useRouter()
  let products = catalog.products.filter(p => (!searchParams.category || p.categoryId === searchParams.category) && (!searchParams.search || p.name.toLowerCase().includes(searchParams.search.toLowerCase())))
  if (searchParams.sort === "price-asc") products = [...products].sort((a,b) => a.price-b.price)
  if (searchParams.sort === "price-desc") products = [...products].sort((a,b) => b.price-a.price)
  return <main className="max-w-7xl mx-auto px-4 py-12 min-h-screen">
    <h1 className="text-3xl font-bold mb-6">المنتجات</h1>
    <form className="flex flex-wrap gap-3 mb-8" onSubmit={e => { e.preventDefault(); const q = new URLSearchParams(new FormData(e.currentTarget) as any); router.push("/products?" + q.toString()) }}>
      <input name="search" defaultValue={searchParams.search} placeholder="ابحث عن منتج" className="rounded-xl bg-background border border-border px-4 py-2" />
      <select name="category" defaultValue={searchParams.category || ""} className="rounded-xl bg-background border border-border px-4 py-2"><option value="">كل الأقسام</option>{catalog.categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
      <select name="sort" defaultValue={searchParams.sort || ""} className="rounded-xl bg-background border border-border px-4 py-2"><option value="">الأحدث</option><option value="price-asc">الأقل سعرًا</option><option value="price-desc">الأعلى سعرًا</option></select>
      <button className="rounded-xl bg-primary text-white px-5 py-2">بحث</button><Link href="/products" className="px-3 py-2">إعادة ضبط</Link>
    </form>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{products.map(p => <ProductCard key={p.id} product={p} />)}</div>
    {!products.length && <p>لا توجد منتجات مطابقة.</p>}
  </main>
}