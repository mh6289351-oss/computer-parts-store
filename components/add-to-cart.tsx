"use client"
import { db } from "@/lib/demo-browser-db"
import { toast } from "@/components/ui/sonner"
export function AddToCart({productId, name, stock}: {productId: string; name: string; stock: number}) {
  async function add() {
    const item = await db.cartItem.findFirst({where: {productId}})
    if ((item?.quantity || 0) >= stock) { toast({description: "الكمية غير متاحة", destructive: true}); return }
    if (item) await db.cartItem.update({where: {id: item.id}, data: {quantity: item.quantity+1}})
    else await db.cartItem.create({data: {productId, quantity: 1}})
    toast({description: `تمت إضافة ${name} إلى السلة`})
  }
  return <button onClick={add} disabled={!stock} className="bg-primary text-white rounded-xl px-6 py-3 disabled:opacity-50">إضافة إلى السلة</button>
}