"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={action} className="grid gap-4 rounded-xl border border-slate-200 bg-white p-6 soft-shadow">
      <div>
        <h1 className="text-3xl font-black text-slate-950">تسجيل دخول المدير</h1>
        <p className="mt-2 text-slate-600">ادخل إلى لوحة Trust Soft لإدارة الرسائل والمحتوى.</p>
      </div>
      <label className="grid gap-2">
        <span className="font-bold text-slate-800">البريد الإلكتروني</span>
        <input name="email" type="email" className="min-h-12 rounded-lg border border-slate-200 px-3 outline-none focus:border-sky-500" />
      </label>
      <label className="grid gap-2">
        <span className="font-bold text-slate-800">كلمة المرور</span>
        <input name="password" type="password" className="min-h-12 rounded-lg border border-slate-200 px-3 outline-none focus:border-sky-500" />
      </label>
      {state.error ? <p className="rounded-lg bg-red-50 px-4 py-3 font-bold text-red-700">{state.error}</p> : null}
      <button disabled={pending} className="min-h-12 rounded-lg bg-sky-700 px-6 font-bold text-white transition hover:bg-sky-800 disabled:opacity-60">
        {pending ? "جار الدخول..." : "دخول"}
      </button>
    </form>
  );
}
