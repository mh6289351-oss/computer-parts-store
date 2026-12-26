"use client"
import { useState } from "react"
export function ProductGallery({images, name}: {images: string[]; name: string}) {
  const [selected, setSelected] = useState(0)
  const index = Math.min(selected, images.length - 1)
  function move(step: number) { setSelected(i => (i + step + images.length) % images.length) }
  return <section aria-label="صور المنتج" className="min-w-0">
    <div className="relative aspect-video rounded-2xl overflow-hidden border border-border bg-secondary/50" tabIndex={images.length > 1 ? 0 : undefined}
      onKeyDown={e => { if (images.length > 1 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {e.preventDefault(); move(e.key === "ArrowLeft" ? 1 : -1)} }}>
      <img src={images[index]} alt={`${name} – ${index + 1}`} className="w-full h-full object-contain" />
      {images.length > 1 && <>
        <button type="button" onClick={() => move(1)} aria-label="الصورة التالية" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/90 w-9 h-9">‹</button>
        <button type="button" onClick={() => move(-1)} aria-label="الصورة السابقة" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/90 w-9 h-9">›</button>
        <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs" aria-live="polite">{index + 1} / {images.length}</span>
      </>}
    </div>
    {images.length > 1 && <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
      {images.map((src, i) => <button type="button" key={`${src}-${i}`} onClick={() => setSelected(i)} aria-label={`عرض الصورة ${i + 1}`} aria-pressed={i === index}
        className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${i === index ? "border-primary" : "border-border"}`}><img src={src} alt="" className="w-full h-full object-contain bg-secondary/50" /></button>)}
    </div>}
  </section>
}