"use client";

import React from "react";
import Image from "next/image";
import { cn, withBasePath } from "@/lib/utils";

interface CrossNowLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function CrossNowLogo({
  variant = "dark",
  className,
}: CrossNowLogoProps) {
  const src =
    variant === "light"
      ? withBasePath("/crossnow_logo_light.png")
      : withBasePath("/crossnow_logo.png");

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={src}
        alt="踏雪科技 CrossNow"
        width={538}
        height={109}
        priority
        className="h-8 w-auto object-contain sm:h-9"
      />
    </span>
  );
}
