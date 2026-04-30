import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-cream hover:bg-ink-soft",
  secondary:
    "bg-transparent text-ink border border-ink/20 hover:border-ink hover:bg-ink/[0.03]",
  ghost: "text-ink hover:text-accent",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  children: ReactNode;
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: Props) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const Comp: typeof Link | "a" = isExternal ? "a" : Link;
  return (
    <Comp
      href={href}
      className={cn(base, variants[variant], className)}
      {...(isExternal ? { rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </Comp>
  );
}
