"use client"

import Link from "next/link"
import { useState } from "react"
import { ShoppingCart, Heart, MoreHorizontal } from "lucide-react"
import { formatPrice, cn } from "@/lib/utils"
import { db } from "@/lib/demo-browser-db"
import { useToast } from "@/components/ui/sonner"

export interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    price: number
    stock: number
    images: string[]
    shortDesc?: string | null
    featured?: boolean
    brand?: { name: string }
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const toast = useToast()

  const addToCart = async () => {
    try {
      const existing = await db.cartItem.findFirst({
        where: { productId: product.id, sessionId: "anon" },
      })
      if (existing) {
        await db.cartItem.update({ where: { id: existing.id }, data: { quantity: existing.quantity + 1 } })
      } else {
        await db.cartItem.create({ data: { productId: product.id, quantity: 1, sessionId: "anon" } })
      }
      toast({ description: `تمت إضافة "${product.name}" إلى السلة` })
    } catch {
      toast({ description: "فشل إضافة المنتج", destructive: true })
    }
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group relative flex flex-col rounded-xl border border-border bg-card overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1",
        hovered && "shadow-2xl"
      )}
    >
      <div className="relative h-48 overflow-hidden">
        <ImageWrapper src={product.images[0]} alt={product.name} />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded shadow-md animate-pulse">
            عرض
          </span>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button onClick={(e) => { e.stopPropagation(); addToCart() }} className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors">
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg hover:bg-secondary/80 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg hover:bg-secondary/80 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-xs font-medium text-muted-foreground truncate">{product.brand?.name}</span>
          {product.stock === 0 && (
            <span className="text-xs font-medium text-destructive">نفد المخزون</span>
          )}
        </div>
        <Link href={`/products/${product.slug}`} className="group-hover:text-primary transition-colors">
          <h3 className="text-sm font-semibold line-clamp-1 text-foreground">{product.name}</h3>
        </Link>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{product.shortDesc}</p>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-lg font-bold text-primary">{formatPrice(product.price)}</span>
          <span className="text-sm text-muted-foreground">إرجاع مجاني</span>
        </div>

        {product.stock > 0 && (
          <button
            onClick={addToCart}
            disabled={product.stock === 0}
            className="mt-4 w-full py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" /> إضافة للسلة
          </button>
        )}
        {product.stock === 0 && (
          <button disabled className="mt-4 w-full py-2.5 rounded-lg bg-secondary text-muted-foreground text-sm font-medium">
            غير متوفر
          </button>
        )}
      </div>
    </div>
  )
}

function ImageWrapper({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
      loading="lazy"
    />
  )
}
