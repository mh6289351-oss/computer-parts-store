import catalog from "./catalog"

type CartItem = { id: string; productId: string; quantity: number; product: (typeof catalog.products)[number] }
const key = "rtx-store-demo-cart"
function read(): CartItem[] {
  if (typeof window === "undefined") return []
  try { const saved: CartItem[] = JSON.parse(window.localStorage.getItem(key) || "[]"); return saved.flatMap(item => { const product = catalog.products.find(p => p.id === item.productId); return product ? [{...item, product}] : [] }) } catch { return [] }
}
function save(items: CartItem[]) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(key, JSON.stringify(items))
  window.dispatchEvent(new Event("rtx-cart-change"))
}
export function addProductToCart(productId: string): boolean {
  const product = catalog.products.find(p => p.id === productId)
  if (!product) return false
  const items = read()
  const existing = items.find(i => i.productId === productId)
  if ((existing?.quantity || 0) >= product.stock) return false
  if (existing) existing.quantity += 1
  else items.push({id: product.id, productId: product.id, quantity: 1, product})
  save(items)
  return true
}
export const db = {
  product: { findUnique: async ({where}: any) => catalog.products.find(p => p.slug === where.slug || p.id === where.id) || null },
  cartItem: {
    findMany: async (_args?: any) => read(),
    findFirst: async ({where}: any) => read().find(i => i.productId === where.productId) || null,
    create: async ({data}: any) => {
      const product = catalog.products.find(p => p.id === data.productId)
      if (!product) throw new Error("Product unavailable")
      const item = {id: product.id, productId: product.id, quantity: data.quantity, product}
      save([...read(), item]); return item
    },
    update: async ({where, data}: any) => { const items = read(); const item = items.find(i => i.id === where.id); if (item) item.quantity = data.quantity; save(items); return item },
    delete: async ({where}: any) => { save(read().filter(i => i.id !== where.id)) },
    deleteMany: async () => { save([]) }
  },
  order: { create: async (_args: any): Promise<{id: string; orderNumber: string}> => { throw new Error("Demo mode") } },
  orderItem: { create: async (_args: any) => { throw new Error("Demo mode") } }
}