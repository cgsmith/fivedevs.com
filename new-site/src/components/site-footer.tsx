import Link from "next/link";
import { Container } from "./container";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-32 border-t border-line/70 bg-cream-soft py-12 text-sm text-muted">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Link
            href="/"
            className="font-serif text-lg font-semibold text-ink"
          >
            Five Devs<span className="text-accent">.</span>
          </Link>
          <p className="max-w-md">
            Senior PHP help for the unglamorous, mission-critical glue
            between your store, your warehouse, and your books.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <div className="flex gap-5">
            <a
              href="https://github.com/cgsmith"
              className="hover:text-ink"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/phpguy"
              className="hover:text-ink"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com/cgsmith105"
              className="hover:text-ink"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </div>
          <p>
            &copy; {year} Five Devs, LLC &middot; Henderson, NV
          </p>
        </div>
      </Container>
    </footer>
  );
}
