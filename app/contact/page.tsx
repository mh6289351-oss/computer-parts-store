import type { Metadata } from "next"
import Link from "next/link"
import store from "@/lib/store-details.json"
import { siteLink } from "@/lib/site"
export const metadata: Metadata = {title: "اتصل بنا", alternates: {canonical: siteLink("/contact")}}
export default function ContactPage() {
  return <main className="max-w-3xl mx-auto px-4 py-12 min-h-screen">
    <Link href="/" className="text-primary">← الرئيسية</Link>
    <h1 className="text-3xl font-bold mt-6 mb-5">اتصل بنا</h1>
    <section className="rounded-xl border border-border p-6 space-y-4">
      <h2 className="text-xl font-semibold">{store.name}</h2>
      {store.address && <p>العنوان · {store.address}</p>}
      {store.phone && <p>التواصل · <a className="text-primary" href={`tel:${store.phone}`}>{store.phone}</a></p>}
      {store.whatsapp && <a className="text-primary block" href={`https://wa.me/${store.whatsapp}`}>راسلنا على واتساب</a>}
      {store.socials.map((s: {name: string; url: string}) => <a key={s.url} className="text-primary block" href={s.url}>{s.name}</a>)}
    </section>
  </main>
}