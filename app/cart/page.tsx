"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { db } from "@/lib/demo-browser-db"
import { formatPrice } from "@/lib/utils"
export default function CartPage() {
  const [items, setItems] = useState<Awaited<ReturnType<typeof db.cartItem.findMany>>>([])
  useEffect(() => { const load = () => { db.cartItem.findMany().then(setItems) }; load(); window.addEventListener("rtx-cart-change",load); return () => window.removeEventListener("rtx-cart-change",load) }, [])
  return <main className="max-w-4xl mx-auto px-4 py-12 min-h-screen"><h1 className="text-3xl font-bold mb-6">سلة المشتريات</h1>
    {!items.length && <p>السلة فارغة. <Link href="/products" className="text-primary">تصفح المنتجات</Link></p>}
    {items.map(i => <div key={i.id} className="flex items-center gap-4 p-4 border border-border rounded-xl mb-3"><img src={i.product.images[0]} alt="" className="w-20 h-20 object-cover rounded"/><div className="flex-1"><h2>{i.product.name}</h2><p>{formatPrice(i.product.price)}</p></div><button onClick={() => i.quantity > 1 ? db.cartItem.update({where:{id:i.id},data:{quantity:i.quantity-1}}) : db.cartItem.delete({where:{id:i.id}})}>−</button><span>{i.quantity}</span><button onClick={() => i.quantity < i.product.stock && db.cartItem.update({where:{id:i.id},data:{quantity:i.quantity+1}})}>+</button><button onClick={() => db.cartItem.delete({where:{id:i.id}})} className="text-destructive">حذف</button></div>)}
    {!!items.length && <p className="mt-6 text-xl font-bold">الإجمالي {formatPrice(items.reduce((sum,i) => sum+i.quantity*i.product.price,0))}</p>}
    {!!items.length && <Link href="/checkout" className="inline-block mt-5 bg-primary text-white px-6 py-3 rounded-xl">إتمام الطلب</Link>}
  </main>
}