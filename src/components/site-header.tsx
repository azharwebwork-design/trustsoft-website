"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["الرئيسية", "/"],
  ["من نحن", "/about"],
  ["الخدمات", "/services"],
  ["المشاريع", "/projects"],
  ["تواصل معنا", "/contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="container-page flex min-h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-3 font-black text-slate-950">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl brand-gradient text-lg text-white shadow-sm">
            TS
            <span className="absolute -bottom-1 -left-1 h-3.5 w-3.5 rounded-full bg-[#f47b20] ring-2 ring-white" />
          </span>
          <span className="truncate text-xl">Trust Soft</span>
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg px-2 py-2 text-sm font-bold text-slate-700 transition hover:bg-blue-50 hover:text-[#0b63ce]">
              {label}
            </Link>
          ))}
          <Link href="/admin" className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-bold text-[#0b63ce] transition hover:border-[#0b63ce]/30 hover:bg-white">
            لوحة التحكم
          </Link>
        </nav>
        <button
          type="button"
          aria-label="فتح القائمة"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-slate-100 bg-white shadow-lg md:hidden">
          <nav className="container-page grid gap-2 py-4">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-bold text-slate-700 hover:bg-blue-50 hover:text-[#0b63ce]">
                {label}
              </Link>
            ))}
            <Link href="/admin" onClick={() => setOpen(false)} className="rounded-xl brand-gradient px-3 py-3 text-center font-bold text-white">
              لوحة التحكم
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
