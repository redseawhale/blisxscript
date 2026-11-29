import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const PRINCIPLES = [
  { n: "01", t: "Thoughtful Design", d: "Creating digital experiences that are visually appealing and easy to use." },
  { n: "02", t: "Reliable Engineering", d: "Building maintainable and functional software solutions." },
  { n: "03", t: "Continuous Learning", d: "Exploring technologies and improving my engineering abilities." },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-ivory py-24 text-charcoal sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal>
          <SectionLabel index="01" title="About" light />
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Behind
                <br />
                the code.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 space-y-5 text-base leading-relaxed text-charcoal/75 sm:text-lg">
                <p>
                  I&apos;m Bliss, a developer passionate about creating digital experiences that
                  combine thoughtful design with practical functionality.
                </p>
                <p>
                  I enjoy exploring technologies, solving technical challenges and transforming
                  ideas into reliable digital products.
                </p>
                <p>
                  My focus is on building software that is useful, accessible and carefully
                  engineered.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-3xl bg-obsidian p-8 text-ivory sm:p-10">
                {/* Identity header with monochrome avatar */}
                <div className="flex items-center gap-4 border-b border-lineDark pb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/profile-avatar.jpg"
                    alt="Bliss"
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-16 shrink-0 rounded-full border border-stone/40 object-cover"
                  />
                  <div>
                    <p className="font-serif text-2xl leading-tight text-ivory">Bliss</p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.26em] uppercase text-silver">
                      Developer / Builder / Problem Solver
                    </p>
                  </div>
                </div>

                <p className="mt-8 font-serif text-3xl leading-snug text-ivory">
                  “Software should feel as good as it works.”
                </p>

                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-lineDark pt-6 font-mono text-[10px] tracking-[0.2em] uppercase text-silver">
                  <span>Design</span>
                  <span>Code</span>
                  <span>Ship</span>
                </div>

                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full border border-lineDark"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-stone bg-stone sm:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1} className="bg-ivory">
              <div className="group h-full p-8 transition-colors duration-300 hover:bg-white">
                <span className="font-mono text-xs text-charcoal/50">{p.n}</span>
                <h3 className="mt-4 font-serif text-2xl">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
