import { CheckCircle2, Mail, MessageSquareText, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";

export default function ContactPage() {
  return (
    <>
      <PageHero title="تواصل معنا" subtitle="أرسل احتياجك التقني وسنرد عليك بخطوات واضحة لبناء الحل المناسب." />
      <section className="container-page grid gap-8 py-12 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white soft-shadow">
          <div className="brand-gradient p-6 text-white">
            <MessageSquareText className="mb-5 h-9 w-9 text-orange-200" />
            <h2 className="mb-4 text-2xl font-black">لنبدأ من المشكلة</h2>
            <p className="leading-8 text-blue-50">
              اكتب نوع الخدمة والهدف الحالي والتحديات الموجودة. كل رسالة تحفظ في قاعدة البيانات وتظهر مباشرة في لوحة التحكم للمتابعة.
            </p>
          </div>
          <div className="grid gap-4 p-6">
            {["رد منظم على الطلب", "تحليل أولي للاحتياج", "اقتراح خطوات تنفيذ واضحة"].map((item) => (
              <p key={item} className="flex items-center gap-3 font-bold text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-[#f47b20]" />
                {item}
              </p>
            ))}
            <div className="mt-2 grid gap-3 rounded-2xl bg-slate-50 p-4 text-slate-600">
              <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#0b63ce]" /> +90 000 000 0000</span>
              <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#0b63ce]" /> info@trustsoft.com</span>
            </div>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
