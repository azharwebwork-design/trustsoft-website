import { PageHero } from "@/components/page-hero";
import { prisma } from "@/lib/prisma";
import { iconMap } from "@/lib/service-icons";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await prisma.service.findMany({ where: { isActive: true }, orderBy: { createdAt: "asc" } });

  return (
    <>
      <PageHero title="الخدمات" subtitle="خدمات برمجية متكاملة من واجهة المستخدم إلى قاعدة البيانات والدعم التشغيلي." />
      <section className="container-page grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon] ?? iconMap.Code;
          return (
            <article key={service.id} className="card-hover rounded-2xl border border-slate-200 bg-white p-6">
              <div className={`mb-5 grid h-14 w-14 place-items-center rounded-xl ${index % 3 === 1 ? "bg-orange-50 text-[#f47b20]" : "bg-blue-50 text-[#0b63ce]"}`}>
                <Icon className="h-8 w-8" />
              </div>
              <div className="mb-3 h-1 w-10 rounded-full bg-[#f47b20]" />
              <h2 className="mb-3 text-2xl font-black text-slate-950">{service.title}</h2>
              <p className="leading-8 text-slate-600">{service.description}</p>
            </article>
          );
        })}
      </section>
    </>
  );
}
