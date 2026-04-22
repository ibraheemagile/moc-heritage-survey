import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MinistryWordmark } from "@/components/layout/MinistryMark";
import { HomeMetrics } from "@/components/home/HomeMetrics";

const ENTRIES = [
  {
    href: "/collector",
    label: "01 — الميدان",
    title: "جامع البيانات",
    desc: "للفرق الميدانية. استقبل المهام، زر المواقع، وثّق الصور والخدمات والمداخل مباشرة من الميدان.",
    icon: "collector" as const,
  },
  {
    href: "/control-tower",
    label: "02 — القيادة",
    title: "برج التحكم",
    desc: "لوحة تنفيذية حيّة تعرض التغطية على مستوى المملكة وأداء الفرق وآخر الأنشطة الميدانية.",
    icon: "control" as const,
  },
  {
    href: "/plan",
    label: "03 — التخطيط",
    title: "خطة جمع البيانات",
    desc: "خطط وأسنِد المواقع للفرق، ووزّعها على جدول زمني أسبوعي مع إمكانية التوزيع التلقائي.",
    icon: "plan" as const,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-ink-50">
      {/* Top bar */}
      <header className="border-b border-ink-200 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <MinistryWordmark height={42} />
          <nav className="hidden md:flex items-center gap-7 text-[13px] text-ink-600">
            <Link href="/collector" className="hover:text-ink-900 transition-colors">
              جامع البيانات
            </Link>
            <Link href="/control-tower" className="hover:text-ink-900 transition-colors">
              برج التحكم
            </Link>
            <Link href="/plan" className="hover:text-ink-900 transition-colors">
              خطة جمع البيانات
            </Link>
          </nav>
          <Link
            href="/control-tower"
            className="text-[13px] font-semibold text-amber-600 hover:text-amber-500 transition-colors inline-flex items-center gap-1"
          >
            دخول المنصة
            <Icon name="arrow-left" size={14} />
          </Link>
        </div>
      </header>

      {/* Editorial masthead */}
      <section className="relative border-b border-ink-200 bg-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[2px] w-10 bg-orange-500" />
              <div className="text-[11px] uppercase tracking-widest text-amber-500 font-semibold">
                وزارة الثقافة — قطاع التراث الوطني
              </div>
            </div>
            <h1 className="font-arabic font-bold text-[40px] md:text-display-lg xl:text-display-xl leading-[1.1] tracking-super-tight text-ink-900">
              منصة مسح وتوثيق
              <br />
              المواقع الأثرية
              <span className="text-amber-500">.</span>
            </h1>
            <p className="mt-7 text-[16px] lg:text-[17px] text-ink-600 leading-[1.85] max-w-2xl">
              منصة موحّدة لإدارة حملة توثيق وطنية لـ <Numeric n={650} /> موقعاً
              أثرياً، تنفّذها <Numeric n={26} /> فرقاً ميدانياً موزّعةً على{" "}
              <Numeric n={13} /> منطقة إدارية — من التخطيط المركزي إلى العمل
              الميداني إلى المتابعة التنفيذية في شاشة واحدة.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/control-tower"
                className="inline-flex items-center gap-2 bg-amber-500 text-white px-5 py-2.5 rounded-md text-[14px] font-semibold hover:bg-amber-600 transition-colors"
              >
                فتح برج التحكم
                <Icon name="arrow-left" size={15} />
              </Link>
              <Link
                href="/collector"
                className="inline-flex items-center gap-2 text-ink-600 hover:text-ink-900 text-[14px] font-medium transition-colors"
              >
                دخول فريق ميداني
                <Icon name="chevron-left" size={15} />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:border-s lg:border-ink-200 lg:ps-10 flex flex-col justify-end">
            <div className="text-[11px] uppercase tracking-widest text-amber-500 font-semibold mb-3">
              النسخة
            </div>
            <div className="text-[13.5px] text-ink-600 leading-relaxed space-y-4">
              <p>
                نسخة تجريبية تُحاكي بيانات المسح الوطني، تعمل بالكامل على جهاز
                المستخدم دون خادم أو قاعدة بيانات.
              </p>
              <p className="text-ink-500">
                تبقى البيانات محفوظة محلياً بعد التحديث لتسهيل التجربة والعرض.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-ink-200 text-[12px] text-ink-500 tabular-nums">
              إصدار 1.0 — أبريل 2026
            </div>
          </aside>
        </div>
      </section>

      {/* Hero metrics strip */}
      <section className="border-b border-ink-200 bg-white">
        <HomeMetrics />
      </section>

      {/* Three entries */}
      <section className="border-b border-ink-200">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[2px] w-10 bg-orange-500" />
                <div className="text-[11px] uppercase tracking-widest text-amber-500 font-semibold">
                  الشاشات الثلاث
                </div>
              </div>
              <h2 className="font-arabic text-display-md font-bold text-ink-900 tracking-super-tight">
                منظومة متكاملة، ثلاثة أدوار
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-0 border border-ink-200 rounded-md overflow-hidden bg-white shadow-card">
            {ENTRIES.map((e, i) => (
              <Link
                key={e.href}
                href={e.href}
                className={`group relative bg-white p-7 lg:p-9 hover:bg-ink-50 transition-colors ${
                  i < 2 ? "md:border-e md:border-ink-200" : ""
                } ${i > 0 ? "border-t md:border-t-0 border-ink-200" : ""}`}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="text-[11px] uppercase tracking-widest text-amber-500 font-semibold">
                    {e.label}
                  </div>
                  <div className="text-ink-400 group-hover:text-amber-500 transition-colors">
                    <Icon name={e.icon} size={28} />
                  </div>
                </div>
                <h3 className="font-arabic text-[22px] font-bold text-ink-900 mb-3 tracking-tight">
                  {e.title}
                </h3>
                <p className="text-[13.5px] text-ink-600 leading-relaxed mb-8">
                  {e.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-amber-600">
                  ادخل الشاشة
                  <Icon
                    name="arrow-left"
                    size={14}
                    className="transition-transform group-hover:-translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <MinistryWordmark height={28} />
          <div className="text-[12px] text-ink-500 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© 2026 وزارة الثقافة — المملكة العربية السعودية</span>
            <span className="hidden md:inline h-3 w-px bg-ink-300" />
            <span>ضمن مبادرات رؤية 2030</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Numeric({ n }: { n: number }) {
  return (
    <strong className="numeric-display text-amber-600 font-bold">
      {n.toLocaleString("ar-SA")}
    </strong>
  );
}
