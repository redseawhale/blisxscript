"use client";
import Link from "next/link";
import { ArrowUp, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { TikTokIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { SITE, openWhatsApp } from "@/data/site";

const iconCls =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-lineDark text-silver transition hover:border-stone hover:text-ivory";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-lineDark bg-obsidian pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <p className="text-center font-serif text-[11vw] leading-none tracking-tight text-ivory sm:text-6xl lg:text-8xl">THANK YOU<br />FOR VISITING.</p>
        <div className="mt-16 flex flex-col items-center justify-between gap-8 border-t border-lineDark pt-10 sm:flex-row">
          <Link href="#home" aria-label="BlisxScript home" className="inline-flex shrink-0 items-center">
            <Logo className="h-9 sm:h-10" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-silver">
            {["About", "Expertise", "Projects", "Services", "Contact"].map((l) => (
              <Link key={l} href={`#${l.toLowerCase()}`} className="transition hover:text-ivory">{l}</Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram — @blisxscript" className={iconCls}><Instagram className="h-4 w-4" aria-hidden /></a>
            <a href={SITE.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok — @blisxscript" className={iconCls}><TikTokIcon className="h-4 w-4" /></a>
            <button type="button" onClick={openWhatsApp} aria-label="Message on WhatsApp" className={iconCls}><WhatsAppIcon className="h-4 w-4" /></button>
            <a href={SITE.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub — @blisxscript" className={iconCls}><Github className="h-4 w-4" aria-hidden /></a>
            <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconCls}><Linkedin className="h-4 w-4" aria-hidden /></a>
            <a href={SITE.socials.twitter} target="_blank" rel="noreferrer" aria-label="X / Twitter — @blisxscript" className={iconCls}><Twitter className="h-4 w-4" aria-hidden /></a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-obsidian transition hover:bg-white"><ArrowUp className="h-4 w-4" aria-hidden /></button>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 font-mono text-[10px] tracking-[0.25em] uppercase text-silver/70 sm:flex-row">
          <span>© {year} BlisxScript — Bliss. All rights reserved.</span>
          <span>Built with purpose.</span>
        </div>
      </div>
    </footer>
  );
}
