import { PageHero } from "@/components/page-hero";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <PageHero title="المشاريع" subtitle="أمثلة على أنواع الأنظمة والحلول التي يمكن لـ Trust Soft بناؤها وتخصيصها." />
      <section className="container-page grid gap-5 py-12 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article key={project.id} className="card-hover overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className={`relative aspect-[16/10] ${index % 2 === 0 ? "brand-gradient" : "orange-gradient"}`}>
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
                <p className="text-sm font-black text-white">{project.category}</p>
              </div>
            </div>
            <div className="p-5">
              <h2 className="mb-3 text-2xl font-black text-slate-950">{project.title}</h2>
              <p className="leading-8 text-slate-600">{project.description}</p>
              <p className="mt-4 text-sm font-bold text-slate-500">تاريخ التنفيذ: {project.createdAt.toLocaleDateString("ar")}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
