"use client"

import { useState, useEffect } from "react"
import { X, ShoppingCart, Trash2, ChevronRight } from "lucide-react"
import { formatPrice, cn } from "@/lib/utils"
import { db } from "@/lib/demo-browser-db"
import { useToast } from "@/components/ui/sonner"

export function CartDrawer() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    load()
    window.addEventListener("rtx-cart-change", load)
    window.addEventListener("storage", load)
    return () => { window.removeEventListener("rtx-cart-change", load); window.removeEventListener("storage", load) }
  }, [])

  async function load() {
    try {
      const data = await db.cartItem.findMany({
        where: { sessionId: "anon" },
        include: { product: true },
        orderBy: { createdAt: "desc" },
      })
      setItems(data)
    } catch {}
    setLoading(false)
  }

  async function updateQty(id: string, qty: number) {
    if (qty <= 0) {
      await db.cartItem.delete({ where: { id } })
    } else {
      const item = items.find(i => i.id === id)
      if (!item || qty > item.product.stock) { toast({description: "الكمية غير متاحة", destructive: true}); return }
      await db.cartItem.update({ where: { id }, data: { quantity: qty } })
    }
    await load()
  }

  async function remove(id: string) {
    await db.cartItem.delete({ where: { id } })
    await load()
    toast({ description: "تمت إزالة المنتج من السلة" })
  }

  function checkout() { window.location.href = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/cart/"; setOpen(false) }

  const subtotal = items.reduce((a, b) => a + Number(b.product.price) * b.quantity, 0)
  const total = subtotal

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-white text-sm font-medium shadow-lg hover:bg-primary/90 transition-all"
        aria-label="سلة المشتريات"
      >
        <ShoppingCart className="w-5 h-5" />
        <span>السلة ({items.length})</span>
      </button>

      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col",
          open ? "translate-y-0" : "translate-y-full",
          "transition-transform duration-300 ease-in-out bg-background border-l border-border"
        )}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
          <h2 className="text-lg font-bold">سلة المشتريات</h2>
          <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {loading ? (
            <div className="h-64 flex items-center justify-center text-muted-foreground">جارٍ التحميل...</div>
          ) : items.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-muted-foreground">
              <ShoppingCart className="w-12 h-12 text-muted-foreground mb-3 opacity-50" />
              <p>سلة المشتريات فارغة</p>
              <button
                onClick={() => setOpen(false)}
                className="mt-4 text-sm text-primary underline hover:text-primary/90"
              >
                متابعة التسوق
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 bg-secondary rounded-xl p-3 border border-border">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between">
                      <h4 className="text-sm font-semibold truncate">{item.product.name}</h4>
                      <button onClick={() => remove(item.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{formatPrice(item.product.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded border border-border bg-background flex items-center justify-center text-sm hover:bg-secondary"
                      >
                        -
                      </button>
                      <span className="w-6 text-sm text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded border border-border bg-background flex items-center justify-center text-sm hover:bg-secondary"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <span className="text-sm font-medium">{formatPrice(Number(item.product.price) * item.quantity)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-border bg-background">
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm"><span>المجموع الفرعي</span><span>{formatPrice(subtotal)}</span></div>
            <p className="text-sm text-muted-foreground">الشحن يتم تأكيده مع المتجر.</p>
            <div className="flex justify-between text-base font-bold border-t pt-2"><span>المجموع الكلي</span><span>{formatPrice(total)}</span></div>
          </div>
          <button
            onClick={checkout}
            disabled={items.length === 0}
            className="w-full py-3 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            إتمام الطلب
          </button>
        </div>
      </div>
    </>
  )
}
