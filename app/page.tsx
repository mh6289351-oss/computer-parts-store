import catalog from "@/lib/catalog"
import Link from "next/link"

import { ProductCard } from "@/components/product-card"
import { ArrowRight, Play, Monitor, Flame } from "lucide-react"

const HERO_FEATURES = [
  { icon: Flame, label: "أداء فائق للألعاب", desc: "أحدث قطع الكمبيوتر بدعم 4K وRay Tracing" },
  { icon: Monitor, label: "مواصفات المنتجات", desc: "تصفح تفاصيل القطع والتجميعات قبل الطلب" },
  { icon: Play, label: "الطلب عبر واتساب", desc: "أرسل تفاصيل سلتك لتأكيد التوفر والتوصيل" },
]

export default async function HomePage() {
  const featuredProducts = catalog.products.filter(p => p.featured).slice(0, 8)
  const categories = catalog.categories

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-black-soft via-background to-black-soft border-b border-border">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%_,rgba(139,92,246,0.15),transparent_70%)]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                توصيل سريع جميع المحافظات
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-6 leading-tight">
                Rtx-Store<span className="text-primary"> — متجرك للألعاب</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                أحدث كروت الشاشة، المعالجات، اللوحات الأم، وقطع الألعاب بأسعار تنافسية بالجنيه المصري.
                كل ما تحتاجه لبناء جهاز ألعاب أحلامك في مكان واحد.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products" className="flex-1 flex items-center justify-center py-4 px-8 rounded-xl bg-primary text-white text-lg font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                  استعرض المنتجات <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link href="/products?category=builds" className="flex-1 flex items-center justify-center py-4 px-8 rounded-xl bg-secondary text-foreground text-lg font-semibold hover:bg-secondary/80 transition-all border border-border">
                  تجميع كمبيوتر <Play className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="relative h-80 lg:h-[500px] rounded-2xl overflow-hidden border border-border shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/10" />
              <img
                src="https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=800&q=80"
                alt="Gaming setup"
                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-6 left-6 flex flex-col gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-sm font-medium">
                  <Flame className="w-4 h-4" /> خصم حتى 25%
                </div>
                <h3 className="text-2xl font-bold text-white">عروض نهاية الأسبوع</h3>
                <p className="text-white/90">على كروت الشاشة والمعالجات المختارة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {HERO_FEATURES.map((f) => (
              <div key={f.label} className="p-6 rounded-xl border border-border bg-secondary/50 hover:border-primary/50 transition-colors flex flex-col items-center gap-3 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <f.icon className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-foreground">{f.label}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">الأقسام</h2>
            <Link href="/products" className="text-sm text-primary font-medium hover:underline">
              عرض الكل
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/products?category=${cat.slug}`}
                className="group overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/70 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
                <div className="relative overflow-hidden aspect-[19/11] bg-[radial-gradient(ellipse_at_50%_45%,#39345c_0%,#24233d_52%,#17182d_100%)]">
                  <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${cat.image}`} alt={`رسمة ${cat.name}`}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${cat.slug === "accessories" ? "object-cover" : "object-contain p-4 md:p-5"}`} />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  <h3 className="font-semibold text-sm md:text-base text-foreground">{cat.name}</h3>
                  <span aria-hidden="true" className="text-primary text-lg group-hover:-translate-x-1 transition-transform">←</span>
                </div>
              </Link>
            ))}
            <Link href="/photo-credits" className="inline-block mt-4 text-xs text-muted-foreground hover:text-primary">مصادر الصور وتراخيصها</Link>
        </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 border-t border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">أحدث المنتجات</h2>
            <Link href="/products?sort=featured" className="text-sm text-primary font-medium hover:underline">
 عرض الكل
            </Link>
          </div>
          {featuredProducts.length === 0 && <p className="text-muted-foreground">لا توجد منتجات معروضة حاليًا.</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={{...p, price: Number(p.price)}} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
