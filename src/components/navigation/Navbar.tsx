"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn, EASE } from "@/lib/utils";

const LINKS = [
  { n: "01", label: "Home", href: "#home" },
  { n: "02", label: "About", href: "#about" },
  { n: "03", label: "Expertise", href: "#expertise" },
  { n: "04", label: "Projects", href: "#projects" },
  { n: "05", label: "Services", href: "#services" },
  { n: "06", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = ["home", "about", "expertise", "projects", "services", "process", "contact"];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: EASE }}
        className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "py-2" : "py-4")}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Primary" className={cn("flex items-center justify-between rounded-2xl border px-4 transition-all duration-500 sm:px-6", scrolled ? "border-lineDark bg-obsidian/85 py-2.5 backdrop-blur-xl" : "border-transparent bg-transparent py-3")}>
            <Link href="#home" className="flex items-baseline gap-2 text-ivory" aria-label="BlisxScript home">
              <span className="font-serif text-xl tracking-tight">BlisxScript</span>
              <span className="hidden font-mono text-[10px] tracking-[0.25em] text-silver sm:inline">®</span>
            </Link>
            <ul className="hidden items-center gap-1 lg:flex">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={cn("group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] transition-colors", active === l.href.slice(1) ? "text-ivory" : "text-silver hover:text-ivory")}>
                    <span className="font-mono text-[9px] text-silver/70">{l.n}</span>{l.label}
                    <span className={cn("absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-ivory transition-transform duration-300", active === l.href.slice(1) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <Link href="#contact" className="group hidden items-center gap-1.5 rounded-full bg-ivory px-5 py-2.5 text-[13px] font-medium text-obsidian transition hover:bg-white sm:inline-flex">
                Let&apos;s Talk <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </Link>
              <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lineDark text-ivory lg:hidden">
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </nav>
          <motion.div style={{ scaleX: progress }} className="mx-2 mt-2 h-px origin-left bg-ivory/60" aria-hidden />
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="fixed inset-0 z-[60] flex flex-col bg-obsidian/98 backdrop-blur-2xl lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-serif text-xl text-ivory">BlisxScript</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-lineDark text-ivory"><X className="h-5 w-5" aria-hidden /></button>
            </div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
              <ul className="space-y-1">
                {LINKS.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i, duration: 0.5, ease: EASE }}>
                    <Link href={l.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 border-b border-lineDark/60 py-4">
                      <span className="font-mono text-xs text-silver">{l.n}</span>
                      <span className="font-serif text-4xl text-ivory transition-transform duration-300 group-hover:translate-x-2">{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-10">
                <Link href="#contact" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-obsidian">Let&apos;s Talk <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
                <p className="mt-6 font-mono text-[10px] tracking-[0.3em] uppercase text-silver">Web Development / Software Engineering / Digital Products</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
