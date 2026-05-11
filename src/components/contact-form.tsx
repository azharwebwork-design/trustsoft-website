"use client";

import { FormEvent, useState } from "react";
import type { ContactState } from "@/app/actions/contact";

const initialState: ContactState = { ok: false, message: "" };
const services = [
  "تصميم وتطوير المواقع",
  "أنظمة إدارة الشركات",
  "أنظمة المختبرات والمراكز الطبية",
  "تطبيقات الويب",
  "قواعد البيانات",
  "الاستشارات التقنية",
  "الدعم الفني والصيانة",
];

export function ContactForm() {
  const [state, setState] = useState<ContactState>(initialState);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setState(initialState);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = (await response.json()) as ContactState;
    setState(result);
    if (result.ok) {
      event.currentTarget.reset();
    }
    setPending(false);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 soft-shadow sm:p-6">
      <Field label="الاسم" name="name" error={state.errors?.name?.[0]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="رقم الهاتف" name="phone" error={state.errors?.phone?.[0]} />
        <Field label="البريد الإلكتروني" name="email" type="email" error={state.errors?.email?.[0]} />
      </div>
      <label className="grid gap-2">
        <span className="font-bold text-slate-800">نوع الخدمة المطلوبة</span>
        <select name="serviceType" className="min-h-12 rounded-xl border border-slate-200 bg-white px-3 outline-none transition focus:border-[#0b63ce] focus:ring-4 focus:ring-blue-50">
          <option value="">اختر خدمة</option>
          {services.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
        {state.errors?.serviceType?.[0] ? <span className="text-sm text-red-600">{state.errors.serviceType[0]}</span> : null}
      </label>
      <label className="grid gap-2">
        <span className="font-bold text-slate-800">الرسالة</span>
        <textarea name="message" rows={6} className="rounded-xl border border-slate-200 px-3 py-3 outline-none transition focus:border-[#0b63ce] focus:ring-4 focus:ring-blue-50" />
        {state.errors?.message?.[0] ? <span className="text-sm text-red-600">{state.errors.message[0]}</span> : null}
      </label>
      {state.message ? (
        <p className={`rounded-xl px-4 py-3 font-bold ${state.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>{state.message}</p>
      ) : null}
      <button disabled={pending} className="min-h-12 rounded-xl brand-gradient px-6 font-bold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? "جار الإرسال..." : "إرسال الطلب"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <label className="grid gap-2">
      <span className="font-bold text-slate-800">{label}</span>
      <input name={name} type={type} className="min-h-12 rounded-xl border border-slate-200 px-3 outline-none transition focus:border-[#0b63ce] focus:ring-4 focus:ring-blue-50" />
      {error ? <span className="text-sm text-red-600">{error}</span> : null}
    </label>
  );
}
