"use client";
import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "h-8 sm:h-9" }: LogoProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `silver-${rawId}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="195 22 510 132"
      width={510}
      height={132}
      role="img"
      aria-label="blisxscript"
      style={{ aspectRatio: "510 / 132" }}
      className={cn("block w-auto shrink-0 select-none", className)}
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1="205"
          y1="32"
          x2="695"
          y2="130"
        >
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
        letterSpacing="-5px"
        style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "112px",
          fontWeight: 600,
          letterSpacing: "-5px",
        }}
      >
        <tspan fill="#ffffff">blis</tspan>
        <tspan fill={`url(#${gradId})`}>xscript</tspan>
      </text>
    </svg>
  );
}
