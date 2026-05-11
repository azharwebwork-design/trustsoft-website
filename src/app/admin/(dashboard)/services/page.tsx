import { deleteService, saveService } from "@/app/actions/admin";
import { prisma } from "@/lib/prisma";
import { iconOptions } from "@/lib/service-icons";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div className="grid gap-6">
      <h2 className="text-3xl font-black text-slate-950">إدارة الخدمات</h2>
      <ServiceForm />
      <div className="grid gap-4">
        {services.map((service) => (
          <article key={service.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <ServiceForm service={service} />
            <form action={deleteService} className="mt-3">
              <input type="hidden" name="id" value={service.id} />
              <button className="rounded-lg border border-red-200 px-4 py-2 font-bold text-red-700 hover:bg-red-50">حذف الخدمة</button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}

function ServiceForm({ service }: { service?: { id: string; title: string; description: string; icon: string; isActive: boolean } }) {
  return (
    <form action={saveService} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5">
      <input type="hidden" name="id" value={service?.id ?? ""} />
      <div className="grid gap-3 md:grid-cols-2">
        <input name="title" defaultValue={service?.title} placeholder="عنوان الخدمة" className="min-h-11 rounded-lg border border-slate-200 px-3" />
        <select name="icon" defaultValue={service?.icon ?? "Code"} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3">
          {iconOptions.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
        </select>
      </div>
      <textarea name="description" defaultValue={service?.description} placeholder="وصف الخدمة" rows={3} className="rounded-lg border border-slate-200 px-3 py-2" />
      <label className="flex items-center gap-2 font-bold text-slate-700">
        <input type="checkbox" name="isActive" defaultChecked={service?.isActive ?? true} />
        نشطة
      </label>
      <button className="min-h-11 rounded-lg bg-sky-700 px-5 font-bold text-white">{service ? "حفظ التعديل" : "إضافة خدمة"}</button>
    </form>
  );
}
