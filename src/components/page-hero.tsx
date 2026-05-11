export function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
      <div className="container-page">
        <div className="mb-5 h-1.5 w-16 rounded-full orange-gradient" />
        <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-9 text-slate-600">{subtitle}</p>
      </div>
    </section>
  );
}
