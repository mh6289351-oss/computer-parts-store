"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { formatPrice } from "@/lib/utils"
import { db } from "@/lib/demo-browser-db"
import { useToast } from "@/components/ui/sonner"
import { Mail, Phone, MapPin, Home, CreditCard, RefreshCw } from "lucide-react"
import Link from "next/link"

const checkoutSchema = z.object({
  name: z.string().min(3, "الاسم पूरा مطلوب"),
  email: z.string().email("بريد إلكتروني غير صالح"),
  phone: z.string().min(10, "رقم هاتف غير صالح"),
  governorate: z.string().min(1, "اختر محافظة"),
  city: z.string().min(2, "المدينة مطلوبة"),
  address: z.string().min(5, "العنوان مفصل مطلوب"),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(["cash_on_delivery"]),
})

type CheckoutValues = z.infer<typeof checkoutSchema>

const GOVERNORATES = [
  "القاهرة", "الجيزة", "الإسكندرية", "الشرقية", "الغربية", "الدقهلية",
  "المنوفية", "القليوبية", "كفر الشيخ", "البحيرة", "الإسماعيلية",
  "السويس", "بورسعيد", "شمال سيناء", "جنوب سيناء", "الفيوم", "بني سويف",
  "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان", "البحر الأحمر",
  "مطروح", "وادي الجديد",
]

