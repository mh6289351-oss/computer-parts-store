import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="px-4 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-[10px] font-bold text-white">
                RTX
              </div>
              <span className="text-xl font-bold tracking-tight text-primary">RTX Store</span>
            </div>
            <p className="text-muted-foreground text-sm">
              متجر إلكتروني احترافي لبيع قطع الكمبيوتر بتصميم Gaming عصري، Supported باللغة العربية وواجهة RTL.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">المتجر</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">الرئيسية</Link></li>
              <li><Link href="/products" className="hover:text-primary transition-colors">جميع المنتجات</Link></li>
              <li><Link href="/build-pc" className="hover:text-primary transition-colors">تجميع كمبيوتر</Link></li>
              <li><Link href="/cart" className="hover:text-primary transition-colors">سلة المشتريات</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">الأقسام</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/products?category=gpu" className="hover:text-primary transition-colors">كروت الشاشة</Link></li>
              <li><Link href="/products?category=cpu" className="hover:text-primary transition-colors">المعالجات</Link></li>
              <li><Link href="/products?category=ram" className="hover:text-primary transition-colors">الرامات</Link></li>
              <li><Link href="/products?category=storage" className="hover:text-primary transition-colors">التخزين</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">سياسات المتجر</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">سياسة الإرجاع</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">الشروط والأحكام</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">سياسة الخصوصية</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">اتصل بنا</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p> RTX Store. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">تويتر</a>
            <a href="#" className="hover:text-primary transition-colors">إنستغرام</a>
            <a href="#" className="hover:text-primary transition-colors">تيليجرام</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
