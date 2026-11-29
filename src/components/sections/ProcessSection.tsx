"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
const STEPS = [
  { n: "01", t: "Discover", d: "Understand the idea, requirements and objectives." },
  { n: "02", t: "Design", d: "Plan the structure and user experience." },
  { n: "03", t: "Develop", d: "Build the product using suitable technologies." },
  { n: "04", t: "Deploy", d: "Test, optimize and launch." },
];
export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 40%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <section id="process" className="bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal><SectionLabel index="05" title="Process" /></Reveal>
        <Reveal><h2 className="mt-10 font-serif text-5xl leading-[1.02] tracking-tight text-ivory sm:text-6xl lg:text-7xl">From idea to execution.</h2></Reveal>
        <div ref={ref} className="relative mt-20">
          <div aria-hidden className="absolute left-[7px] top-0 h-full w-px bg-lineDark lg:left-0 lg:top-[7px] lg:h-px lg:w-full" />
          <motion.div aria-hidden style={{ scaleX }} className="absolute left-[7px] top-0 h-full w-px origin-top bg-ivory lg:left-0 lg:top-[7px] lg:h-px lg:w-full lg:origin-left" />
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <li className="relative pl-10 lg:pl-0 lg:pt-10">
                  <span aria-hidden className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 border-ivory bg-obsidian lg:top-0" />
                  <span className="font-mono text-xs text-silver">{s.n}</span>
                  <h3 className="mt-3 font-serif text-3xl text-ivory">{s.t}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-silver">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
