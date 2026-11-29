"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EASE } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};
const portraitAnim = {
  hidden: { opacity: 0, scale: 0.96, y: 24 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.05, ease: EASE } },
};

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-obsidian pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* subtle architectural grid & hairlines */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-44 top-1/4 h-[540px] w-[540px] rounded-full border border-lineDark/50" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-lineDark/60" />
        <div className="absolute left-6 top-0 hidden h-full w-px bg-lineDark/40 xl:block" />
        <span className="absolute right-6 top-28 hidden font-mono text-[10px] tracking-[0.3em] text-silver/50 [writing-mode:vertical-rl] xl:block">
          PORTFOLIO / BLISXSCRIPT
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-7xl px-6 sm:px-10"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.35em] uppercase text-silver">
                Hello, I&apos;m Bliss.
              </span>
              <span className="hidden h-px w-8 bg-lineDark sm:inline-block" aria-hidden />
              <span className="inline-flex items-center gap-2 rounded-full border border-lineDark px-3.5 py-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-stone">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-stone opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-ivory" />
                </span>
                Available for select projects
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-7 font-serif text-[12.5vw] leading-[0.95] tracking-tight text-ivory sm:text-7xl lg:text-[84px] xl:text-[92px]"
            >
              I build digital
              <br />
              products <em className="not-italic text-stone">with purpose.</em>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
            >
              I&apos;m a full-stack web developer focused on creating modern websites, powerful web
              applications and digital experiences through thoughtful design and reliable
              engineering.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-obsidian transition hover:bg-white"
              >
                Explore My Work{" "}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-lineDark px-7 py-3.5 text-sm text-ivory transition hover:border-stone"
              >
                Let&apos;s Talk
              </a>
            </motion.div>
          </div>

          {/* Right editorial profile showcase */}
          <motion.div variants={portraitAnim} className="lg:col-span-5">
            <figure className="group relative mx-auto max-w-md overflow-hidden rounded-3xl border border-lineDark bg-obsidian lg:max-w-none">
              {/* Top technical index bar */}
              <div className="flex items-center justify-between border-b border-lineDark/80 px-5 py-3 font-mono text-[10px] tracking-[0.28em] uppercase text-silver">
                <span>00 // Profile</span>
                <span className="text-stone">@blisxscript</span>
              </div>

              {/* Studio portrait */}
              <div className="relative aspect-[5/4.4] w-full overflow-hidden bg-obsidian">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/profile.jpg"
                  alt="Portrait of Bliss — Full-Stack Developer behind BlisxScript"
                  width={1080}
                  height={917}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Bottom fade into obsidian */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent"
                />
                {/* Subtle architectural corner ticks */}
                <span aria-hidden className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-stone/40" />
                <span aria-hidden className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-stone/40" />
              </div>

              {/* Editorial nameplate footer */}
              <figcaption className="relative flex items-end justify-between gap-4 border-t border-lineDark/80 bg-charcoal/50 px-6 py-4">
                <div>
                  <p className="font-serif text-2xl leading-none text-ivory">Bliss</p>
                  <p className="mt-1.5 font-mono text-[10px] tracking-[0.24em] uppercase text-silver">
                    Full-Stack Developer &amp; Digital Builder
                  </p>
                </div>
                <a
                  href="#about"
                  aria-label="Read more about Bliss"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lineDark text-silver transition hover:border-stone hover:text-ivory"
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                </a>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-lineDark pt-6 sm:mt-16"
        >
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-silver">
            Web Development / Software Engineering / Digital Products
          </p>
          <motion.a
            href="#about"
            aria-label="Scroll to about"
            animate={reduce ? {} : { y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-silver hover:text-ivory"
          >
            Scroll <ArrowDown className="h-3.5 w-3.5" aria-hidden />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
