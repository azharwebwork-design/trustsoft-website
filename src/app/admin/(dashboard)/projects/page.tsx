import { deleteProject, saveProject } from "@/app/actions/admin";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="grid gap-6">
      <h2 className="text-3xl font-black text-slate-950">إدارة المشاريع</h2>
      <ProjectForm />
      <div className="grid gap-4">
        {projects.map((project) => (
          <article key={project.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <ProjectForm project={project} />
            <form action={deleteProject} className="mt-3">
              <input type="hidden" name="id" value={project.id} />
              <button className="rounded-lg border border-red-200 px-4 py-2 font-bold text-red-700 hover:bg-red-50">حذف المشروع</button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProjectForm({ project }: { project?: { id: string; title: string; description: string; imageUrl: string; category: string } }) {
  return (
    <form action={saveProject} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5">
      <input type="hidden" name="id" value={project?.id ?? ""} />
      <div className="grid gap-3 md:grid-cols-2">
        <input name="title" defaultValue={project?.title} placeholder="اسم المشروع" className="min-h-11 rounded-lg border border-slate-200 px-3" />
        <input name="category" defaultValue={project?.category} placeholder="التصنيف" className="min-h-11 rounded-lg border border-slate-200 px-3" />
      </div>
      <input name="imageUrl" defaultValue={project?.imageUrl} placeholder="رابط الصورة" className="min-h-11 rounded-lg border border-slate-200 px-3" />
      <textarea name="description" defaultValue={project?.description} placeholder="وصف المشروع" rows={3} className="rounded-lg border border-slate-200 px-3 py-2" />
      <button className="min-h-11 rounded-lg bg-sky-700 px-5 font-bold text-white">{project ? "حفظ التعديل" : "إضافة مشروع"}</button>
    </form>
  );
}
