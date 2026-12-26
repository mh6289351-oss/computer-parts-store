"use client"
import { useState } from "react"
import { ShoppingCart } from "lucide-react"
import { addProductToCart } from "@/lib/demo-browser-db"
import { toast } from "@/components/ui/sonner"
export function AddToCart({productId, name, stock, compact = false}: {productId: string; name: string; stock: number; compact?: boolean}) {
  const [busy, setBusy] = useState(false)
  function add() {
    setBusy(true)
    try {
      const result = addProductToCart(productId)
      if (!result) { toast({description: "الكمية المتاحة لا تسمح بإضافة المزيد", destructive: true}); return }
      toast({description: `تمت إضافة ${name} إلى السلة`})
    } catch { toast({description: "تعذر حفظ السلة في المتصفح", destructive: true}) }
    finally { setBusy(false) }
  }
  return <button type="button" onClick={add} disabled={!stock || busy} className={`bg-primary text-white rounded-xl px-6 py-3 disabled:opacity-50 flex items-center justify-center gap-2 ${compact ? "w-full" : ""}`}><ShoppingCart className="w-4 h-4" />{stock ? "إضافة للسلة" : "غير متوفر"}</button>
}