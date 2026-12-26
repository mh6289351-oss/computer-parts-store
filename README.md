# RTX Store

متجر عرض عربي لقطع الكمبيوتر، منشور على GitHub Pages.

## إضافة منتج من GitHub

1. ارفع صورة المنتج إلى `public/product-images/` من زر **Add file → Upload files**. استخدم اسمًا مثل `ryzen-7600.jpg`.
2. افتح `lib/products.json` واضغط علامة القلم **Edit**.
3. أضف المنتج داخل القائمة `[]` بالشكل التالي، واستبدل بيانات المثال ببياناتك.

```json
[
  {
    "slug": "ryzen-7600",
    "name": "AMD Ryzen 5 7600",
    "category": "cpu",
    "brand": "AMD",
    "price": 8500,
    "stock": 10,
    "image": "/product-images/ryzen-7600.jpg",
    "description": "معالج سداسي الأنوية",
    "featured": true
  }
]
```

4. اضغط **Commit changes** على فرع `main`. ينشر GitHub التحديث تلقائيًا عبر **Actions**. بعد نجاح النشر افتح الموقع أو حدّث الصفحة.

لإضافة منتجات أخرى، ضع فاصلة بين كائنات المنتجات داخل القائمة. اجعل `slug` فريدًا بحروف إنجليزية صغيرة وأرقام وشرطات. السعر بالجنيه المصري، و`stock` عدد القطع. يمكن استخدام رابط صورة HTTPS بدل مسار الصورة المحلي.

رموز الأقسام المتاحة

- `gpu` كروت الشاشة
- `cpu` المعالجات
- `motherboard` اللوحات الأم
- `ram` الرامات
- `storage` وحدات التخزين
- `psu` مزودات الطاقة
- `case-cooling` الكيسات والتبريد
- `accessories` الإكسسوارات

## صور متعددة للمنتج

ارفع الصور إلى `public/product-images/` ثم استخدم `images` بدل `image` داخل نفس المنتج.

```json
"images": [
  "/product-images/ryzen-7600-front.jpg",
  "/product-images/ryzen-7600-box.jpg",
  "/product-images/ryzen-7600-back.jpg"
]
```

أول صورة تظهر في بطاقة المنتج، وكل الصور تظهر في معرض صفحة التفاصيل. ضع فاصلة بعد `]` إذا كان هناك حقل بعدها. يمكنك الاستمرار باستخدام `image` للمنتج ذي الصورة الواحدة.

## التشغيل محليًا

ثبّت Node.js ثم شغّل `npm ci` و`npm run dev` وافتح `http://localhost:3000`.

نسخة GitHub Pages للعرض والسلة المحلية. استقبال الطلبات الفعلية يحتاج خادمًا وقاعدة بيانات.