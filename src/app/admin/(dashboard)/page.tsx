import { updateMessageStatus } from "@/app/actions/admin";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const statusLabels: Record<string, string> = {
  new: "جديدة",
  contacted: "تم التواصل",
  closed: "مغلقة",
};

export default async function AdminPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="grid gap-4">
      <h2 className="text-3xl font-black text-slate-950">رسائل العملاء</h2>
      {messages.length === 0 ? <p className="rounded-xl bg-white p-6 text-slate-600">لا توجد رسائل بعد.</p> : null}
      {messages.map((message) => (
        <article key={message.id} className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-start">
            <div>
              <h3 className="text-xl font-black text-slate-950">{message.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{message.email} | {message.phone}</p>
            </div>
            <span className="w-fit rounded-full bg-sky-50 px-3 py-1 text-sm font-bold text-sky-700">{statusLabels[message.status] ?? message.status}</span>
          </div>
          <p className="mb-2 font-bold text-slate-800">{message.serviceType}</p>
          <p className="leading-8 text-slate-600">{message.message}</p>
          <form action={updateMessageStatus} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input type="hidden" name="id" value={message.id} />
            <select name="status" defaultValue={message.status} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3">
              <option value="new">new</option>
              <option value="contacted">contacted</option>
              <option value="closed">closed</option>
            </select>
            <button className="min-h-11 rounded-lg bg-slate-950 px-5 font-bold text-white">تحديث الحالة</button>
          </form>
        </article>
      ))}
    </div>
  );
}
