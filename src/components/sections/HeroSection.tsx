"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EASE } from "@/lib/utils";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } };

export function HeroSection() {
  const reduce = useReducedMotion();
  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-obsidian pt-32 pb-20">
      {/* abstract geometric composition */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-1/4 h-[560px] w-[560px] rounded-full border border-lineDark/70" />
        <div className="absolute -right-20 top-1/3 h-[380px] w-[380px] rounded-full border border-lineDark/50" />
        <div className="absolute right-[18%] top-[22%] hidden h-24 w-24 rotate-45 border border-stone/25 lg:block" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-lineDark/60" />
        <div className="absolute left-6 top-0 hidden h-full w-px bg-lineDark/40 lg:block" />
        <span className="absolute right-8 top-28 hidden font-mono text-[10px] tracking-[0.3em] text-silver/60 [writing-mode:vertical-rl] lg:block">EST. MMXXIV — PORTFOLIO / VOL.01</span>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="relative mx-auto w-full max-w-7xl px-6 sm:px-10">
        <motion.p variants={item} className="font-mono text-[11px] tracking-[0.35em] uppercase text-silver">Hello, I&apos;m Bliss.</motion.p>
        <motion.p variants={item} className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-lineDark px-4 py-2 font-mono text-[10px] tracking-[0.25em] uppercase text-stone">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-stone opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-ivory" /></span>
          Available for select projects
        </motion.p>

        <motion.h1 variants={item} className="mt-8 max-w-5xl font-serif text-[13vw] leading-[0.95] tracking-tight text-ivory sm:text-7xl lg:text-[96px]">
          I build digital<br />products <em className="not-italic text-stone">with purpose.</em>
        </motion.h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.p variants={item} className="max-w-xl text-base leading-relaxed text-silver sm:text-lg lg:col-span-6">
            I&apos;m a full-stack web developer focused on creating modern websites, powerful web applications and digital experiences through thoughtful design and reliable engineering.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-obsidian transition hover:bg-white">Explore My Work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-lineDark px-7 py-3.5 text-sm text-ivory transition hover:border-stone">Let&apos;s Talk</a>
          </motion.div>
        </div>

        <motion.div variants={item} className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-lineDark pt-6">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-silver">Web Development / Software Engineering / Digital Products</p>
          <motion.a href="#about" aria-label="Scroll to about" animate={reduce ? {} : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }} className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-silver hover:text-ivory">
            Scroll <ArrowDown className="h-3.5 w-3.5" aria-hidden />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
