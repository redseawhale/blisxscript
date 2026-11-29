"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SERVICES } from "@/data/services";
import { cn, EASE } from "@/lib/utils";
export function ServicesSection() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="services" className="bg-ivory py-24 text-charcoal sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal><SectionLabel index="04" title="Services" light /></Reveal>
        <Reveal><h2 className="mt-10 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">What I can build.</h2></Reveal>
        <div className="mt-16 border-t border-stone">
          {SERVICES.map((s) => {
            const isOpen = open === s.id;
            return (
              <Reveal key={s.id}>
                <button onClick={() => setOpen(isOpen ? null : s.id)} aria-expanded={isOpen} className={cn("group grid w-full grid-cols-12 items-center gap-4 border-b border-stone py-6 text-left transition-colors duration-300 sm:px-4", isOpen ? "bg-white" : "hover:bg-white/70")}>
                  <span className="col-span-2 font-mono text-xs text-charcoal/50 sm:col-span-1">{s.id}</span>
                  <span className="col-span-8 font-serif text-xl transition-transform duration-300 group-hover:translate-x-1.5 sm:col-span-6 sm:text-3xl">{s.title}</span>
                  <span className="col-span-2 flex justify-end sm:col-span-5">
                    <span className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone transition-all duration-300", isOpen && "rotate-45 bg-charcoal text-ivory border-charcoal")}>
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </span>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="col-span-12 overflow-hidden sm:col-span-11 sm:col-start-2">
                        <span className="block max-w-2xl pb-2 pt-1 text-sm leading-relaxed text-charcoal/70 sm:text-base">{s.description}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
