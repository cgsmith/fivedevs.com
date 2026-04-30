import Link from "next/link";
import { Container } from "./container";
import { Button } from "./button";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-cream/80 backdrop-blur supports-[backdrop-filter]:bg-cream/70">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          Five Devs
          <span className="text-accent">.</span>
        </Link>
        <nav className="hidden items-center gap-7 sm:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button href="/contact" variant="primary" className="hidden sm:inline-flex">
          Book a call
        </Button>
        <Button href="/contact" variant="primary" className="sm:hidden">
          Contact
        </Button>
      </Container>
    </header>
  );
}
