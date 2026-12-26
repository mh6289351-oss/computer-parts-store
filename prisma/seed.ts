import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const EGP = (n: number) => new Intl.NumberFormat("ar-EG", {
  style: "currency",
  currency: "EGP",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
}).format(n)

async function main() {
  // Clean existing data (order matters due to relations)
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.pcPart.deleteMany()
  await prisma.wishlistItem.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.product.deleteMany()
  await prisma.brand.deleteMany()
  await prisma.category.deleteMany()

  // Categories
  const categories = [
    { name: "كروت الشاشة", slug: "gpu", image: "https://images.unsplash.com/photo-1593562570938-5550a7e7cb6e?w=400&q=80" },
    { name: "المعالجات", slug: "cpu", image: "https://images.unsplash.com/photo-1588882329439-092b09347c1a?w=400&q=80" },
    { name: "اللوحات الأم", slug: "motherboard", image: "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=400&q=80" },
    { name: "الرامات", slug: "ram", image: "https://images.unsplash.com/photo-1591706830671-98fcd497103d?w=400&q=80" },
    { name: "وحدات التخزين", slug: "storage", image: "https://images.unsplash.com/photo-1588393726945-d48a367f1212?w=400&q=80" },
    { name: "مزودات الطاقة", slug: "psu", image: "https://images.unsplash.com/photo-1603491018927-a05317669c3b?w=400&q=80" },
    { name: "الكيسات والتبريد", slug: "case-cooling", image: "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=400&q=80" },
    { name: "الإكسسوارات", slug: "accessories", image: "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=400&q=80" },
  ]

  const createdCategories: Record<string, any> = {}
  for (const c of categories) {
    createdCategories[c.slug] = await prisma.category.create({ data: c })
  }

  // Brands
  const brands = [
    { name: "NVIDIA", slug: "nvidia", image: "https://images.unsplash.com/photo-1617647771226-6e32e8a3c1b1?w=200&q=80" },
    { name: "AMD", slug: "amd", image: "https://images.unsplash.com/photo-1581092921467-ea6f52477739?w=200&q=80" },
    { name: "Intel", slug: "intel", image: "https://images.unsplash.com/photo-1588334807737-8a01f2efd57d?w=200&q=80" },
    { name: "ASUS", slug: "asus", image: "https://images.unsplash.com/photo-1527443224154-c4a3942dacac?w=200&q=80" },
    { name: "MSI", slug: "msi", image: "https://images.unsplash.com/photo-1584463934316-4c5957b7b3d8?w=200&q=80" },
    { name: "GIGABYTE", slug: "gigabyte", image: "https://images.unsplash.com/photo-1527443224154-c4a3942dacac?w=200&q=80" },
    { name: "Corsair", slug: "corsair", image: "https://images.unsplash.com/photo-1572627401113-65896c28c97c?w=200&q=80" },
    { name: "Samsung", slug: "samsung", image: "https://images.unsplash.com/photo-1615183939975-4d7d8b4a4c74?w=200&q=80" },
    { name: "Western Digital", slug: "wd", image: "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=200&q=80" },
    { name: "Cooler Master", slug: "cooler-master", image: "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=200&q=80" },
  ]

  const createdBrands: Record<string, any> = {}
  for (const b of brands) {
    createdBrands[b.slug] = await prisma.brand.create({ data: b })
  }

  // Products
  const products = [
    // GPUs
    {
      name: "كارت شاشة NVIDIA RTX 4090 24GB GDDR6X",
      slug: "rtx-4090-24gb",
      shortDesc: "أقوى كارت شاشة للألعاب بدقة 4K",
      description: "كارت شاشة RTX 4090 من شركة NVIDIA بذاكرة 24 جيجابايت GDDR6X، supports tracing، DLSS 3.5، وأداء فائق للألعاب والعمل الاحترافي.",
      price: 65000,
      stock: 15,
      featured: true,
      images: [
        "https://images.unsplash.com/photo-1623999739746-f009e89cad0c?w=600&q=80",
        "https://images.unsplash.com/photo-1588569355917-c55e8b9f6e3e?w=600&q=80",
      ],
      specs: { memory: "24GB GDDR6X", core: "AD102", power: "450W", interface: "PCIe 4.0 x16" },
      categoryId: createdCategories.gpu.id,
      brandId: createdBrands.nvidia.id,
    },
    {
      name: "كارت شاشة NVIDIA RTX 4080 Super 16GB",
      slug: "rtx-4080-super-16gb",
      shortDesc: "أداء ممتاز لدقة 1440p و4K",
      description: "RTX 4080 Super يوفر أداءً قوياً للألعاب بدقة 1440p و4K مع دعم tracing وDLSS 3.",
      price: 42000,
      stock: 20,
      featured: true,
      images: [
        "https://images.unsplash.com/photo-1623999739746-f009e89cad0c?w=600&q=80",
        "https://images.unsplash.com/photo-1592356213411-5c9e7e8a90e5?w=600&q=80",
      ],
      specs: { memory: "16GB GDDR6X", core: "AD103", power: "320W", interface: "PCIe 4.0 x16" },
      categoryId: createdCategories.gpu.id,
      brandId: createdBrands.nvidia.id,
    },
    {
      name: "كارت شاشة AMD Radeon RX 7900 XTX 24GB",
      slug: "rx-7900-xtx-24gb",
      shortDesc: "بديل قوي من AMD لدقة 4K",
      description: "بطاقة Radeon RX 7900 XTX من AMD بذاكرة 24GB، مصممة للألعاب بدقة 4K والأعمال الثقيلة.",
      price: 38000,
      stock: 18,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1592356213411-5c9e7e8a90e5?w=600&q=80",
        "https://images.unsplash.com/photo-1623999739746-f009e89cad0c?w=600&q=80",
      ],
      specs: { memory: "24GB GDDR6", core: "Navi 31", power: "355W", interface: "PCIe 4.0 x16" },
      categoryId: createdCategories.gpu.id,
      brandId: createdBrands.amd.id,
    },
    // CPUs
    {
      name: "معالج Intel Core i9-14900K 24_core",
      slug: "i9-14900k",
      shortDesc: "أقوى معالج ألعاب من إنتل",
      description: "معالج Core i9-14900K بـ 24 نواة (8 أداء + 16 كفاءة) وسرعات تصل إلى 6.0 جيجاهرتز، مثالي للألعاب والبث.",
      price: 22000,
      stock: 25,
      featured: true,
      images: [
        "https://images.unsplash.com/photo-1588882329439-092b09347c1a?w=600&q=80",
        "https://images.unsplash.com/photo-1592356213411-5c9e7e8a90e5?w=600&q=80",
      ],
      specs: { cores: "24 (8P+16E)", threads: "32", baseClock: "3.2GHz", boostClock: "6.0GHz", socket: "LGA1700" },
      categoryId: createdCategories.cpu.id,
      brandId: createdBrands.intel.id,
    },
    {
      name: "معالج AMD Ryzen 9 7950X 16_core",
      slug: "ryzen-9-7950x",
      shortDesc: "أداء متعدد النواة ممتاز",
      description: "معالج Ryzen 9 7950X من AMD بـ 16 نواة و32 خيط، لدعم الألعاب وأعمال الإنتاجية الثقيلة.",
      price: 20000,
      stock: 22,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1588882329439-092b09347c1a?w=600&q=80",
      ],
      specs: { cores: "16", threads: "32", baseClock: "4.5GHz", boostClock: "5.7GHz", socket: "AM5" },
      categoryId: createdCategories.cpu.id,
      brandId: createdBrands.amd.id,
    },
    {
      name: "معالج Intel Core i7-14700K 20_core",
      slug: "i7-14700k",
      shortDesc: "معالج متوازن للألعاب والعمل",
      description: "i7-14700K بـ 20 نواة وأداء قوي للألعاب والمهام المتعددة، دعم DDR5 وPCIe 5.0.",
      price: 15500,
      stock: 30,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1588882329439-092b09347c1a?w=600&q=80",
      ],
      specs: { cores: "20 (8P+12E)", threads: "28", baseClock: "3.4GHz", boostClock: "5.6GHz", socket: "LGA1700" },
      categoryId: createdCategories.cpu.id,
      brandId: createdBrands.intel.id,
    },
    // Motherboards
    {
      name: "لوحة أم ASUS ROG Strix Z790-E Gaming WiFi",
      slug: "asus-rog-strix-z790-e",
      shortDesc: "لوحة أم للألعاب بدعم DDR5 وPCIe 5.0",
      description: "لوحة أم من سلسلة ROG Strix بدعم معالجات إنتل الجيل 13 و14، مع مبددات حراريةgaan، وشبكة WiFi 6E.",
      price: 12500,
      stock: 12,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=600&q=80",
      ],
      specs: { socket: "LGA1700", chipset: "Z790", memory: "DDR5", slots: "4x DIMM", formFactor: "ATX" },
      categoryId: createdCategories.motherboard.id,
      brandId: createdBrands.asus.id,
    },
    {
      name: "لوحة أم MSI MAG B650 Tomahawk WiFi",
      slug: "msi-mag-b650-tomahawk",
      shortDesc: "لوحة أم لمعالجات AMD AM5",
      description: "لوحة أم MSI B650 Tomahawk تدعم معالجات AMD Ryzen 7000シリーズ، مع دعم DDR5 وPCIe 4.0.",
      price: 8500,
      stock: 18,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=600&q=80",
      ],
      specs: { socket: "AM5", chipset: "B650", memory: "DDR5", slots: "4x DIMM", formFactor: "ATX" },
      categoryId: createdCategories.motherboard.id,
      brandId: createdBrands.msi.id,
    },
    // RAM
    {
      name: "ذاكرة Corsair Vengeance 32GB DDR5 6000MHz",
      slug: "corsair-vengeance-32gb-ddr5",
      shortDesc: "ذاكرة وصول عشوائي سريعة للألعاب",
      description: "ذاكرة Corsair Vengeance بسعة 32 جيجابايت (2x16GB) وبسرعة 6000 ميجاهرتز من نوع DDR5، مع مشتت حراري أنيق.",
      price: 3800,
      stock: 40,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1591706830671-98fcd497103d?w=600&q=80",
      ],
      specs: { capacity: "32GB (2x16GB)", type: "DDR5", speed: "6000MHz", latency: "CL36" },
      categoryId: createdCategories.ram.id,
      brandId: createdBrands.corsair.id,
    },
    {
      name: "ذاكرة G.Skill Trident Z5 RGB 64GB DDR5 6400MHz",
      slug: "gskill-trident-z5-64gb",
      shortDesc: "ذاكرة RGB سريعة للأعمال الاحترافية",
      description: "ذاكرة G.Skill Trident Z5 RGB بسعة 64 جيجابايت (2x32GB) وبسرعة 6400 ميجاهرتز، مع إضاءة RGB قابلة للتخصيص.",
      price: 7200,
      stock: 25,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1591706830671-98fcd497103d?w=600&q=80",
      ],
      specs: { capacity: "64GB (2x32GB)", type: "DDR5", speed: "6400MHz", latency: "CL32" },
      categoryId: createdCategories.ram.id,
      brandId: createdBrands.corsair.id,
    },
    // Storage
    {
      name: "قرص SSD Samsung 990 Pro 2TB NVMe M.2",
      slug: "samsung-990-pro-2tb",
      shortDesc: "قرص تخزين سريع جداً NVMe",
      description: "قرص Samsung 990 Pro بسعة 2 تيرابايت، واجهة NVMe M.2 PCIe 4.0، سرعة قراءة تصل إلى 7450 ميجابايت/ثانية.",
      price: 4800,
      stock: 35,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1588393726945-d48a367f1212?w=600&q=80",
      ],
      specs: { capacity: "2TB", type: "NVMe M.2", interface: "PCIe 4.0 x4", readSpeed: "7450 MB/s" },
      categoryId: createdCategories.storage.id,
      brandId: createdBrands.samsung.id,
    },
    {
      name: "قرص WD Black SN850X 4TB NVMe M.2",
      slug: "wd-black-sn850x-4tb",
      shortDesc: "قرص ألعاب عالي الأداء",
      description: "قرص WD Black SN850X بسعة 4 تيرابايت، مصمم للألعاب مع سرعة قراءة تصل إلى 7300 ميجابايت/ثانية.",
      price: 9200,
      stock: 20,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1588393726945-d48a367f1212?w=600&q=80",
      ],
      specs: { capacity: "4TB", type: "NVMe M.2", interface: "PCIe 4.0 x4", readSpeed: "7300 MB/s" },
      categoryId: createdCategories.storage.id,
      brandId: createdBrands.wd.id,
    },
    // PSU
    {
      name: "مزود طاقة Corsair RM850x 850W 80+ Gold",
      slug: "corsair-rm850x-850w",
      shortDesc: "مزود طاقة موثوق 850 واط بشهادة ذهبية",
      description: "مزود طاقة Corsair RM850x بقدرة 850 واط، شهادة 80+ Gold، كابلات volledig modular، وهدوء في التشغيل.",
      price: 3200,
      stock: 30,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1603491018927-a05317669c3b?w=600&q=80",
      ],
      specs: { wattage: "850W", certification: "80+ Gold", type: "Fully Modular", fan: "135mm" },
      categoryId: createdCategories.psu.id,
      brandId: createdBrands.corsair.id,
    },
    // Case
    {
      name: "كيس Cooler Master MasterBox Q300L",
      slug: "cooler-master-q300l",
      shortDesc: "كيس كمبيوتر بتصميم مزدوج ومروحة أمامية",
      description: "كيس كمبيوتر من Cooler Master بتصميم Micro-ATX، مع لوحة جانبية من الزجاج المقسى وموقع مرن للمراوح.",
      price: 1500,
      stock: 40,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1587203451678-5336e299e0f3?w=600&q=80",
      ],
      specs: { type: "Mid Tower", motherboardSupport: "Micro-ATX / ATX", bays: "2x 3.5\" + 2x 2.5\"", fans: "1x 120mm included" },
      categoryId: createdCategories["case-cooling"].id,
      brandId: createdBrands["cooler-master"].id,
    },
    // Accessories
    {
      name: "ماوس ألعاب Logitech G502 HERO",
      slug: "logitech-g502-hero",
      shortDesc: "ماوس ألعاب بدقة 25600 DPI",
      description: "ماوس ألعاب Logitech G502 HERO مع مستشعر HERO بدقة 25600 DPI، وأوزان قابلة للتعديل، وإضاءة RGB.",
      price: 1800,
      stock: 50,
      featured: false,
      images: [
        "https://images.unsplash.com/photo-1527864550417-7fd91fc95a2d?w=600&q=80",
      ],
      specs: { dpi: "25600", buttons: "11", type: "Wired", lighting: "RGB" },
      categoryId: createdCategories.accessories.id,
      brandId: createdBrands.asus.id,
    },
  ]

  for (const p of products) {
    await prisma.product.create({ data: p })
  }

  // Settings
  await prisma.setting.create({ data: { key: "store_name", value: "RTX Store" } })
  await prisma.setting.create({ data: { key: "currency", value: "EGP" } })
  await prisma.setting.create({ data: { key: "shipping_fee", value: "150" } })

  console.log("✅ تم إنشاء البيانات التجريبية بنجاح")
}

main()
  .catch((e) => {
    console.error("❌ خطأ في زرع البيانات:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
