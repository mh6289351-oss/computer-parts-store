import data from "./demo-catalog.json"
import entries from "./products.json"
export type CatalogCategory = { id: string; name: string; slug: string; image: string }
export type CatalogProduct = {
  id: string; name: string; slug: string; shortDesc: string; description: string
  price: number; stock: number; featured: boolean; active: boolean; images: string[]
  specs: Record<string, string>; categoryId: string; brandId: string
  category: CatalogCategory; brand: CatalogCategory
}
type ProductInput = {
  slug: string; name: string; category: string; price: number; stock: number
  image?: string; images?: string[]; brand?: string; description?: string; shortDesc?: string
  featured?: boolean; active?: boolean; specs?: Record<string, string>
}
const seen = new Set<string>()
const products = (entries as unknown as ProductInput[]).filter(p => p.active !== false).map((p): CatalogProduct => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug) || seen.has(p.slug)) throw new Error(`Invalid or duplicate product slug: ${p.slug}`)
  seen.add(p.slug)
  const category = data.categories.find(c => c.slug === p.category)
  if (!category || !p.name || !Number.isFinite(p.price) || p.price < 0 || !Number.isInteger(p.stock) || p.stock < 0) throw new Error(`Invalid product: ${p.slug}`)
  const brandName = p.brand || "غير محدد"
  const brand = data.brands.find(b => b.name.toLowerCase() === brandName.toLowerCase()) || {id: brandName, slug: brandName, name: brandName, image: ""}
  const sourceImages = p.images?.length ? p.images : [p.image || category.image]
  const imageUrls = sourceImages.map(image => image.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + image : image)
  return {id:p.slug, slug:p.slug, name:p.name, price:p.price, stock:p.stock, categoryId:category.id, brandId:brand.id,
    category, brand, images:imageUrls, description:p.description || p.name, shortDesc:p.shortDesc || p.description || "",
    featured:p.featured !== false, active:true, specs:p.specs || {}}
})
const catalog: { categories: CatalogCategory[]; brands: CatalogCategory[]; products: CatalogProduct[] } = {categories:data.categories, brands:data.brands, products}
export default catalog