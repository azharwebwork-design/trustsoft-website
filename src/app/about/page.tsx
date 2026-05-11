import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";

const cards = [
  ["الرؤية", "أن نكون شريكًا تقنيًا موثوقًا يساعد الشركات على التحول الرقمي بثبات."],
  ["الرسالة", "تقديم حلول برمجية واضحة، قابلة للصيانة، وتخدم أهداف العمل لا المظهر فقط."],
  ["القيم", "الالتزام، الشفافية، جودة التنفيذ، وحماية بيانات العملاء."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="من نحن" subtitle="Trust Soft شركة برمجيات تركز على بناء حلول تقنية عملية للشركات والمؤسسات التي تحتاج أنظمة مستقرة وتجربة استخدام واضحة." />
      <section className="container-page py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map(([title, text], index) => (
            <article key={title} className="card-hover rounded-2xl border border-slate-200 bg-white p-6">
              <div className={`mb-4 h-1.5 w-12 rounded-full ${index === 1 ? "brand-gradient" : "orange-gradient"}`} />
              <h2 className="mb-3 text-2xl font-black text-slate-950">{title}</h2>
              <p className="leading-8 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white soft-shadow">
          <div className="brand-gradient p-6 text-white">
            <h2 className="text-3xl font-black">لماذا نتميز؟</h2>
          </div>
          <div className="grid gap-4 p-6 md:grid-cols-2">
            {["نحلل العمل قبل كتابة الكود.", "نبني أنظمة قابلة للتوسع والتعديل.", "نهتم بالأمان والصلاحيات من البداية.", "نقدم دعمًا واضحًا بعد التسليم."].map((item) => (
              <p key={item} className="flex items-start gap-3 text-lg font-bold text-slate-800">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#f47b20]" />
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
