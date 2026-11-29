import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TECHNOLOGIES } from "@/data/technologies";
export function ExpertiseSection() {
  return (
    <section id="expertise" className="bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal><SectionLabel index="02" title="Expertise" /></Reveal>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal><h2 className="font-serif text-5xl leading-[1.02] tracking-tight text-ivory sm:text-6xl lg:text-7xl">Tools behind<br />the work.</h2></Reveal>
          <Reveal delay={0.1}><p className="max-w-sm text-sm leading-relaxed text-silver">A focused, production-ready stack — chosen for reliability, performance and maintainability.</p></Reveal>
        </div>
        <div className="mt-16 border-t border-lineDark">
          {TECHNOLOGIES.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.05}>
              <div className="group grid gap-6 border-b border-lineDark py-8 transition-colors duration-300 hover:bg-charcoal/60 sm:grid-cols-12 sm:items-center sm:px-4">
                <span className="font-mono text-sm text-silver sm:col-span-1">{cat.id}</span>
                <h3 className="font-serif text-2xl text-ivory sm:col-span-4 sm:text-3xl">{cat.title}</h3>
                <ul className="flex flex-wrap gap-2 sm:col-span-7 sm:justify-end">
                  {cat.items.map((t) => (
                    <li key={t} className="rounded-full border border-lineDark px-4 py-2 text-sm text-stone transition-all duration-300 group-hover:border-stone/50 hover:bg-ivory hover:text-obsidian">{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
