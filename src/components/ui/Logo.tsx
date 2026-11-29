import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  const rawId = useId().replace(/:/g, "");
  const gradId = `silver-${rawId}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="180 20 540 136"
      role="img"
      aria-label="blisxscript"
      className={cn("h-7 w-auto select-none", className)}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#9299a3" />
        </linearGradient>
      </defs>

      <text
        x="450"
        y="116"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="112"
        fontWeight="600"
        letterSpacing="-5"
      >
        <tspan fill="#ffffff">blis</tspan>
        <tspan fill={`url(#${gradId})`}>xscript</tspan>
      </text>
    </svg>
  );
}
