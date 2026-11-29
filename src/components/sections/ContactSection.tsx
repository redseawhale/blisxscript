"use client";
import { useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle, Mail, Instagram, Linkedin } from "lucide-react";
import { TikTokIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SITE, openWhatsApp } from "@/data/site";

type Status = "idle" | "loading" | "done" | "error";
const inputCls = "w-full rounded-xl border border-lineDark bg-charcoal px-4 py-3.5 text-sm text-ivory placeholder:text-silver/60 outline-none transition focus:border-stone";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const type = String(fd.get("type") ?? "").trim();
    const budget = String(fd.get("budget") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const errs: Record<string, string> = {};
    if (!name) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email address.";
    if (!message) errs.message = "Please tell me about your project.";
    setErrors(errs);
    if (Object.keys(errs).length) { setStatus("error"); return; }
    setStatus("loading");
    // Integration point: opens the visitor's mail client addressed to SITE.contactEmail.
    // No message is claimed as sent — the user confirms in their mail app.
    const subject = encodeURIComponent(`Project enquiry — ${type || "New project"} from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject type: ${type}\nBudget: ${budget || "—"}\n\n${message}`);
    setTimeout(() => {
      window.location.href = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`;
      setStatus("done");
    }, 900);
  }

  return (
    <section id="contact" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal><SectionLabel index="06" title="Contact" /></Reveal>
        <div className="mt-10 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="font-serif text-5xl leading-[1.02] tracking-tight text-ivory sm:text-6xl lg:text-7xl">Let&apos;s build something meaningful.</h2>
              <p className="mt-6 max-w-md leading-relaxed text-silver">Have an idea, a project or a problem that needs a digital solution? Let&apos;s talk.</p>
              <div className="mt-8 flex flex-col items-start gap-3">
                <a href={`mailto:${SITE.contactEmail}`} className="inline-flex items-center gap-3 text-ivory underline-offset-4 hover:underline">
                  <Mail className="h-4 w-4" aria-hidden /> {SITE.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="inline-flex items-center gap-3 text-ivory underline-offset-4 hover:underline"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Message on WhatsApp
                </button>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram — @blisxscript" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lineDark text-silver transition hover:border-stone hover:text-ivory"><Instagram className="h-4 w-4" aria-hidden /></a>
                <a href={SITE.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok — @blisxscript" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lineDark text-silver transition hover:border-stone hover:text-ivory"><TikTokIcon className="h-4 w-4" /></a>
                <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lineDark text-silver transition hover:border-stone hover:text-ivory"><Linkedin className="h-4 w-4" aria-hidden /></a>
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-silver">@blisxscript on socials</span>
              </div>
              <p className="mt-6 font-mono text-[10px] tracking-[0.25em] uppercase text-silver">Response within 48 hours</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6">
            <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-lineDark bg-obsidian p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-mono text-[10px] tracking-[0.25em] uppercase text-silver">Full name *</label>
                  <input id="name" name="name" autoComplete="name" placeholder="Your name" className={inputCls} aria-invalid={!!errors.name} />
                  {errors.name && <p className="mt-1.5 text-xs text-stone">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-mono text-[10px] tracking-[0.25em] uppercase text-silver">Email address *</label>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} aria-invalid={!!errors.email} />
                  {errors.email && <p className="mt-1.5 text-xs text-stone">{errors.email}</p>}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="type" className="mb-2 block font-mono text-[10px] tracking-[0.25em] uppercase text-silver">Project type</label>
                  <select id="type" name="type" className={inputCls} defaultValue="">
                    <option value="">Select a type</option>
                    <option>Business Website</option><option>Web Application</option><option>E-commerce</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="mb-2 block font-mono text-[10px] tracking-[0.25em] uppercase text-silver">Optional budget</label>
                  <input id="budget" name="budget" placeholder="e.g. $500 – $2,000" className={inputCls} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-[10px] tracking-[0.25em] uppercase text-silver">Message *</label>
                <textarea id="message" name="message" rows={5} placeholder="Tell me about your project…" className={inputCls} aria-invalid={!!errors.message} />
                {errors.message && <p className="mt-1.5 text-xs text-stone">{errors.message}</p>}
              </div>
              <button type="submit" disabled={status === "loading"} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-7 py-4 text-sm font-medium text-obsidian transition hover:bg-white disabled:opacity-60 sm:w-auto">
                {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : <><Send className="h-4 w-4" aria-hidden /> Send message</>}
              </button>
              {status === "done" && <p role="status" className="flex items-center gap-2 text-sm text-stone"><CheckCircle2 className="h-4 w-4" aria-hidden /> Your mail app should now be open — press send there to complete your message.</p>}
              {status === "error" && <p role="alert" className="flex items-center gap-2 text-sm text-stone"><AlertCircle className="h-4 w-4" aria-hidden /> Please fix the highlighted fields and try again.</p>}
              <p className="text-xs text-silver/70">Submitting opens your email app addressed to {SITE.contactEmail}. No data is stored on this site.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
