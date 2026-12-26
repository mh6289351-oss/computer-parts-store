import data from "./demo-catalog.json"
export type CatalogCategory = { id: string; name: string; slug: string; image: string }
export type CatalogProduct = {
  id: string; name: string; slug: string; shortDesc: string; description: string
  price: number; stock: number; featured: boolean; active: boolean; images: string[]
  specs: Record<string, string>; categoryId: string; brandId: string
  category: CatalogCategory; brand: CatalogCategory
}
const catalog: { categories: CatalogCategory[]; brands: CatalogCategory[]; products: CatalogProduct[] } = data
export default catalog