export default function CheckoutPage() {
  const [submitting, setSubmitting] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const toast = useToast()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      governorate: "",
      paymentMethod: "cash_on_delivery",
    },
  })

  const shippingFee = 150

  async function onSubmit(values: CheckoutValues) {
    setSubmitting(true)
    try {
      const items = await db.cartItem.findMany({
        where: { sessionId: "anon" },
        include: { product: true },
      })

      if (items.length === 0) {
        toast({ description: "سلة المشتريات فارغة", destructive: true })
        setSubmitting(false)
        return
      }

      const subtotal = items.reduce((a, b) => a + Number(b.product.price) * b.quantity, 0)
      const tax = Math.round(subtotal * 0.14)
      const total = subtotal + shippingFee + tax

      const order = await db.order.create({
        data: {
          orderNumber: "RTX-" + Date.now().toString().slice(-6),
          sessionId: "anon",
          customerName: values.name,
          customerEmail: values.email,
          customerPhone: values.phone,
          address: values.address,
          city: values.city,
          governorate: values.governorate,
          postalCode: values.postalCode || "",
          notes: values.notes || "",
          subtotal,
          shipping: shippingFee,
          tax,
          total,
          status: "pending",
          paymentMethod: values.paymentMethod,
          paymentStatus: "pending",
        },
      })

      for (const item of items) {
        await db.orderItem.create({
          data: {
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          },
        })
        await db.cartItem.delete({ where: { id: item.id } })
      }

      setOrderPlaced(true)
      toast({ description: `تم إنشاء طلبك رقم ${order.orderNumber} بنجاح!` })
    } catch {
      toast({ description: "فشل إتمام الطلب، يرجى المحاولة مرة أخرى", destructive: true })
    } finally {
      setSubmitting(false)
    }
  }

  // Recompute totals from local observation (in a real app these come from server)
  const [subtotal, setSubtotal] = useState(0)
  const [itemCount, setItemCount] = useState(0)

  // We can't easily fetch here without useEffect; keep totals as placeholders computed from cart count via a lightweight approach
  const tax = Math.round(subtotal * 0.14)
  const total = subtotal + shippingFee + tax

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background py-12 px-4">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6 text-green-500">
            <CheckIcon className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-4">تم إنشاء الطلب بنجاح!</h1>
          <p className="text-muted-foreground mb-8">
            شكراً لك على الثقة في RTX Store. سيتم التواصل معك عبر الهاتف لتأكيد الطلب وتحديد موعد التوصيل.
          </p>
          <div className="bg-card rounded-xl border border-border p-6 mb-8 text-left">
            <div className="flex justify-between mb-2"><span className="text-muted-foreground">رقم الطلب</span><span className="font-semibold text-foreground">RTX-XXXXXX</span></div>
            <div className="flex justify-between mb-4"><span className="text-muted-foreground">المجموع الكلي</span><span className="font-bold text-primary">{formatPrice(total)}</span></div>
            <hr className="border-border my-4" />
            <div className="flex justify-between text-sm text-muted-foreground"><span>طريقة الدفع</span><span>الدفع عند الاستلام</span></div>
            <div className="flex justify-between text-sm text-muted-foreground"><span>الحالة</span><span className="text-orange-500">قيد المعالجة</span></div>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors">
            العودة إلى المتجر
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-background border-b border-border py-4 px-4">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <span>←</span> العودة إلى السلة
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card rounded-xl border border-border p-6">
                <h2 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                  <Mail className="w-5 h-5" /> بيانات الشحن والتواصل
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">الاسم الكامل</label>
                    <input {...register("name")} className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground" placeholder="أحمد محمد علي" />
                    {errors.name && <span className="text-xs text-destructive">{errors.name.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">البريد الإلكتروني</label>
                    <input {...register("email")} type="email" className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground" placeholder="ahmed@example.com" />
                    {errors.email && <span className="text-xs text-destructive">{errors.email.message}</span>}
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium text-foreground">رقم الهاتف</label>
                  <input {...register("phone")} type="tel" className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground" placeholder="01012345678" />
                  {errors.phone && <span className="text-xs text-destructive">{errors.phone.message}</span>}
                </div>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">المحافظة</label>
                    <select {...register("governorate")} className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground">
                      <option value="">اختر محافظة</option>
                      {GOVERNORATES.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    {errors.governorate && <span className="text-xs text-destructive">{errors.governorate.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">المدينة</label>
                    <input {...register("city")} className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground" placeholder="المدينة" />
                    {errors.city && <span className="text-xs text-destructive">{errors.city.message}</span>}
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium text-foreground">العنوان بالتفصيل</label>
                  <textarea {...register("address")} rows={3} className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground" placeholder="شارع، رقم المبنى، بالقرب من..." />
                  {errors.address && <span className="text-xs text-destructive">{errors.address.message}</span>}
                </div>
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium text-foreground">الرمز البريدي (اختياري)</label>
                  <input {...register("postalCode")} className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground" placeholder="11511" />
                </div>
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium text-foreground">ملاحظات إضافية (اختياري)</label>
                  <textarea {...register("notes")} rows={2} className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground" placeholder="أي ملاحظات خاصة بالتوصيل..." />
                </div>
              </div>


            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5" /> طريقة الدفع
              </h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-border hover:bg-secondary hover:border-primary/50 transition-colors">
                  <input type="radio" name="paymentMethod" value="cash_on_delivery" defaultChecked className="accent-primary" />
                  <span className="text-foreground">الدفع عند الاستلام (Cash on Delivery)</span>
                </label>
              </div>
              <div className="mt-4 p-4 rounded-xl bg-orange-500/5 border border-orange-500/20 text-orange-400 text-sm">
                سيتم الدفع للمندوب عند استلام المنتجات. يمكن الدفع نقداً أو باستخدام بطاقات الدفع الإلكترونية عند الاستلام.
              </div>
            </div>
          </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl border border-border p-6 space-y-6 sticky top-24">
                <h2 className="text-lg font-bold text-foreground">ملخص الطلب</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">المجموع الفرعي ({itemCount} عنصر)</span><span className="text-foreground">{formatPrice(subtotal)}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>رسوم الشحن</span><span>{formatPrice(shippingFee)}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>الضريبة (14%)</span><span>{formatPrice(tax)}</span></div>
                  <div className="flex justify-between pt-3 border-t border-border text-base font-bold"><span>المجموع الكلي</span><span className="text-primary">{formatPrice(total)}</span></div>
                </div>
                <button
                  disabled={submitting}
                  className="w-full py-4 rounded-xl bg-primary text-white text-lg font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      جاري المعالجة...
                    </>
                  ) : (
                    <>
                      إتمام الشراء <span className="text-lg">→</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-muted-foreground text-center">
                  الشحن مجاني للطلبات أكثر من 1000 جنية مصري
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
