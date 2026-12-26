import type { Metadata } from "next"
import { siteLink } from "@/lib/site"
import { ProductGallery } from "@/components/product-gallery"
import { notFound } from "next/navigation"
import Link from "next/link"
import catalog from "@/lib/catalog"
import { ProductCard } from "@/components/product-card"
import { formatPrice } from "@/lib/utils"
import { AddToCart } from "@/components/add-to-cart"

export function generateMetadata({params}: {params: {slug: string}}): Metadata {
  const p = catalog.products.find(item => item.slug === params.slug)
  if (!p) return {title: "المنتج غير متاح", robots: {index: false}}
  const url = siteLink(`/products/${p.slug}`)
  return {title: p.name, description: `${p.name} بسعر ${p.price} جنيه في RTX Store. ${p.description}`, alternates: {canonical: url}, openGraph: {title: p.name, description: `${p.name} - ${p.price} جنيه`, url, type: "website"}}
}
export function generateStaticParams() { return catalog.products.length ? catalog.products.map(p => ({ slug: p.slug })) : [{ slug: "unavailable" }] }

export default function ProductDetail({params}: {params: {slug: string}}) {
  const product = catalog.products.find(p => p.slug === params.slug)
  if (!product) return <main className="max-w-4xl mx-auto px-4 py-16 min-h-screen"><p>المنتج غير متاح حاليًا.</p><Link href="/products" className="text-primary">العودة للمنتجات</Link></main>
  return <main className="max-w-6xl mx-auto px-4 py-10 min-h-screen">
    <Link href="/products" className="text-primary">← العودة للمنتجات</Link>
    <div className="grid lg:grid-cols-2 gap-8 my-8">
      <ProductGallery images={product.images} name={product.name} />
      <div><p className="text-muted-foreground">{product.brand?.name}</p><h1 className="text-3xl font-bold my-3">{product.name}</h1><p className="mb-4 whitespace-pre-line">{product.description}</p><p className="text-2xl text-primary font-bold mb-4">{formatPrice(product.price)}</p><AddToCart productId={product.id} name={product.name} stock={product.stock} />
      <dl className="mt-6 space-y-2">{Object.entries(product.specs || {}).map(([k,v]) => <div key={k} className="flex justify-between border-b border-border py-2"><dt>{k}</dt><dd>{String(v)}</dd></div>)}</dl></div>
    </div>
    <h2 className="text-xl font-bold mb-4">منتجات ذات صلة</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{catalog.products.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0,4).map(p => <ProductCard key={p.id} product={p} />)}</div>
  </main>
}