"use client"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { formatPrice } from "@/lib/utils"
import { AddToCart } from "@/components/add-to-cart"

export interface ProductCardProps {
  product: { id: string; name: string; slug: string; price: number; stock: number; images: string[]; shortDesc?: string | null; featured?: boolean; brand?: {name: string} }
}
export function ProductCard({product}: ProductCardProps) {
  return <article className="group relative flex flex-col rounded-xl border border-border bg-card overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
    <div className="relative h-48 overflow-hidden">
      <img src={product.images[0]} alt={product.name} loading="lazy" className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
    </div>
    <div className="p-4 flex flex-col flex-1">
      <span className="text-xs text-muted-foreground">{product.brand?.name}</span>
      <h3 className="text-base font-semibold mt-1"><Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:text-primary focus-visible:text-primary">{product.name}</Link></h3>
      <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{product.shortDesc}</p>
      <p className="text-lg font-bold text-primary mt-4">{formatPrice(product.price)}</p>
      <div className="relative z-10 mt-auto pt-4"><AddToCart productId={product.id} name={product.name} stock={product.stock} compact /></div>
    </div>
  </article>
}