import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { HowIWork } from "@/components/how-i-work";
import { JsonLd } from "@/components/jsonld";
import { Eyebrow } from "@/components/section-heading";
import { personSchema } from "@/lib/jsonld";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Chris Smith — solo PHP developer running Five Devs, LLC out of Henderson, NV. Fifteen years of shipping the unglamorous parts of e-commerce and logistics.",
};

export default function AboutPage() {
  return (
    <article className="py-20 sm:py-28">
      <JsonLd data={personSchema()} />
      <Container width="narrow">
        <Eyebrow>About</Eyebrow>
        <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-6xl">
          Hi, I&rsquo;m Chris.
        </h1>

        <div className="prose prose-lg mt-10 max-w-none text-ink-soft">
          <p className="text-xl leading-relaxed">
            I&rsquo;ve been writing PHP since 2010 and running{" "}
            <strong className="text-ink">Five Devs, LLC</strong> for years
            out of Henderson, Nevada. Before Five Devs I ran CGSmith LLC,
            doing more or less the same work under a different name.
          </p>

          <p>
            Most of my work lives in the same place: the messy seam between
            an online store, a warehouse, and a back office. Order parsing.
            EDI translations. Shipping rates and labels. Inventory sync.
            Carrier integrations. The kind of code that, when it works, you
            forget exists &mdash; and when it doesn&rsquo;t, you
            can&rsquo;t ship a single box.
          </p>

          <p>
            I&rsquo;ve worked with companies like{" "}
            <strong className="text-ink">Pritikin Foods</strong>,{" "}
            <strong className="text-ink">Americold</strong>,{" "}
            <strong className="text-ink">Fortune Fulfillment</strong>, and{" "}
            <strong className="text-ink">HD Financial</strong>. Some of
            those engagements have run for years. That&rsquo;s the part of
            this work I take real pride in &mdash; not the one-off fires,
            but being someone a small team can rely on for the long haul.
          </p>

          <h2 className="mt-12 font-serif text-2xl font-semibold text-ink">
            How I work
          </h2>
          <HowIWork />

          <h2 className="mt-12 font-serif text-2xl font-semibold text-ink">
            Tools I reach for
          </h2>
          <p>
            PHP (Laravel, Symfony, plain ol&rsquo; PHP), MySQL/Postgres,
            Redis, queue workers (Horizon, Supervisor), Filament for
            internal admin, and whatever JS makes the page render. On the
            ops side: Linux, Docker, GitHub Actions, AWS, Cloudflare. I
            care more about the shape of the system than the brand on the
            box.
          </p>

          <h2 className="mt-12 font-serif text-2xl font-semibold text-ink">
            Sending a letter?
          </h2>
          <p>Sure. No fax.</p>
          <pre className="overflow-x-auto rounded-xl border border-line/80 bg-cream-soft p-5 font-mono text-sm text-ink-soft">{`Five Devs, LLC
1887 Whitney Mesa Dr. PMB 7325
Henderson, NV 89014
USA`}</pre>

          <p className="mt-10 text-sm italic text-muted">
            Auch auf Deutsch verfügbar &mdash; schreiben Sie mir gern auf
            Deutsch.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Button href="/contact" variant="primary">
            Book a call
          </Button>
          <Button href="/work" variant="secondary">
            See some work
          </Button>
        </div>
      </Container>
    </article>
  );
}
