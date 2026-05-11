import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl brand-gradient font-black text-white">TS</span>
            <h2 className="text-2xl font-black text-slate-950">Trust Soft</h2>
          </div>
          <p className="max-w-md leading-8 text-slate-600">
            شركة برمجيات تقدم حلولًا تقنية عملية للشركات والمؤسسات، من المواقع والتطبيقات إلى قواعد البيانات ولوحات الإدارة.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-black text-slate-950">روابط سريعة</h3>
          <div className="grid gap-2 text-slate-600">
            <Link className="transition hover:text-[#0b63ce]" href="/about">من نحن</Link>
            <Link className="transition hover:text-[#0b63ce]" href="/services">الخدمات</Link>
            <Link className="transition hover:text-[#0b63ce]" href="/projects">المشاريع</Link>
            <Link className="transition hover:text-[#0b63ce]" href="/contact">تواصل معنا</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-black text-slate-950">بيانات التواصل</h3>
          <div className="grid gap-3 text-slate-600">
            <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#f47b20]" /> +90 000 000 0000</span>
            <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#f47b20]" /> info@trustsoft.com</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#f47b20]" /> حلول تقنية عن بعد</span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 bg-slate-50 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Trust Soft. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
