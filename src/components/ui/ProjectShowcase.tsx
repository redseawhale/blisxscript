"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
export function ProjectShowcase({ project, flip = false }: { project: Project; flip?: boolean }) {
  return (
    <article className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-center">
      <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <div className="group relative overflow-hidden rounded-2xl border border-lineDark bg-charcoal">
          <Image src={project.image} alt={project.alt} width={1200} height={800} className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          <span className="absolute left-5 top-5 rounded-full bg-obsidian/80 px-4 py-1.5 font-mono text-[11px] tracking-[0.25em] text-ivory backdrop-blur">{project.index}</span>
        </div>
      </Reveal>
      <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-silver">{project.category}</p>
          <h3 className="mt-4 font-serif text-4xl leading-tight text-ivory sm:text-5xl">{project.title}</h3>
          <p className="mt-5 leading-relaxed text-silver">{project.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((t) => (
              <li key={t} className="rounded-full border border-lineDark px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-stone">{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.website && (
              <a href={project.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-medium text-obsidian transition hover:bg-white">
                Visit website <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-lineDark px-6 py-3 text-sm text-ivory transition hover:border-stone">
                <Github className="h-4 w-4" aria-hidden /> GitHub
              </a>
            )}
            {!project.website && !project.github && (
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-silver">Case study available on request</span>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
