import Link from "next/link";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/section-heading";
import { caseStudies } from "@/lib/case-studies";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected client engagements: e-commerce + 3PL integration work, ongoing ops support, and senior-level PHP development for teams that need it to just work.",
};

export default function WorkPage() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Eyebrow>Selected work</Eyebrow>
        <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-6xl">
          Companies that quietly depend on Five Devs.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
          A few of the engagements I&rsquo;m most proud of. These are the
          relationships that lasted &mdash; some of them for years.
        </p>

        <ul className="mt-16 divide-y divide-line/70 border-y border-line/70">
          {caseStudies.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/work/${c.slug}`}
                className="group grid gap-6 py-10 transition-colors hover:bg-cream-soft sm:grid-cols-[1fr_2fr] sm:gap-10"
              >
                <div className="space-y-1">
                  <p
                    className="text-sm text-muted"
                    dangerouslySetInnerHTML={{ __html: c.industry }}
                  />
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    {c.client}
                  </h2>
                  {c.yearsRunning ? (
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">
                      {c.yearsRunning}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-3 text-ink-soft">
                  <p className="text-lg leading-relaxed">{c.summary}</p>
                  <p className="text-sm font-medium text-ink underline-offset-4 group-hover:underline">
                    Read the case study &rarr;
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-xl text-sm text-muted">
          Several long-running engagements aren&rsquo;t listed here under
          NDA. Happy to share more on a call.
        </p>
      </Container>
    </section>
  );
}
