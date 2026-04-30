import Link from "next/link";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/section-heading";
import { posts, formatDate } from "@/lib/posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on PHP, e-commerce integrations, freelancing, and the unglamorous parts of running a small software business.",
};

export default function BlogIndex() {
  return (
    <section className="py-20 sm:py-28">
      <Container width="narrow">
        <Eyebrow>Writing</Eyebrow>
        <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-6xl">
          Field notes from the glue layer.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
          Mostly about PHP, e-commerce, 3PL integrations, and the
          decisions that keep small software businesses from getting
          stuck.
        </p>

        <ul className="mt-16 divide-y divide-line/70 border-y border-line/70">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="group block py-9 transition-colors hover:bg-cream-soft"
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted">
                  <time>{formatDate(p.metadata.date)}</time>
                  <span>&middot;</span>
                  <span>{p.metadata.readingMinutes} min read</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-ink group-hover:text-accent">
                  {p.metadata.title}
                </h2>
                <p className="mt-3 text-ink-soft">
                  {p.metadata.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
