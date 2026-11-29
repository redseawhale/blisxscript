import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
type Props = { href: string; children: React.ReactNode; variant?: "light" | "dark" | "ghost"; className?: string };
export function Button({ href, children, variant = "light", className }: Props) {
  const styles = {
    light: "bg-ivory text-obsidian hover:bg-white",
    dark: "bg-obsidian text-ivory hover:bg-charcoal",
    ghost: "border border-current hover:bg-white/10",
  }[variant];
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0", styles, className)}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </Link>
  );
}
