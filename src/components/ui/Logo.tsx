import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "h-8 sm:h-9" }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo.png"
      alt="blisxscript"
      width={960}
      height={178}
      decoding="async"
      draggable={false}
      style={{ aspectRatio: "960 / 178" }}
      className={cn("block w-auto shrink-0 select-none object-contain", className)}
    />
  );
}
