import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import { PROJECTS } from "@/data/projects";
export function ProjectsSection() {
  return (
    <section id="projects" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal><SectionLabel index="03" title="Selected Work" /></Reveal>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal><h2 className="font-serif text-5xl leading-[1.02] tracking-tight text-ivory sm:text-6xl lg:text-7xl">Things I&apos;ve built.</h2></Reveal>
          <Reveal delay={0.1}><p className="max-w-sm text-sm leading-relaxed text-silver">A selection of digital products and projects I&apos;ve worked on.</p></Reveal>
        </div>
        <div className="mt-20 space-y-28">
          {PROJECTS.map((p, i) => <ProjectShowcase key={p.id} project={p} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  );
}
