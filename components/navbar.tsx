"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, Search, ShoppingCart, User, LayoutGrid } from "lucide-react"
import { db } from "@/lib/demo-browser-db"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/sonner"

const CATEGORIES = [
  { name: "تجميعات الكمبيوتر", slug: "builds" },
  { name: "كروت الشاشة", slug: "gpu" },
  { name: "المعالجات", slug: "cpu" },
  { name: "اللوحات الأم", slug: "motherboard" },
  { name: "الرامات", slug: "ram" },
  { name: "وحدات التخزين", slug: "storage" },
  { name: "مزودات الطاقة", slug: "psu" },
  { name: "الكيسات والتبريد", slug: "case-cooling" },
  { name: "الإكسسوارات", slug: "accessories" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const toast = useToast()

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const items = await db.cartItem.findMany({
          where: { sessionId: "anon" },
        })
        if (mounted) setCartCount(items.reduce((a, b) => a + b.quantity, 0))
      } catch {}
    }
    load()
    window.addEventListener("rtx-cart-change", load)
    window.addEventListener("storage", load)
    return () => { mounted = false; window.removeEventListener("rtx-cart-change", load); window.removeEventListener("storage", load) }
  }, [])

  const addQuick = async (slug: string) => {
    try {
      const p = await db.product.findUnique({ where: { slug } })
      if (!p) return
      const existing = await db.cartItem.findFirst({
        where: { productId: p.id, sessionId: "anon" },
      })
      if (existing) {
        await db.cartItem.update({ where: { id: existing.id }, data: { quantity: existing.quantity + 1 } })
      } else {
        await db.cartItem.create({ data: { productId: p.id, quantity: 1, sessionId: "anon" } })
      }
      setCartCount(cartCount + 1)
      toast({ description: "تمت إضافة المنتج إلى السلة", action: { label: "عرض السلة", onClick: () => {} } })
    } catch {}
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="flex items-center justify-between h-16 px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white">
            RTX
          </div>
          <Link href="/" className="ml-2 text-xl font-bold tracking-tight text-primary">
            Rtx-Store
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-foreground hover:text-primary transition-colors">
            الرئيسية
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="text-foreground hover:text-primary transition-colors"
            >
              {cat.name}
            </Link>
          ))}
          <Link href="/products?category=builds" className="text-foreground hover:text-primary transition-colors flex items-center gap-1">
            <LayoutGrid className="w-4 h-4" /> تجميع كمبيوتر
          </Link>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => setUserOpen(!userOpen)}
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            حساب
          </button>
          <Link
            href="/cart"
            className="relative p-2 text-foreground hover:text-primary transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 left-1 -ml-1 -mt-1 w-4 h-4 rounded-full bg-primary text-[10px] text-white flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-foreground hover:text-primary"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-4">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="البحث عن منتج..."
              className="flex-1 bg-secondary border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                onClick={() => setOpen(false)}
                href={`/products?category=${cat.slug}`}
                className="block px-4 py-2 rounded-lg text-sm text-foreground hover:bg-secondary hover:text-primary transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-border">
            <Link href="/products?category=builds" className="block px-4 py-2 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors flex items-center gap-2">
              <LayoutGrid className="w-4 h-4" /> تجميع كمبيوتر
            </Link>
            <Link href="/cart" className="block px-4 py-2 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors flex items-center gap-2 justify-between">
              <span>سلة المشتريات</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cartCount > 0 ? "bg-primary text-white" : "bg-secondary text-foreground"}`}>
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
