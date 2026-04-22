# منصة مسح وتوثيق المواقع الأثرية — وزارة الثقافة

منصة Next.js تجريبية (Front-end only) لإدارة حملة وطنية لمسح وتوثيق **650 موقعاً أثرياً** عبر **26 فريقاً ميدانياً** موزّعةً على **13 منطقة إدارية** في المملكة العربية السعودية.

## الشاشات الثلاث

| الشاشة | المسار | الوظيفة |
| ------ | ------ | ------- |
| **جامع البيانات** | `/collector` | للفرق الميدانية — قائمة المواقع المسندة + نموذج زيارة (صور، خدمات، مداخل، GPS، ملاحظات). |
| **برج التحكم** | `/control-tower` | لوحة تنفيذية — KPIs، خريطة تفاعلية للـ13 منطقة، رسوم إحصائية، أداء الفرق، سجل الأنشطة. |
| **خطة جمع البيانات** | `/plan` | تخطيط وتوزيع — فلاتر، مخطط **جانت حقيقي** (dhtmlx-gantt)، جدول إسناد قابل للتحرير، توزيع تلقائي. |

## التقنيات

- **Next.js 14** (App Router) + **TypeScript** + **Tailwind CSS**
- **RTL** كامل + خطوط **IBM Plex Sans Arabic** و**Inter**
- **Zustand** مع `persist` لحفظ الحالة في `localStorage`
- **Recharts** للرسوم البيانية
- **dhtmlx-gantt** لمخطط جانت
- **GeoJSON حقيقي** للحدود الإدارية السعودية (مبسّط من [wjdanalharthi/GeoJSON-of-Saudi-Arabia-Regions](https://github.com/wjdanalharthi/GeoJSON-of-Saudi-Arabia-Regions))
- **بدون Backend** — لا API، لا قاعدة بيانات، لا Auth فعلية. كل البيانات محاكاة محلياً.

## الهوية البصرية

ثيم فاتح حكومي مستوحى من شعار وزارة الثقافة: كريم/أبيض كلوحة رئيسية، كهرماني/ذهبي (`#C98A2E`) كلون أساسي، برتقالي ترابي (`#E05A2C`) للتأكيد، وأزرق داكن (`#0F2E3D`) للعناوين. التفاصيل كاملة في [theme.md](theme.md).

## البنية

```
src/
  app/
    layout.tsx            # جذر RTL + خطوط
    page.tsx              # Landing
    (app)/                # Route group بـ Sidebar shell
      layout.tsx
      collector/
      control-tower/
      plan/
  components/
    layout/               # Sidebar, TopBar, MinistryMark
    ui/                   # Button, Card, Badge, StatCard, DataTable...
    site/                 # SiteCard, PhotoUploader, ServicesChecklist
    maps/KsaMap.tsx       # خريطة SVG للـ13 منطقة
    charts/               # Donut + Bar
    plan/SitesGantt.tsx   # تكامل dhtmlx-gantt
  data/seed/              # regions.json, teams.json, sites.json
  store/usePlatformStore.ts
  lib/                    # types, utils
scripts/
  seed.ts                 # توليد 650 موقع من 126 عينة (deterministic)
  simplify-geojson.mjs    # تبسيط GeoJSON السعودية
public/
  moc-logo.png            # شعار الوزارة الرسمي
  ksa-regions.geojson     # حدود المناطق (507 KB)
data/
  heritage_locations.json # العينة الخام من API heritage.moc.gov.sa
```

## التشغيل

```bash
npm install
npm run seed   # توليد بيانات seed (يُنفَّذ مرّة واحدة)
npm run dev    # http://localhost:3000
```

للبناء الإنتاجي:

```bash
npm run build
npm start
```

## ملاحظات

- **لا يوجد سيرفر** — البيانات تُحفظ في `localStorage` (`moc-heritage-survey-v2`). لإعادة التهيئة: افتح DevTools → Application → Local Storage → احذف المفتاح.
- **رفع الصور محاكى** — تُضغَط عبر `canvas` وتُخزَّن كـ data-URLs في الذاكرة فقط.
- **GPS** يستخدم `navigator.geolocation` مع fallback إلى إحداثيات الموقع التقديرية.

---

© 2026 — مشروع تجريبي لأغراض العرض. ضمن مبادرات رؤية 2030.
