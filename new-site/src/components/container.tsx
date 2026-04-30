import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type Width = "narrow" | "default" | "wide";

const widthClass: Record<Width, string> = {
  narrow: "max-w-2xl",
  default: "max-w-5xl",
  wide: "max-w-6xl",
};

export function Container({
  width = "default",
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { width?: Width }) {
  return (
    <div
      {...props}
      className={cn(
        "mx-auto w-full px-6 sm:px-8",
        widthClass[width],
        className,
      )}
    />
  );
}
