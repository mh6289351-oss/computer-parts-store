import http from "node:http"
import { randomUUID, timingSafeEqual } from "node:crypto"
import { readFileSync } from "node:fs"
import pg from "pg"

const { DATABASE_URL, ADMIN_USER, ADMIN_PASSWORD, STORE_ORIGIN = "https://mh6289351-oss.github.io" } = process.env
if (!DATABASE_URL || !ADMIN_USER || !ADMIN_PASSWORD) throw new Error("DATABASE_URL, ADMIN_USER and ADMIN_PASSWORD are required")
const pool = new pg.Pool({connectionString: DATABASE_URL})
const catalog = new Map(JSON.parse(readFileSync(new URL("../lib/products.json", import.meta.url), "utf8")).filter(p => p.active !== false).map(p => [p.slug, p]))
const statuses = ["pending", "confirmed", "shipped", "completed", "cancelled"]
const labels = {pending:"جديد", confirmed:"مؤكد", shipped:"تم الشحن", completed:"مكتمل", cancelled:"ملغي"}
const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]))
const money = n => `${Number(n).toLocaleString("en-US")} EGP`
function authorized(req) {
  const expected = Buffer.from(`Basic ${Buffer.from(`${ADMIN_USER}:${ADMIN_PASSWORD}`).toString("base64")}`)
  const received = Buffer.from(req.headers.authorization || "")
  return expected.length === received.length && timingSafeEqual(expected, received)
}
function send(res, status, body, type = "application/json; charset=utf-8") { res.writeHead(status, {"Content-Type":type, "Cache-Control":"no-store"}); res.end(type.startsWith("application/json") ? JSON.stringify(body) : body) }
async function body(req) { let value = ""; for await (const chunk of req) { value += chunk; if (value.length > 16000) throw new Error("body too large") } return value }
function text(value, max) { return typeof value === "string" ? value.trim().slice(0, max) : "" }
function dashboard(rows) {
  return `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>طلبات Rtx-Store</title><style>body{font:16px system-ui;background:#f4f5f8;color:#202235;margin:2rem auto;max-width:950px;padding:0 1rem}article{background:white;border:1px solid #ddd;border-radius:12px;padding:1.2rem;margin:1rem 0}select,button{font:inherit;padding:.45rem}small{color:#555}p{white-space:pre-wrap}</style><h1>لوحة طلبات Rtx-Store</h1><p>أحدث 200 طلب</p>${rows.map(r => `<article><h2>${escape(r.reference)}</h2><small>${escape(new Date(r.created_at).toISOString())}</small><p>${escape(r.customer_name)} · <a href="tel:${escape(r.phone)}">${escape(r.phone)}</a></p><p>${escape(r.address)}</p><ul>${r.items.map(i => `<li>${escape(i.name)} × ${i.quantity} · ${money(i.price * i.quantity)}</li>`).join("")}</ul><p>الإجمالي ${money(r.total)}</p><p>${escape(r.notes)}</p><form method="post" action="/admin/status"><input type="hidden" name="reference" value="${escape(r.reference)}"><select name="status">${statuses.map(s => `<option value="${s}" ${s === r.status ? "selected" : ""}>${labels[s]}</option>`).join("")}</select> <button>حفظ الحالة</button></form></article>`).join("") || "<p>لا توجد طلبات بعد.</p>"}</html>`
}
await pool.query(`CREATE TABLE IF NOT EXISTS store_orders (reference text PRIMARY KEY, customer_name text NOT NULL, phone text NOT NULL, address text NOT NULL, notes text NOT NULL, items jsonb NOT NULL, total numeric(12,2) NOT NULL, status text NOT NULL DEFAULT 'pending', created_at timestamptz NOT NULL DEFAULT now())`)
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://localhost")
  if (req.headers.origin === STORE_ORIGIN) { res.setHeader("Access-Control-Allow-Origin", STORE_ORIGIN); res.setHeader("Vary", "Origin"); res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS"); res.setHeader("Access-Control-Allow-Headers", "Content-Type") }
  try {
    if (req.method === "OPTIONS" && url.pathname === "/orders") return send(res, 204, "")
    if (req.method === "GET" && url.pathname === "/health") return send(res, 200, {ok:true})
    if (req.method === "POST" && url.pathname === "/orders") {
      if (req.headers.origin && req.headers.origin !== STORE_ORIGIN) return send(res, 403, {error:"origin"})
      const data = JSON.parse(await body(req)); const name = text(data.name, 250), phone = text(data.phone, 30), address = text(data.address, 250), notes = text(data.notes, 1000)
      if (!name || !phone || !address || !Array.isArray(data.items) || !data.items.length || data.items.length > 100) return send(res, 400, {error:"invalid order"})
      const quantities = new Map()
      for (const item of data.items) { const p = catalog.get(item.slug); if (!p || !Number.isInteger(item.quantity) || item.quantity < 1) return send(res, 400, {error:"invalid item"}); quantities.set(p.slug, (quantities.get(p.slug) || 0) + item.quantity) }
      const items = []
      for (const [slug, quantity] of quantities) { const p = catalog.get(slug); if (quantity > p.stock) return send(res, 400, {error:"quantity unavailable"}); items.push({slug, name:p.name, price:p.price, quantity}) }
      const total = items.reduce((n, i) => n + i.price * i.quantity, 0), reference = `RTX-${randomUUID().slice(0, 12).toUpperCase()}`
      await pool.query("INSERT INTO store_orders(reference,customer_name,phone,address,notes,items,total) VALUES($1,$2,$3,$4,$5,$6,$7)", [reference,name,phone,address,notes,JSON.stringify(items),total])
      return send(res, 201, {reference})
    }
    if (url.pathname === "/admin" || url.pathname === "/admin/status") {
      if (!authorized(req)) { res.setHeader("WWW-Authenticate", 'Basic realm="Rtx-Store orders", charset="UTF-8"'); return send(res, 401, "يلزم تسجيل الدخول", "text/plain; charset=utf-8") }
      if (req.method === "GET" && url.pathname === "/admin") { const result = await pool.query("SELECT * FROM store_orders ORDER BY created_at DESC LIMIT 200"); return send(res, 200, dashboard(result.rows), "text/html; charset=utf-8") }
      if (req.method === "POST" && url.pathname === "/admin/status") {
        if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(res, 403, {error:"origin"})
        const form = new URLSearchParams(await body(req)), status = form.get("status"), reference = form.get("reference")
        if (!statuses.includes(status) || !reference) return send(res, 400, {error:"invalid status"})
        await pool.query("UPDATE store_orders SET status=$1 WHERE reference=$2", [status,reference]); res.writeHead(303, {Location:"/admin"}); return res.end()
      }
    }
    return send(res, 404, {error:"not found"})
  } catch { return send(res, 400, {error:"request failed"}) }
})
server.listen(Number(process.env.PORT || 3001), "0.0.0.0", () => console.log("Order service listening"))