import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Exact original Global HR PNG logo with white background cleanly removed
 * (true transparent alpha PNG — zero sticker box on either theme):
 * - `dark`: dark charcoal letters lifted to crisp white, original colorful globe preserved
 * - `light`: exact original charcoal/blue/orange transparent logo
 */
export function BrandLogoIcon({
  variant = "dark",
  size = "md",
  className,
}: {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "h-8 w-auto max-w-[44px]"
      : size === "lg"
        ? "h-12 w-auto max-w-[68px]"
        : "h-9 w-auto max-w-[52px]";

  const src =
    variant === "dark"
      ? "/images/global-hr-logo-dark.png"
      : "/images/global-hr-logo-light.png";

  return (
    <Image
      src={src}
      alt="Global HR"
      width={257}
      height={146}
      priority
      className={cn(
        dims,
        "object-contain shrink-0 select-none transition-transform duration-200 group-hover:scale-[1.03]",
        className
      )}
    />
  );
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  className,
}: {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}) {
  const heightClass =
    size === "sm"
      ? "h-8 w-auto"
      : size === "lg"
        ? "h-14 sm:h-16 w-auto"
        : "h-10 sm:h-11 w-auto";

  const src =
    variant === "dark"
      ? "/images/global-hr-logo-dark.png"
      : "/images/global-hr-logo-light.png";

  return (
    <Image
      src={src}
      alt="Global HR — Progress Starts Inside"
      width={257}
      height={146}
      priority
      className={cn(
        heightClass,
        "object-contain shrink-0 select-none transition-transform duration-200 group-hover:scale-[1.03]",
        className
      )}
    />
  );
}
