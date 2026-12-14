import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "horizontal" | "stacked";
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "horizontal",
  priority = false,
  className = "",
}: BrandLogoProps) {
  if (variant === "stacked") {
    return (
      <Image
        src="/images/spaceon-logo-stacked-white.png"
        alt="SpaceOn Technology, The Software Company"
        width={1024}
        height={1024}
        priority={priority}
        className={`h-24 w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <Image
      src="/images/spaceon-logo-horizontal-white.png"
      alt="SpaceOn Technology, The Software Company"
      width={1024}
      height={324}
      priority={priority}
      className={`h-11 w-auto object-contain select-none ${className}`}
    />
  );
}
