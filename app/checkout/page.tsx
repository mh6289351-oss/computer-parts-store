"use client"
import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { db } from "@/lib/demo-browser-db"
import { formatPrice } from "@/lib/utils"
import store from "@/lib/store-details.json"
const apiUrl = (process.env.NEXT_PUBLIC_ORDER_API_URL || "").replace(/\/$/, "")
export default function CheckoutPage() {
  const [items, setItems] = useState<Awaited<ReturnType<typeof db.cartItem.findMany>>>([])
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [link, setLink] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const [reference, setReference] = useState("")
  useEffect(() => { const load = () => { db.cartItem.findMany().then(setItems) }; load(); window.addEventListener("rtx-cart-change", load); return () => window.removeEventListener("rtx-cart-change", load) }, [])
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!items.length || busy) return
    setBusy(true); setError(""); setLink("")
    try {
      let ref = reference
      if (apiUrl && !ref) {
        const response = await fetch(`${apiUrl}/orders`, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({name, phone, address, notes, items: items.map(i => ({slug: i.product.slug, quantity: i.quantity}))})})
        if (!response.ok) throw new Error("تعذر حفظ الطلب. حاول مرة أخرى.")
        const result: {reference: string} = await response.json()
        ref = result.reference; setReference(ref)
      }
      const message = ["طلب جديد من Rtx-Store", ref && `رقم الطلب: ${ref}`, `الاسم: ${name}`, `الهاتف: ${phone}`, `العنوان: ${address}`, "المنتجات:", ...items.map(i => `${i.product.name} × ${i.quantity} — ${formatPrice(i.product.price * i.quantity)}`), `إجمالي المنتجات: ${formatPrice(total)}`, notes && `ملاحظات: ${notes}`, "يرجى تأكيد التوفر والشحن."].filter(Boolean).join("\n")
      setLink(`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`)
    } catch (err) { setError(err instanceof Error ? err.message : "تعذر تجهيز الطلب") } finally { setBusy(false) }
  }
  return <main className="max-w-3xl mx-auto px-4 py-12 min-h-screen">
    <Link href="/cart" className="text-primary">← العودة للسلة</Link>
    <h1 className="text-3xl font-bold my-6">إتمام الطلب</h1>
    {!items.length ? <p>السلة فارغة. <Link href="/products" className="text-primary">تصفح المنتجات</Link></p> : <>
      <section className="border border-border rounded-xl p-5 mb-6 space-y-2">
        {items.map(i => <p key={i.id}>{i.product.name} × {i.quantity} · {formatPrice(i.product.price * i.quantity)}</p>)}
        <p className="font-bold text-primary">إجمالي المنتجات {formatPrice(total)}</p><p className="text-sm text-muted-foreground">يتم تأكيد التوفر وتكلفة الشحن مع المتجر.</p>
      </section>
      {!link && <form onSubmit={submit} className="space-y-4">
        {[["الاسم", name, setName], ["رقم الهاتف", phone, setPhone], ["عنوان التوصيل", address, setAddress]].map(([label, value, setter]) => <label key={label as string} className="block space-y-2"><span>{label as string}</span><input required maxLength={250} value={value as string} onChange={e => (setter as (v: string) => void)(e.target.value)} className="block w-full border border-border rounded-xl bg-background px-4 py-3" /></label>)}
        <label className="block space-y-2"><span>ملاحظات اختيارية</span><textarea maxLength={1000} value={notes} onChange={e => setNotes(e.target.value)} className="block w-full border border-border rounded-xl bg-background px-4 py-3" /></label>
        {error && <p role="alert" className="text-destructive">{error}</p>}
        {!link && <button disabled={busy || !!reference} className="bg-primary text-white px-6 py-3 rounded-xl disabled:opacity-60">{busy ? "جارٍ التجهيز" : "تجهيز الطلب"}</button>}
      </form>}
      {link && <div className="mt-5 space-y-3"><p>{reference ? `تم تسجيل الطلب ${reference}. أرسل رسالة واتساب لتأكيده.` : "الطلب جاهز للإرسال على واتساب. افتح الرسالة وأرسلها للمتجر."}</p><a href={link} target="_blank" rel="noreferrer" className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl">إرسال الطلب على واتساب</a></div>}
    </>}
  </main>
}