import Link from "next/link"
import credits from "@/lib/category-photo-credits.json"
import products from "@/lib/kernel-source-credits.json"
import catalog from "@/lib/catalog"
export default function PhotoCredits() {
  return <main className="max-w-3xl mx-auto px-5 py-12 min-h-screen">
    <Link href="/" className="text-primary">← العودة للمتجر</Link>
    <h1 className="text-3xl font-bold mt-6 mb-3">مصادر الصور وتراخيصها</h1>
    <p className="text-muted-foreground mb-8">صور الأقسام من ويكيميديا كومنز، وتخضع للتراخيص الموضحة أدناه.</p>
    <div className="space-y-4">{credits.map(c => <article key={c.slug} className="border border-border rounded-xl bg-card p-4">
      <h2 className="font-semibold text-lg">{catalog.categories.find(x => x.slug === c.slug)?.name}</h2>
      <p className="text-sm text-muted-foreground mt-1" dir="auto">{c.title} · {c.author}</p>
      <div className="flex gap-4 mt-3 text-sm text-primary"><a href={c.source}>الصورة الأصلية</a><a href={c.licenseUrl}>{c.license}</a></div>
    </article>)}</div>
    <section className="mt-10">
      <h2 className="text-xl font-bold mb-3">مصادر صور المنتجات</h2>
      <p className="text-sm text-muted-foreground mb-4">الصور من صفحات KERNEL HARDWARE. حقوق إعادة الاستخدام التجاري تحتاج إلى موافقة أصحاب الحقوق.</p>
      <ul className="space-y-2">{products.map(p => <li key={p.url}><a className="text-primary hover:underline" href={p.url} dir="auto">{p.name}</a></li>)}</ul>
    </section>
  </main>
}