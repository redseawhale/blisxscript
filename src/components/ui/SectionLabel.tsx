import { cn } from "@/lib/utils";
export function SectionLabel({ index, title, light = false }: { index: string; title: string; light?: boolean }) {
  return (
    <div className={cn("flex items-center gap-4 font-mono text-[11px] tracking-[0.3em] uppercase", light ? "text-charcoal/60" : "text-silver")}>
      <span className={light ? "text-charcoal" : "text-ivory"}>{index}</span>
      <span className={cn("h-px w-12", light ? "bg-charcoal/30" : "bg-lineDark")} aria-hidden />
      <span>{title}</span>
    </div>
  );
}
