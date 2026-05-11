import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Code2,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { iconMap } from "@/lib/service-icons";

export const dynamic = "force-dynamic";

const stats = [
  ["7+", "خدمات تقنية"],
  ["3", "نماذج مشاريع"],
  ["24/7", "قابلية متابعة"],
];

const reasons = [
  "حلول مخصصة وليست قوالب جاهزة",
  "تسليم منظم مع توثيق واضح",
  "خبرة في الأنظمة التشغيلية الحساسة",
];

export default async function Home() {
  const [services, projects] = await Promise.all([
    prisma.service.findMany({ where: { isActive: true }, orderBy: { createdAt: "asc" }, take: 4 }),
    prisma.project.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
  ]);

  return (
    <>
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_0.92fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-sm">
              <Sparkles className="h-4 w-4 text-[#f47b20]" />
              شريك تقني لبناء أنظمة قابلة للنمو
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                حلول برمجية ذكية لتطوير أعمالك
              </h1>
              <p className="max-w-2xl text-lg leading-9 text-slate-600">
                Trust Soft تبني مواقع وأنظمة داخلية وتطبيقات ويب وقواعد بيانات مصممة حول طريقة عملك، مع استشارات تقنية ودعم مستمر بعد الإطلاق.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-xl brand-gradient px-6 font-bold text-white shadow-sm transition hover:opacity-95">
                اطلب خدمة
              </Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-6 font-bold text-slate-900 transition hover:border-[#f47b20] hover:text-[#0b63ce]">
                تواصل معنا <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid max-w-xl grid-cols-3 gap-3">
              {stats.map(([value, label]) => (
                <div key={label} className="rounded-xl border border-slate-200 bg-white/85 p-4 text-center shadow-sm">
                  <p className="text-2xl font-black text-[#0b63ce]">{value}</p>
                  <p className="mt-1 text-xs font-bold text-slate-500 sm:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="soft-shadow overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-4">
                <div>
                  <p className="text-sm font-bold text-[#f47b20]">Trust Soft Workflow</p>
                  <h2 className="text-xl font-black text-slate-950">من الفكرة إلى التشغيل</h2>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-[#0b63ce]">Ready</span>
              </div>
              <div className="grid gap-4 p-5">
                {[
                  ["تحليل الاحتياج", "نحول المتطلبات إلى خطة واضحة.", MessageSquareText],
                  ["بناء النظام", "واجهات، صلاحيات، قاعدة بيانات، وتكاملات.", Code2],
                  ["الإطلاق والدعم", "اختبار، تدريب، ومتابعة بعد التسليم.", Clock3],
                ].map(([title, text, Icon], index) => (
                  <div key={String(title)} className="grid grid-cols-[auto_1fr] gap-4 rounded-2xl border border-slate-100 bg-white p-4">
                    <span className={`grid h-12 w-12 place-items-center rounded-xl ${index === 1 ? "orange-gradient" : "brand-gradient"} text-white`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-black text-slate-950">{String(title)}</h3>
                      <p className="mt-1 leading-7 text-slate-600">{String(text)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 left-4 hidden rounded-2xl border border-orange-100 bg-white px-5 py-4 shadow-lg sm:block">
              <p className="text-sm font-bold text-slate-500">هوية تقنية واضحة</p>
              <p className="text-lg font-black text-[#f47b20]">أزرق + برتقالي</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page">
          <SectionTitle title="خدماتنا" subtitle="نغطي دورة المنتج البرمجي من الفكرة إلى التشغيل والدعم." href="/services" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = iconMap[service.icon] ?? iconMap.Code;
              return (
                <article key={service.id} className="card-hover rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-[#0b63ce]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-3 text-xl font-black text-slate-950">{service.title}</h3>
                  <p className="line-clamp-3 leading-7 text-slate-600">{service.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-page">
          <SectionTitle title="مشاريع مختارة" subtitle="نماذج من حلول قابلة للتخصيص حسب احتياج كل عميل." href="/projects" />
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.id} className="card-hover overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className={`aspect-[16/10] ${index === 1 ? "orange-gradient" : "brand-gradient"}`} />
                <div className="p-5">
                  <p className="mb-2 text-sm font-bold text-[#f47b20]">{project.category}</p>
                  <h3 className="mb-3 text-xl font-black text-slate-950">{project.title}</h3>
                  <p className="leading-7 text-slate-600">{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page grid gap-5 md:grid-cols-3">
          {reasons.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#f47b20]" />
              <p className="text-lg font-bold text-slate-900">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function SectionTitle({ title, subtitle, href }: { title: string; subtitle: string; href: string }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <div className="mb-3 h-1.5 w-14 rounded-full orange-gradient" />
        <h2 className="text-3xl font-black text-slate-950">{title}</h2>
        <p className="mt-2 leading-7 text-slate-600">{subtitle}</p>
      </div>
      <Link href={href} className="inline-flex items-center gap-2 font-bold text-[#0b63ce]">
        عرض الكل <ArrowLeft className="h-4 w-4" />
      </Link>
    </div>
  );
}
