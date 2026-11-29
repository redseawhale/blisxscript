export const SITE = {
  brand: "BlisxScript",
  owner: "Bliss",
  url: "https://blisxscript.com",
  title: "BlisxScript | Full-Stack Developer & Digital Builder",
  description:
    "The personal portfolio of Bliss, a full-stack web developer building modern websites, web applications and digital products.",
  // Public contact email — the contact form opens the visitor's mail
  // client addressed here. No message is claimed as "sent" until a
  // real submission service is connected.
  contactEmail: "blisxscript@gmail.com",
  // Base64-encoded WhatsApp digits so the number never appears in plain
  // text on the page or in static HTML attributes.
  whatsappEncoded: "MjM0ODE0MDg5MTc5MA==",
  // Every social handle is @blisxscript
  socials: {
    instagram: "https://instagram.com/blisxscript",
    tiktok: "https://www.tiktok.com/@blisxscript",
    github: "https://github.com/blisxscript",
    linkedin: "https://www.linkedin.com/in/blisxscript",
    twitter: "https://x.com/blisxscript",
  },
} as const;

export function openWhatsApp() {
  if (typeof window === "undefined") return;
  const digits = window.atob(SITE.whatsappEncoded);
  window.open(`https://wa.me/${digits}`, "_blank", "noopener,noreferrer");
}
