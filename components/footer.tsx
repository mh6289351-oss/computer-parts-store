import Link from "next/link"
import store from "@/lib/store-details.json"
export function Footer() {
  return <footer className="border-t border-border bg-background mt-auto px-4 py-10">
    <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
      <div><h2 className="text-xl font-bold text-primary">{store.name}</h2><p className="text-sm text-muted-foreground mt-2">متجر قطع الكمبيوتر</p></div>
      <nav className="flex flex-wrap gap-4"><Link href="/products">المنتجات</Link><Link href="/cart">السلة</Link><Link href="/contact">اتصل بنا</Link><Link href="/photo-credits">مصادر الصور</Link></nav>
      <div className="space-y-2 text-sm text-muted-foreground">
        {store.address && <p>{store.address}</p>}
        {store.phone && <a className="block text-primary" href={`tel:${store.phone}`}>{store.phone}</a>}
        {store.socials.map((s: {name: string; url: string}) => <a key={s.url} className="block text-primary" href={s.url}>{s.name}</a>)}
      </div>
    </div>
  </footer>
}