"use client"
import { useEffect, useRef, useState, type FormEvent } from "react"
import Link from "next/link"
import { db } from "@/lib/demo-browser-db"
import { formatPrice } from "@/lib/utils"
import store from "@/lib/store-details.json"
const netlifyForms = process.env.NEXT_PUBLIC_NETLIFY_FORMS === "true"
const apiUrl = (process.env.NEXT_PUBLIC_ORDER_API_URL || "").replace(/\/$/, "")
export default function CheckoutPage() {
  const [items, setItems] = useState<Awaited<ReturnType<typeof db.cartItem.findMany>>>([])
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [receipt, setReceipt] = useState<{link: string; reference: string; saved: boolean} | null>(null)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const reference = useRef("")
  useEffect(() => { const load = () => { db.cartItem.findMany().then(setItems) }; load(); window.addEventListener("rtx-cart-change", load); return () => window.removeEventListener("rtx-cart-change", load) }, [])
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!items.length || busy) return
    setBusy(true); setError("")
    if (!reference.current) reference.current = `RTX-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
    let ref = reference.current
    const lines = items.map(i => `${i.product.name} × ${i.quantity} — ${formatPrice(i.product.price * i.quantity)}`)
    try {
      if (netlifyForms) {
        const blueprint = await fetch("/order-capture.html", {cache:"no-store"})
        const formHtml = await blueprint.text()
        if (!blueprint.ok || formHtml.includes('data-netlify="true"') || !formHtml.includes('name="store-order"')) throw new Error("استقبال الطلبات غير متاح مؤقتًا. تواصل مع المتجر على واتساب.")
        const data = new URLSearchParams({"form-name":"store-order", "bot-field":"", reference:ref, "customer-name":name.trim(), phone:phone.trim(), address:address.trim(), notes:notes.trim(), items:lines.join("\n"), total:String(total)})
        const response = await fetch("/", {method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:data.toString()})
        if (!response.ok) throw new Error("تعذر إرسال الطلب. حاول مرة أخرى.")
      } else if (apiUrl) {
        const response = await fetch(`${apiUrl}/orders`, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name, phone, address, notes, items:items.map(i => ({slug:i.product.slug, quantity:i.quantity}))})})
        if (!response.ok) throw new Error("تعذر حفظ الطلب. حاول مرة أخرى.")
        const result: {reference:string} = await response.json(); ref = result.reference
      }
      const message = ["طلب جديد من Rtx-Store", `رقم الطلب: ${ref}`, `الاسم: ${name}`, `الهاتف: ${phone}`, `العنوان: ${address}`, "المنتجات:", ...lines, `إجمالي المنتجات: ${formatPrice(total)}`, notes && `ملاحظات: ${notes}`, "يرجى تأكيد التوفر والشحن."].filter(Boolean).join("\n")
      const saved = Boolean(netlifyForms || apiUrl)
      setReceipt({link:`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`, reference:ref, saved})
      if (saved) await db.cartItem.deleteMany()
    } catch (err) { setError(err instanceof Error ? err.message : "تعذر إرسال الطلب") } finally { setBusy(false) }
  }
  return <main className="max-w-3xl mx-auto px-4 py-12 min-h-screen">
    <Link href="/cart" className="text-primary">← العودة للسلة</Link>
    <h1 className="text-3xl font-bold my-6">إتمام الطلب</h1>
    {receipt ? <section className="space-y-4 border border-border rounded-xl p-6">
      <h2 className="text-xl font-bold">{receipt.saved ? "تم إرسال طلبك للمتجر" : "الطلب جاهز للإرسال"}</h2>
      <p>رقم الطلب {receipt.reference}</p>
      <p>{receipt.saved ? "يمكنك مراسلتنا على واتساب لتأكيد التفاصيل." : "اضغط إرسال الطلب على واتساب وأرسل الرسالة للمتجر."}</p>
      <a href={receipt.link} target="_blank" rel="noreferrer" className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl">التواصل على واتساب</a>
      <Link href="/products" className="block text-primary">متابعة التسوق</Link>
    </section> : !items.length ? <p>السلة فارغة. <Link href="/products" className="text-primary">تصفح المنتجات</Link></p> : <>
      <section className="border border-border rounded-xl p-5 mb-6 space-y-2">
        {items.map(i => <p key={i.id}>{i.product.name} × {i.quantity} · {formatPrice(i.product.price * i.quantity)}</p>)}
        <p className="font-bold text-primary">إجمالي المنتجات {formatPrice(total)}</p><p className="text-sm text-muted-foreground">يتم تأكيد التوفر وتكلفة الشحن مع المتجر.</p>
      </section>
      <form onSubmit={submit} className="space-y-4">
        {[["الاسم", name, setName], ["رقم الهاتف", phone, setPhone], ["عنوان التوصيل", address, setAddress]].map(([label, value, setter]) => <label key={label as string} className="block space-y-2"><span>{label as string}</span><input required maxLength={250} type={label === "رقم الهاتف" ? "tel" : "text"} value={value as string} onChange={e => (setter as (v: string) => void)(e.target.value)} className="block w-full border border-border rounded-xl bg-background px-4 py-3" /></label>)}
        <label className="block space-y-2"><span>ملاحظات اختيارية</span><textarea maxLength={1000} value={notes} onChange={e => setNotes(e.target.value)} className="block w-full border border-border rounded-xl bg-background px-4 py-3" /></label>
        <p className="text-sm text-muted-foreground">تُستخدم بيانات التواصل والعنوان لتجهيز طلبك والتواصل بشأن التوصيل.</p>
        {error && <p role="alert" className="text-destructive">{error}</p>}
        <button disabled={busy} className="bg-primary text-white px-6 py-3 rounded-xl disabled:opacity-60">{busy ? "جارٍ الإرسال" : netlifyForms || apiUrl ? "إرسال الطلب" : "تجهيز الطلب للواتساب"}</button>
      </form>
    </>}
  </main>
}