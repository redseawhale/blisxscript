# BlisxScript — Personal Developer Portfolio

Premium monochrome portfolio for Bliss, full-stack web developer. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Editing content

- Projects: `src/data/projects.ts` (add an entry — the showcase renders automatically)
- Technologies: `src/data/technologies.ts`
- Services: `src/data/services.ts`
- Contact email & socials: `src/data/site.ts`

## Contact form integration

The form validates input, then opens the visitor's mail client addressed to `SITE.contactEmail` (set it in `src/data/site.ts`). No message is claimed as sent. To use a hosted form service later, replace the `mailto:` handler in `src/components/sections/ContactSection.tsx` with a POST to that service.

## Design system

Monochrome only: Obsidian `#090909`, Charcoal `#171717`, Dark grey `#242424`, Warm ivory `#F3F1EB`, Stone `#D4D1C9`, Silver `#A3A3A3`, White `#FFFFFF`. Fonts: Inter, Playfair Display (editorial serif), JetBrains Mono.
