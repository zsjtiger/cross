import React from "react";
import { cn } from "@/lib/utils";

interface CrossNowLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function CrossNowLogo({
  variant = "dark",
  className,
}: CrossNowLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Faceted Triple-Wing CrossNow Emblem */}
      <svg
        width="34"
        height="30"
        viewBox="0 0 36 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 21.5L15.5 6.5L20 12.2L9.5 25.5L4 21.5Z"
          fill={isLight ? "#19c8b8" : "#0fa396"}
        />
        <path
          d="M12.5 26L23.5 4.5L28.5 8.8L18 27.5L12.5 26Z"
          fill={isLight ? "#62a8ff" : "#2f7fe0"}
        />
        <path
          d="M20.5 22.5L29.2 13.5L32.8 17.5L24.5 26L20.5 22.5Z"
          fill="#d98040"
        />
      </svg>

      <span className="inline-flex items-baseline gap-1.5 leading-none">
        <span
          className={cn(
            "text-[18px] font-bold tracking-tight",
            isLight ? "text-white" : "text-[#102a43]"
          )}
        >
          踏雪科技
        </span>
        <span
          className={cn(
            "text-[17px] font-semibold italic tracking-tight",
            isLight ? "text-[#19c8b8]" : "text-[#0a6f66]"
          )}
        >
          CrossNow
        </span>
      </span>
    </span>
  );
}
